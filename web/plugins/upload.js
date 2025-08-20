import Compressor from 'compressorjs'
import { S3Client, PutObjectCommand, CreateMultipartUploadCommand, AbortMultipartUploadCommand, UploadPartCommand, CompleteMultipartUploadCommand } from '@aws-sdk/client-s3'

export default defineNuxtPlugin(nuxtApp => {
    const config = useRuntimeConfig();
    let upload;
    let methodType;
    let uploadStyle = ['8mbets', 'mamubaji', 'siam66', 'jaya11'].includes(config.public.MERCHANT) ? '4' : '4';
    //1 - vivek tune testing new
    //2 - vivek tune testing old
    //3 - original zhun code

    // Declare variables at top level
    let setUploadConfigFunction = null;
    let uploadConfig = null;

    if (uploadStyle == "4") {
        const { $api } = useNuxtApp();
        
        // Configuration
        const MAX_RETRIES = 3;
        const RETRY_DELAY = 500;
        const CHUNK_SIZE = 5 * 1024 * 1024; // 5MB chunks
        const MAX_CONCURRENCY = 10;

        // Upload order configuration - can be modified to change priority
        const UPLOAD_CONFIG = {
            // Flow order: 'SDKv2', 'SDKv3', 'API' - change order to prioritize different flows
            flowOrder: ['SDKv2', 'SDKv3', 'API'], // API first, then SDK v2, then SDK v3

            // Method order within each flow - change order to prioritize different methods
            sdkv2MethodOrder: ['directUpload', 'chunkUpload', 'multipartUpload', 'fastSpeedUpload'],
            sdkv3MethodOrder: ['directUpload', 'chunkUpload', 'multipartUpload', 'fastSpeedUpload'],

            // Enable/disable specific flows
            enableSDKv2: true,
            enableSDKv3: true,
            enableAPI: true,

            // Enable/disable specific methods within flows
            enableDirectUpload: true,
            enableChunkUpload: true,
            enableMultipartUpload: true,
            enableFastSpeedUpload: true
        };

        // Logging utility
        const createUploadLogger = () => {
            const summaryLogs = [];
            let finalStatus = 'Failed';
            let finalMethod = 'None';
            let finalFlow = 0;
            let finalAttempt = 0;
            // Add start time for duration
            const startTime = Date.now();
            const startDateTime = new Date(startTime).toISOString();

            // Device and browser detection (for notification, not logs)
            const getDeviceInfo = () => {
                const userAgent = navigator.userAgent;
                let deviceType = 'Unknown';
                let browserType = 'Unknown';
                if (/Android/i.test(userAgent)) deviceType = 'Android';
                else if (/iPhone|iPad|iPod/i.test(userAgent)) deviceType = 'iOS';
                else if (/Windows Phone/i.test(userAgent)) deviceType = 'Windows Phone';
                else if (/Windows/i.test(userAgent)) deviceType = 'Windows Desktop';
                else if (/Mac/i.test(userAgent)) deviceType = 'Mac Desktop';
                else if (/Linux/i.test(userAgent)) deviceType = 'Linux Desktop';
                else if (/BlackBerry/i.test(userAgent)) deviceType = 'BlackBerry';
                if (/Chrome/i.test(userAgent) && !/Edge/i.test(userAgent)) browserType = 'Chrome';
                else if (/Firefox/i.test(userAgent)) browserType = 'Firefox';
                else if (/Safari/i.test(userAgent) && !/Chrome/i.test(userAgent)) browserType = 'Safari';
                else if (/Edge/i.test(userAgent)) browserType = 'Edge';
                else if (/Opera|OPR/i.test(userAgent)) browserType = 'Opera';
                else if (/MSIE|Trident/i.test(userAgent)) browserType = 'Internet Explorer';
                return { deviceType, browserType, userAgent };
            };
            const deviceInfo = getDeviceInfo();

            return {
                logSummary: (msg) => summaryLogs.push(msg),
                setFinalStatus: (status, method, flow, attempt) => {
                    finalStatus = status;
                    finalMethod = method;
                    finalFlow = flow;
                    finalAttempt = attempt;
                },
                getDeviceInfo: () => deviceInfo,
                getFinalReport: () => {
                    // Add browser/device/platform/network info at the top
                    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
                    const endTime = Date.now();
                    const durationSeconds = ((endTime - startTime) / 1000).toFixed(2);
                    return `=== UPLOAD SUMMARY ===\n` +
                        `Status: ${finalStatus}\n` +
                        `Method: ${finalMethod} | Flow: ${finalFlow} | Attempt: ${finalAttempt}\n` +
                        `DateTime: ${startDateTime}\n` +
                        `Duration: ${durationSeconds} seconds\n` +
                        `\n` +
                        `Browser: ${deviceInfo.browserType}\n` +
                        `Device: ${deviceInfo.deviceType}\n` +
                        `Platform: ${navigator.platform}\n` +
                        `Language: ${navigator.language}\n` +
                        `User Agent: ${deviceInfo.userAgent}\n` +
                        `Screen: ${screen.width}x${screen.height}\n` +
                        `Viewport: ${window.innerWidth}x${window.innerHeight}\n` +
                        `Connection: ${connection ? connection.effectiveType : 'Unknown'} (${connection ? connection.downlink + ' Mbps' : 'Unknown'})\n` +
                        `Memory: ${navigator.deviceMemory ? navigator.deviceMemory + ' GB' : 'Unknown'}\n` +
                        `CPU Cores: ${navigator.hardwareConcurrency || 'Unknown'}\n` +
                        `Cookie Enabled: ${navigator.cookieEnabled}\n` +
                        `Online: ${navigator.onLine}\n` +
                        `\n` +
                        summaryLogs.join('\n') +
                        `\n=== END SUMMARY ===`;
                }
            };
        };

        // Retry utility with exponential backoff
        const retryOperation = async (operation, operationName, maxRetries = MAX_RETRIES, baseDelay = RETRY_DELAY, logger) => {
            let lastError;
            for (let retry = 1; retry <= maxRetries; retry++) {
                try {
                    logger.logSummary(`${operationName} - Attempt ${retry}/${maxRetries}`);
                    const result = await operation();

                    if (!result.status && [1001,1003].includes(result?.code)) {
                        logger.logSummary(`${operationName} - Failed on attempt ${retry}`);
                        // Return both result and attempt count
                        return { result, attempt: retry };
                    }

                    if (result && result.status) {
                        logger.logSummary(`${operationName} - Success on attempt ${retry}`);
                        // Return both result and attempt count
                        return { result, attempt: retry };
                    }

                    // If result exists but status is false, it's a failure
                    lastError = result;
                    logger.logSummary(`${operationName} - Failed on attempt ${retry}: ${JSON.stringify(result)}`);

                    if (retry < maxRetries) {
                        const delay = baseDelay * Math.pow(2, retry - 1);
                        logger.logSummary(`${operationName} - Waiting ${delay}ms before retry`);
                        await new Promise(resolve => setTimeout(resolve, delay));
                    }
                } catch (error) {
                    logger.logSummary(`${operationName} - Error on attempt ${retry}: ${error.message}`);
                    lastError = error;

                    if (retry < maxRetries) {
                        const delay = baseDelay * Math.pow(2, retry - 1);
                        logger.logSummary(`${operationName} - Waiting ${delay}ms before retry`);
                        await new Promise(resolve => setTimeout(resolve, delay));
                    }
                }
            }
            logger.logSummary(`${operationName} - All ${maxRetries} attempts failed`);
            return { result: lastError, attempt: maxRetries };
        };

        // File processing utility
        const processFile = async (file, logger) => {
            logger.logSummary(`Processing file: ${file.name} (${file.size} bytes, ${file.type})`);

            if (!file || !(file instanceof File) && !(file instanceof Blob)) {
                throw new Error(`Invalid file type: ${typeof file}`);
            }

            // Create fresh file object to avoid consumption issues
            try {
                const arrayBuffer = await file.arrayBuffer();
                const fileBuffer = new Uint8Array(arrayBuffer);

                const freshFile = new File([arrayBuffer], file.name, {
                    type: file.type,
                    lastModified: file.lastModified
                });

                logger.logSummary(`File processed successfully: ${fileBuffer.length} bytes`);
                return { fileBuffer, freshFile };
            } catch (error) {
                logger.logSummary(`File processing failed: ${error.message}`);
                throw error;
            }
        };

        // Flow 1: AWS SDK v2 Upload Methods
        const uploadToS3v2 = {
            // Method 1: Direct Upload
            directUpload: async (credentials, fileBuffer, filename, filetype, isPublic, logger) => {
                logger.logSummary('SDK v2 - Direct Upload Method');

                return new Promise((resolve, reject) => {
                    const _AWS = window.AWS;
                    _AWS.config.update({
                        accessKeyId: credentials.AccessKeyId,
                        secretAccessKey: credentials.SecretAccessKey,
                        sessionToken: credentials.SessionToken,
                        region: credentials.region,
                        httpOptions: {
                            timeout: 3600000, // 1 hour
                            connectTimeout: 300000 // 5 minutes
                        }
                    });

                    const s3 = new _AWS.S3({ apiVersion: '2006-03-01' });

                    const params = {
                        Bucket: credentials.bucket,
                        Key: credentials.filepath,
                        Body: fileBuffer.buffer,
                        ContentType: credentials.contentType,
                        ACL: "private"
                    };

                    const upload = s3.upload(params);

                    upload.on('httpUploadProgress', (progress) => {
                        const percent = Math.round((progress.loaded / progress.total) * 100);
                        logger.logSummary(`SDK v2 Direct Upload Progress: ${percent}%`);
                    });

                    upload.send((err, data) => {
                        if (err) {
                            logger.logSummary(`SDK v2 Direct Upload Failed: ${err.message}`);
                            reject(err);
                        } else {
                            logger.logSummary(`SDK v2 Direct Upload Success: ${data.Key}`);
                            resolve({ status: true, data: { key: data.Key } });
                        }
                    });
                });
            },

            // Method 2: Chunk Upload
            chunkUpload: async (credentials, fileBuffer, filename, filetype, isPublic, logger) => {
                logger.logSummary('SDK v2 - Chunk Upload Method');

                // S3 multipart minimum part size is 5MB (except last part)
                const MIN_S3_PART_SIZE = 5 * 1024 * 1024;
                if (fileBuffer.length < MIN_S3_PART_SIZE) {
                    logger.logSummary('File too small for chunk/multipart upload, must be at least 5MB. Use direct upload instead.');
                    return { status: false, msg: 'File too small for chunk/multipart upload' };
                }

                return new Promise(async (resolve, reject) => {
                    try {
                        const _AWS = window.AWS;
                        _AWS.config.update({
                            accessKeyId: credentials.AccessKeyId,
                            secretAccessKey: credentials.SecretAccessKey,
                            sessionToken: credentials.SessionToken,
                            region: credentials.region
                        });

                        const s3 = new _AWS.S3({ apiVersion: '2006-03-01' });

                        // For chunk upload, we'll use multipart but with S3 minimum chunk size
                        const chunkSize = 5 * 1024 * 1024; // 5MB chunks
                        const chunks = Math.ceil(fileBuffer.length / chunkSize);

                        logger.logSummary(`SDK v2 Chunk Upload: ${chunks} chunks of ${chunkSize} bytes each`);

                        const createMultipartParams = {
                            Bucket: credentials.bucket,
                            Key: credentials.filepath,
                            ContentType: credentials.contentType
                        };

                        const multipartData = await new Promise((resolve, reject) => {
                            s3.createMultipartUpload(createMultipartParams, (err, data) => {
                                if (err) reject(err);
                                else resolve(data);
                            });
                        });

                        const uploadId = multipartData.UploadId;
                        const uploadedParts = [];

                        // Upload chunks sequentially
                        for (let partNumber = 1; partNumber <= chunks; partNumber++) {
                            const start = (partNumber - 1) * chunkSize;
                            const end = Math.min(start + chunkSize, fileBuffer.length);
                            const chunk = fileBuffer.slice(start, end);

                            logger.logSummary(`SDK v2 Chunk Upload: Uploading part ${partNumber}/${chunks}`);

                            const partData = await new Promise((resolve, reject) => {
                                const uploadPartParams = {
                                    Bucket: credentials.bucket,
                                    Key: credentials.filepath,
                                    PartNumber: partNumber,
                                    UploadId: uploadId,
                                    Body: chunk.buffer
                                };

                                s3.uploadPart(uploadPartParams, (err, data) => {
                                    if (err) reject(err);
                                    else resolve(data);
                                });
                            });

                            uploadedParts.push({
                                ETag: partData.ETag,
                                PartNumber: partNumber
                            });
                        }

                        // Complete multipart upload
                        const completeParams = {
                            Bucket: credentials.bucket,
                            Key: credentials.filepath,
                            UploadId: uploadId,
                            MultipartUpload: { Parts: uploadedParts }
                        };

                        const finalData = await new Promise((resolve, reject) => {
                            s3.completeMultipartUpload(completeParams, (err, data) => {
                                if (err) reject(err);
                                else resolve(data);
                            });
                        });

                        logger.logSummary(`SDK v2 Chunk Upload Success: ${finalData.Key}`);
                        resolve({ status: true, data: { key: finalData.Key } });

                    } catch (error) {
                        logger.logSummary(`SDK v2 Chunk Upload Failed: ${error.message}`);
                        reject(error);
                    }
                });
            },

            // Method 3: Multipart Upload
            multipartUpload: async (credentials, fileBuffer, filename, filetype, isPublic, logger) => {
                logger.logSummary('SDK v2 - Multipart Upload Method');

                // S3 multipart minimum part size is 5MB (except last part)
                const MIN_S3_PART_SIZE = 5 * 1024 * 1024;
                if (fileBuffer.length < MIN_S3_PART_SIZE) {
                    logger.logSummary('File too small for chunk/multipart upload, must be at least 5MB. Use direct upload instead.');
                    return { status: false, msg: 'File too small for chunk/multipart upload' };
                }

                return new Promise(async (resolve, reject) => {
                    try {
                        const _AWS = window.AWS;
                        _AWS.config.update({
                            accessKeyId: credentials.AccessKeyId,
                            secretAccessKey: credentials.SecretAccessKey,
                            sessionToken: credentials.SessionToken,
                            region: credentials.region
                        });

                        const s3 = new _AWS.S3({ apiVersion: '2006-03-01' });

                        const partSize = CHUNK_SIZE < MIN_S3_PART_SIZE ? MIN_S3_PART_SIZE : CHUNK_SIZE;
                        const numParts = Math.ceil(fileBuffer.length / partSize);

                        logger.logSummary(`SDK v2 Multipart Upload: ${numParts} parts of ${partSize} bytes each`);

                        const createMultipartParams = {
                            Bucket: credentials.bucket,
                            Key: credentials.filepath,
                            ContentType: credentials.contentType
                        };

                        const multipartData = await new Promise((resolve, reject) => {
                            s3.createMultipartUpload(createMultipartParams, (err, data) => {
                                if (err) reject(err);
                                else resolve(data);
                            });
                        });

                        const uploadId = multipartData.UploadId;
                        const uploadPromises = [];

                        // Upload parts in parallel
                        for (let partNumber = 1; partNumber <= numParts; partNumber++) {
                            const start = (partNumber - 1) * partSize;
                            const end = Math.min(start + partSize, fileBuffer.length);
                            const chunk = fileBuffer.slice(start, end);

                            const uploadPartPromise = new Promise((resolve, reject) => {
                                const uploadPartParams = {
                                    Bucket: credentials.bucket,
                                    Key: credentials.filepath,
                                    PartNumber: partNumber,
                                    UploadId: uploadId,
                                    Body: chunk.buffer
                                };

                                s3.uploadPart(uploadPartParams, (err, partData) => {
                                    if (err) reject(err);
                                    else resolve({
                                        ETag: partData.ETag,
                                        PartNumber: partNumber
                                    });
                                });
                            });

                            uploadPromises.push(uploadPartPromise);
                        }

                        const uploadedParts = await Promise.all(uploadPromises);

                        // Complete multipart upload
                        const completeParams = {
                            Bucket: credentials.bucket,
                            Key: credentials.filepath,
                            UploadId: uploadId,
                            MultipartUpload: { Parts: uploadedParts }
                        };

                        const finalData = await new Promise((resolve, reject) => {
                            s3.completeMultipartUpload(completeParams, (err, data) => {
                                if (err) reject(err);
                                else resolve(data);
                            });
                        });

                        logger.logSummary(`SDK v2 Multipart Upload Success: ${finalData.Key}`);
                        resolve({ status: true, data: { key: finalData.Key } });

                    } catch (error) {
                        logger.logSummary(`SDK v2 Multipart Upload Failed: ${error.message}`);
                        reject(error);
                    }
                });
            },

            // Method 4: Fast Speed Upload
            fastSpeedUpload: async (credentials, fileBuffer, filename, filetype, isPublic, logger) => {
                logger.logSummary('SDK v2 - Fast Speed Upload Method');

                return new Promise(async (resolve, reject) => {
                    try {
                        const _AWS = window.AWS;
                        _AWS.config.update({
                            accessKeyId: credentials.AccessKeyId,
                            secretAccessKey: credentials.SecretAccessKey,
                            sessionToken: credentials.SessionToken,
                            region: credentials.region,
                            httpOptions: {
                                timeout: 3600000,
                                connectTimeout: 300000,
                                maxRetries: 0 // No retries for speed
                            }
                        });

                        const s3 = new _AWS.S3({ apiVersion: '2006-03-01' });

                        // Use larger chunks and higher concurrency for speed
                        const partSize = 100 * 1024 * 1024; // 100MB chunks
                        const numParts = Math.ceil(fileBuffer.length / partSize);

                        logger.logSummary(`SDK v2 Fast Speed Upload: ${numParts} parts of ${partSize} bytes each`);

                        const createMultipartParams = {
                            Bucket: credentials.bucket,
                            Key: credentials.filepath,
                            ContentType: credentials.contentType
                        };

                        const multipartData = await new Promise((resolve, reject) => {
                            s3.createMultipartUpload(createMultipartParams, (err, data) => {
                                if (err) reject(err);
                                else resolve(data);
                            });
                        });

                        const uploadId = multipartData.UploadId;
                        const uploadedParts = [];

                        // Upload with maximum concurrency
                        for (let i = 0; i < numParts; i += MAX_CONCURRENCY) {
                            const batch = [];

                            for (let j = 0; j < MAX_CONCURRENCY && i + j < numParts; j++) {
                                const partNumber = i + j + 1;
                                const start = (i + j) * partSize;
                                const end = Math.min(start + partSize, fileBuffer.length);
                                const chunk = fileBuffer.slice(start, end);

                                const uploadPartPromise = new Promise((resolve, reject) => {
                                    const uploadPartParams = {
                                        Bucket: credentials.bucket,
                                        Key: credentials.filepath,
                                        PartNumber: partNumber,
                                        UploadId: uploadId,
                                        Body: chunk.buffer
                                    };

                                    s3.uploadPart(uploadPartParams, (err, partData) => {
                                        if (err) reject(err);
                                        else resolve({
                                            ETag: partData.ETag,
                                            PartNumber: partNumber
                                        });
                                    });
                                });

                                batch.push(uploadPartPromise);
                            }

                            const batchResults = await Promise.all(batch);
                            uploadedParts.push(...batchResults);

                            logger.logSummary(`SDK v2 Fast Speed Upload: Completed batch ${Math.floor(i / MAX_CONCURRENCY) + 1}`);
                        }

                        // Complete multipart upload
                        const completeParams = {
                            Bucket: credentials.bucket,
                            Key: credentials.filepath,
                            UploadId: uploadId,
                            MultipartUpload: { Parts: uploadedParts }
                        };

                        const finalData = await new Promise((resolve, reject) => {
                            s3.completeMultipartUpload(completeParams, (err, data) => {
                                if (err) reject(err);
                                else resolve(data);
                            });
                        });

                        logger.logSummary(`SDK v2 Fast Speed Upload Success: ${finalData.Key}`);
                        resolve({ status: true, data: { key: finalData.Key } });

                    } catch (error) {
                        logger.logSummary(`SDK v2 Fast Speed Upload Failed: ${error.message}`);
                        reject(error);
                    }
                });
            }
        };

        // Flow 2: AWS SDK v3 Upload Methods
        const uploadToS3v3 = {
            // Method 1: Direct Upload
            directUpload: async (credentials, fileBuffer, filename, filetype, isPublic, logger) => {
                logger.logSummary('SDK v3 - Direct Upload Method');

                try {
                    const s3Client = new S3Client({
                        region: credentials.region,
                        credentials: {
                            accessKeyId: credentials.AccessKeyId,
                            secretAccessKey: credentials.SecretAccessKey,
                            sessionToken: credentials.SessionToken
                        }
                    });

                    const command = new PutObjectCommand({
                        Bucket: credentials.bucket,
                        Key: credentials.filepath,
                        Body: fileBuffer.buffer,
                        ContentType: credentials.contentType
                    });

                    const result = await s3Client.send(command);
                    logger.logSummary(`SDK v3 Direct Upload Success: ${credentials.filepath}`);
                    return { status: true, data: { key: credentials.filepath } };

                } catch (error) {
                    logger.logSummary(`SDK v3 Direct Upload Failed: ${error.message}`);
                    throw error;
                }
            },

            // Method 2: Chunk Upload
            chunkUpload: async (credentials, fileBuffer, filename, filetype, isPublic, logger) => {
                logger.logSummary('SDK v3 - Chunk Upload Method');

                // S3 multipart minimum part size is 5MB (except last part)
                const MIN_S3_PART_SIZE = 5 * 1024 * 1024;
                if (fileBuffer.length < MIN_S3_PART_SIZE) {
                    logger.logSummary('File too small for chunk/multipart upload, must be at least 5MB. Use direct upload instead.');
                    return { status: false, msg: 'File too small for chunk/multipart upload' };
                }

                try {
                    const s3Client = new S3Client({
                        region: credentials.region,
                        credentials: {
                            accessKeyId: credentials.AccessKeyId,
                            secretAccessKey: credentials.SecretAccessKey,
                            sessionToken: credentials.SessionToken
                        }
                    });

                    const chunkSize = 5 * 1024 * 1024; // 5MB chunks
                    const chunks = Math.ceil(fileBuffer.length / chunkSize);

                    logger.logSummary(`SDK v3 Chunk Upload: ${chunks} chunks of ${chunkSize} bytes each`);

                    const createMultipartCommand = new CreateMultipartUploadCommand({
                        Bucket: credentials.bucket,
                        Key: credentials.filepath,
                        ContentType: credentials.contentType
                    });

                    const multipartUpload = await s3Client.send(createMultipartCommand);
                    const uploadId = multipartUpload.UploadId;
                    const uploadedParts = [];

                    // Upload chunks sequentially
                    for (let partNumber = 1; partNumber <= chunks; partNumber++) {
                        const start = (partNumber - 1) * chunkSize;
                        const end = Math.min(start + chunkSize, fileBuffer.length);
                        const chunk = fileBuffer.slice(start, end);

                        logger.logSummary(`SDK v3 Chunk Upload: Uploading part ${partNumber}/${chunks}`);

                        const uploadPartCommand = new UploadPartCommand({
                            Bucket: credentials.bucket,
                            Key: credentials.filepath,
                            PartNumber: partNumber,
                            UploadId: uploadId,
                            Body: chunk.buffer
                        });

                        const partData = await s3Client.send(uploadPartCommand);
                        uploadedParts.push({
                            ETag: partData.ETag,
                            PartNumber: partNumber
                        });
                    }

                    // Complete multipart upload
                    const completeCommand = new CompleteMultipartUploadCommand({
                        Bucket: credentials.bucket,
                        Key: credentials.filepath,
                        UploadId: uploadId,
                        MultipartUpload: { Parts: uploadedParts }
                    });

                    const result = await s3Client.send(completeCommand);
                    logger.logSummary(`SDK v3 Chunk Upload Success: ${result.Key}`);
                    return { status: true, data: { key: result.Key } };

                } catch (error) {
                    logger.logSummary(`SDK v3 Chunk Upload Failed: ${error.message}`);
                    throw error;
                }
            },

            // Method 3: Multipart Upload
            multipartUpload: async (credentials, fileBuffer, filename, filetype, isPublic, logger) => {
                logger.logSummary('SDK v3 - Multipart Upload Method');

                // S3 multipart minimum part size is 5MB (except last part)
                const MIN_S3_PART_SIZE = 5 * 1024 * 1024;
                if (fileBuffer.length < MIN_S3_PART_SIZE) {
                    logger.logSummary('File too small for chunk/multipart upload, must be at least 5MB. Use direct upload instead.');
                    return { status: false, msg: 'File too small for chunk/multipart upload' };
                }

                try {
                    const s3Client = new S3Client({
                        region: credentials.region,
                        credentials: {
                            accessKeyId: credentials.AccessKeyId,
                            secretAccessKey: credentials.SecretAccessKey,
                            sessionToken: credentials.SessionToken
                        }
                    });

                    const partSize = CHUNK_SIZE < MIN_S3_PART_SIZE ? MIN_S3_PART_SIZE : CHUNK_SIZE;
                    const chunks = Math.ceil(fileBuffer.length / partSize);

                    logger.logSummary(`SDK v3 Multipart Upload: ${chunks} parts of ${partSize} bytes each`);

                    const createMultipartCommand = new CreateMultipartUploadCommand({
                        Bucket: credentials.bucket,
                        Key: credentials.filepath,
                        ContentType: credentials.contentType
                    });

                    const multipartUpload = await s3Client.send(createMultipartCommand);
                    const uploadId = multipartUpload.UploadId;
                    const uploadedParts = [];

                    // Upload parts in parallel
                    for (let i = 0; i < chunks; i += MAX_CONCURRENCY) {
                        const batch = [];

                        for (let j = 0; j < MAX_CONCURRENCY && i + j < chunks; j++) {
                            const partNumber = i + j + 1;
                            const start = (i + j) * partSize;
                            const end = Math.min(start + partSize, fileBuffer.length);
                            const chunk = fileBuffer.slice(start, end);

                            const uploadPartCommand = new UploadPartCommand({
                                Bucket: credentials.bucket,
                                Key: credentials.filepath,
                                PartNumber: partNumber,
                                UploadId: uploadId,
                                Body: chunk.buffer
                            });

                            batch.push(s3Client.send(uploadPartCommand));
                        }

                        const batchResults = await Promise.all(batch);
                        uploadedParts.push(...batchResults);

                        logger.logSummary(`SDK v3 Multipart Upload: Completed batch ${Math.floor(i / MAX_CONCURRENCY) + 1}`);
                    }

                    // Complete multipart upload
                    const completeCommand = new CompleteMultipartUploadCommand({
                        Bucket: credentials.bucket,
                        Key: credentials.filepath,
                        UploadId: uploadId,
                        MultipartUpload: {
                            Parts: uploadedParts.map((part, index) => ({
                                ETag: part.ETag,
                                PartNumber: index + 1
                            }))
                        }
                    });

                    const result = await s3Client.send(completeCommand);
                    logger.logSummary(`SDK v3 Multipart Upload Success: ${result.Key}`);
                    return { status: true, data: { key: result.Key } };

                } catch (error) {
                    logger.logSummary(`SDK v3 Multipart Upload Failed: ${error.message}`);
                    throw error;
                }
            },

            // Method 4: Fast Speed Upload
            fastSpeedUpload: async (credentials, fileBuffer, filename, filetype, isPublic, logger) => {
                logger.logSummary('SDK v3 - Fast Speed Upload Method');

                try {
                    const s3Client = new S3Client({
                        region: credentials.region,
                        credentials: {
                            accessKeyId: credentials.AccessKeyId,
                            secretAccessKey: credentials.SecretAccessKey,
                            sessionToken: credentials.SessionToken
                        }
                    });

                    const partSize = 100 * 1024 * 1024; // 100MB chunks for maximum speed
                    const chunks = Math.ceil(fileBuffer.length / partSize);

                    logger.logSummary(`SDK v3 Fast Speed Upload: ${chunks} parts of ${partSize} bytes each`);

                    const createMultipartCommand = new CreateMultipartUploadCommand({
                        Bucket: credentials.bucket,
                        Key: credentials.filepath,
                        ContentType: credentials.contentType
                    });

                    const multipartUpload = await s3Client.send(createMultipartCommand);
                    const uploadId = multipartUpload.UploadId;
                    const uploadedParts = [];

                    // Upload with maximum concurrency
                    for (let i = 0; i < chunks; i += MAX_CONCURRENCY) {
                        const batch = [];

                        for (let j = 0; j < MAX_CONCURRENCY && i + j < chunks; j++) {
                            const partNumber = i + j + 1;
                            const start = (i + j) * partSize;
                            const end = Math.min(start + partSize, fileBuffer.length);
                            const chunk = fileBuffer.slice(start, end);

                            const uploadPartCommand = new UploadPartCommand({
                                Bucket: credentials.bucket,
                                Key: credentials.filepath,
                                PartNumber: partNumber,
                                UploadId: uploadId,
                                Body: chunk.buffer
                            });

                            batch.push(s3Client.send(uploadPartCommand));
                        }

                        const batchResults = await Promise.all(batch);
                        uploadedParts.push(...batchResults);

                        logger.logSummary(`SDK v3 Fast Speed Upload: Completed batch ${Math.floor(i / MAX_CONCURRENCY) + 1}`);
                    }

                    // Complete multipart upload
                    const completeCommand = new CompleteMultipartUploadCommand({
                        Bucket: credentials.bucket,
                        Key: credentials.filepath,
                        UploadId: uploadId,
                        MultipartUpload: {
                            Parts: uploadedParts.map((part, index) => ({
                                ETag: part.ETag,
                                PartNumber: index + 1
                            }))
                        }
                    });

                    const result = await s3Client.send(completeCommand);
                    logger.logSummary(`SDK v3 Fast Speed Upload Success: ${result.Key}`);
                    return { status: true, data: { key: result.Key } };

                } catch (error) {
                    logger.logSummary(`SDK v3 Fast Speed Upload Failed: ${error.message}`);
                    throw error;
                }
            }
        };

        // Flow 3: REST API Upload
        const uploadByRestApi = async (file, isPublic, logger) => {
            logger.logSummary('REST API - Upload Method');

            try {
                const params = {
                    'filename': file.name,
                    'filetype': file.type || file.mimeType,
                    'is_public': isPublic
                };

                logger.logSummary(`REST API: Getting STS token with params: ${JSON.stringify(params)}`);

                let stsToken;
                const stsTokenA = await retryOperation(
                    () => $api('general/get-sts-token-new', params),
                    'REST API STS Token',
                    MAX_RETRIES,
                    RETRY_DELAY,
                    logger
                );

                stsToken = stsTokenA.result;

                if (!stsToken || !stsToken.status) {
                    throw new Error(`REST API STS token failed: ${JSON.stringify(stsToken)}`);
                }

                logger.logSummary(`REST API: STS token obtained, uploading to: ${stsToken.data.url}`);

                const uploadResponse = await fetch(stsToken.data.url, {
                    method: stsToken.data.body.method,
                    body: file,
                    headers: {
                        'Content-Type': file.type || file.mimeType
                    }
                });

                if (!uploadResponse.ok) {
                    throw new Error(`REST API upload failed with status: ${uploadResponse.status} - ${uploadResponse.statusText}`);
                }

                logger.logSummary('REST API Upload Success');
                return { status: true, data: { key: stsToken.data.field.key } };

            } catch (error) {
                logger.logSummary(`REST API Upload Failed: ${error.message}`);
                throw error;
            }
        };

        // Main upload function
        upload = async (file, isPublic,options = {}) => {
            const logger = createUploadLogger();
            logger.logSummary('=== UPLOAD STYLE AA - STARTING ===');
            logger.logSummary(`File: ${file?.name}, Size: ${file?.size}, Type: ${file?.type}`);
            logger.logSummary(`Is Public: ${isPublic}`);

            // --- File validation and cloning ---
            if (!(file instanceof File) && !(file instanceof Blob)) {
                logger.logSummary('Upload: Provided file is not a File or Blob');
                return { status: false, msg: 'Upload: Provided file is not a File or Blob' };
            }
            if (file.size === 0) {
                logger.logSummary('Upload: File size is 0');
                return { status: false, msg: 'Upload: File size is 0' };
            }
            if (!file.type) {
                logger.logSummary('Upload: File type is missing');
                return { status: false, msg: 'Upload: File type is missing' };
            }
            // Always clone the file to ensure it's fresh and not consumed
            let freshFile;
            
            try {
                  // Compress file before upload 
                const compressedFile = await compressFile(file, options.compression);  
                const arrayBuffer = await compressedFile.arrayBuffer();
                freshFile = new File([arrayBuffer], randomFileName(compressedFile), {
                    type: compressedFile.type,
                    lastModified: compressedFile.lastModified
                });                
                logger.logSummary('File cloned successfully for upload.');
            } catch (cloneErr) {
                logger.logSummary('File cloning failed: ' + cloneErr.message);
                return { status: false, msg: 'File cloning failed: ' + cloneErr.message };
            }

            try {
                // Process file (use the freshFile)
                const { fileBuffer } = await processFile(freshFile, logger);

                // Set parameters for STS token
                const params = {
                    'filename': freshFile.name,
                    'filetype': file.type || file.mimeType,
                    'is_public': isPublic
                };

                // Dynamic flow execution based on configuration
                for (let flowIndex = 0; flowIndex < UPLOAD_CONFIG.flowOrder.length; flowIndex++) {
                    const flowType = UPLOAD_CONFIG.flowOrder[flowIndex];
                    logger.logSummary(`Flow ${flowIndex + 1}: ${flowType}`);

                    try {
                        if (flowType === 'API' && UPLOAD_CONFIG.enableAPI) {
                            // REST API Upload
                            logger.logSummary('  Method: REST API');
                            const { result: uploadResult, attempt } = await retryOperation(
                                () => uploadByRestApi(freshFile, isPublic, logger),
                                'REST API Upload',
                                MAX_RETRIES,
                                RETRY_DELAY,
                                logger
                            );

                            if (uploadResult && uploadResult.status) {
                                logger.logSummary('    Attempt 1: Success');
                                logger.setFinalStatus('Success', 'REST API', 3, attempt);
                                const finalReport = logger.getFinalReport();
                                //console.log(finalReport);
                                return { ...uploadResult, report: finalReport };
                            }
                        } else if (flowType === 'SDKv2' && UPLOAD_CONFIG.enableSDKv2) {
                            // AWS SDK v2 Upload
                            logger.logSummary('  Method: SDKv2');
                            const stsToken = await retryOperation(
                                () => $api('general/get-sts-token', params),
                                'SDK v2 STS Token',
                                MAX_RETRIES,
                                RETRY_DELAY,
                                logger
                            );

                            if (!stsToken.result.status && [1001,1003].includes(stsToken.result?.code)) {
                                return { status: false, msg: 'User Logged Out' };
                            }

                            if (stsToken && stsToken.result && stsToken.result.status) {
                                const credentials = stsToken.result.data;

                                // Try SDK v2 methods in configured order
                                for (const methodName of UPLOAD_CONFIG.sdkv2MethodOrder) {
                                    if (!UPLOAD_CONFIG[`enable${methodName.charAt(0).toUpperCase() + methodName.slice(1)}`]) {
                                        logger.logSummary(`    ${methodName}: disabled, skipping`);
                                        continue;
                                    }

                                    // Pre-check file size for chunk/multipart/fastSpeed methods (SDK v2)
                                    if ((methodName === 'chunkUpload' || methodName === 'multipartUpload') && fileBuffer.length < 5 * 1024 * 1024) {
                                        logger.logSummary(`    ${methodName}: skipped (file too small)`);
                                        continue;
                                    }
                                    if (methodName === 'fastSpeedUpload' && fileBuffer.length < 1 * 1024 * 1024) {
                                        logger.logSummary(`    ${methodName}: skipped (file too small)`);
                                        continue;
                                    }

                                    try {
                                        const method = uploadToS3v2[methodName];
                                        if (!method) {
                                            logger.logSummary(`    ${methodName}: not found, skipping`);
                                            continue;
                                        }

                                        logger.logSummary(`    ${methodName}: Attempting with retry...`);
                                        let skipDueToSize = false;
                                        let retryResult;
                                        try {
                                            retryResult = await retryOperation(
                                                () => method(credentials, fileBuffer, file.name, file.type, isPublic, logger),
                                                `SDK v2 ${methodName} upload`,
                                                MAX_RETRIES,
                                                RETRY_DELAY,
                                                logger
                                            );
                                        } catch (error) {
                                            retryResult = { result: error, attempt: MAX_RETRIES };
                                        }
                                        const { result, attempt } = retryResult;
                                        if (result && result.status) {
                                            logger.logSummary(`      Success`);
                                            logger.setFinalStatus('Success', `SDK v2 ${methodName}`, 1, attempt);
                                            const finalReport = logger.getFinalReport();
                                            //console.log(finalReport);
                                            // Send Slack alert if attempt > 1
                                            // if (attempt > 1) {
                                            //     const deviceInfo = logger.getDeviceInfo();
                                            //     $api('slack/notify-block', {
                                            //         title: `⚠️ UPLOAD RETRY SUCCESS - ${config.public.ENV} - ${config.public.MERCHANT}`,
                                            //         block: {
                                            //             data: `Upload method succeeded after retry: ${methodName}\nFile: ${file.name}\nAttempts: ${attempt}\nDevice: ${deviceInfo.deviceType} | Browser: ${deviceInfo.browserType}\n\nPartial Log:\n${finalReport}`
                                            //         }
                                            //     });
                                            // }
                                            return { ...result, report: finalReport };
                                        } else if (result && result.msg && result.msg.includes('File too small for chunk/multipart upload')) {
                                            logger.logSummary(`      skipped (file too small)`);
                                            skipDueToSize = true;
                                        } else {
                                            logger.logSummary(`      Failed - ${result && result.message ? result.message : JSON.stringify(result)}`);
                                        }
                                        if (skipDueToSize) continue;
                                    } catch (error) {
                                        logger.logSummary(`      Failed - ${error.message}`);
                                        continue;
                                    }
                                }
                            } else {
                                logger.logSummary('    SDK v2 STS Token failed, proceeding to next flow');
                            }
                        } else if (flowType === 'SDKv3' && UPLOAD_CONFIG.enableSDKv3) {
                            // AWS SDK v3 Upload
                            logger.logSummary('  Method: SDKv3');
                            let credentials;
                            try {
                                const stsToken = await retryOperation(
                                    () => $api('general/get-sts-token', params),
                                    'SDK v3 STS Token',
                                    MAX_RETRIES,
                                    RETRY_DELAY,
                                    logger
                                );

                                if (stsToken && stsToken.result && stsToken.result.status) {
                                    credentials = stsToken.result.data;
                                } else {
                                    throw new Error('SDK v3 STS Token failed');
                                }
                            } catch (error) {
                                logger.logSummary(`    SDK v3 STS Token failed: ${error.message}`);
                                throw error;
                            }

                            // Try SDK v3 methods in configured order
                            for (const methodName of UPLOAD_CONFIG.sdkv3MethodOrder) {
                                if (!UPLOAD_CONFIG[`enable${methodName.charAt(0).toUpperCase() + methodName.slice(1)}`]) {
                                    logger.logSummary(`    ${methodName}: disabled, skipping`);
                                    continue;
                                }

                                // Pre-check file size for chunk/multipart/fastSpeed methods (SDK v3)
                                if ((methodName === 'chunkUpload' || methodName === 'multipartUpload') && fileBuffer.length < 5 * 1024 * 1024) {
                                    logger.logSummary(`    ${methodName}: skipped (file too small)`);
                                    continue;
                                }
                                if (methodName === 'fastSpeedUpload' && fileBuffer.length < 1 * 1024 * 1024) {
                                    logger.logSummary(`    ${methodName}: skipped (file too small)`);
                                    continue;
                                }

                                try {
                                    const method = uploadToS3v3[methodName];
                                    if (!method) {
                                        logger.logSummary(`    ${methodName}: not found, skipping`);
                                        continue;
                                    }

                                    logger.logSummary(`    ${methodName}: Attempting with retry...`);
                                    let skipDueToSize = false;
                                    let retryResult;
                                    try {
                                        retryResult = await retryOperation(
                                            () => method(credentials, fileBuffer, file.name, file.type, isPublic, logger),
                                            `SDK v3 ${methodName} upload`,
                                            MAX_RETRIES,
                                            RETRY_DELAY,
                                            logger
                                        );
                                    } catch (error) {
                                        retryResult = { result: error, attempt: MAX_RETRIES };
                                    }
                                    const { result, attempt } = retryResult;
                                    if (result && result.status) {
                                        logger.logSummary(`      Success`);
                                        logger.setFinalStatus('Success', `SDK v3 ${methodName}`, 2, attempt);
                                        const finalReport = logger.getFinalReport();
                                        //console.log(finalReport);
                                        // Send Slack alert if attempt > 1
                                        // if (attempt > 1) {
                                        //     const deviceInfo = logger.getDeviceInfo();
                                        //     $api('slack/notify-block', {
                                        //         title: `⚠️ UPLOAD RETRY SUCCESS - ${config.public.ENV} - ${config.public.MERCHANT}`,
                                        //         block: {
                                        //             data: `Upload method succeeded after retry: ${methodName}\nFile: ${file.name}\nAttempts: ${attempt}\nDevice: ${deviceInfo.deviceType} | Browser: ${deviceInfo.browserType}\n\nPartial Log:\n${finalReport}`
                                        //         }
                                        //     });
                                        // }
                                        return { ...result, report: finalReport };
                                    } else if (result && result.msg && result.msg.includes('File too small for chunk/multipart upload')) {
                                        logger.logSummary(`      skipped (file too small)`);
                                        skipDueToSize = true;
                                    } else {
                                        logger.logSummary(`      Failed - ${result && result.message ? result.message : JSON.stringify(result)}`);
                                    }
                                    if (skipDueToSize) continue;
                                } catch (error) {
                                    logger.logSummary(`      Failed - ${error.message}`);
                                    continue;
                                }
                            }
                        } else {
                            logger.logSummary(`${flowType} flow is disabled, skipping`);
                        }
                    } catch (error) {
                        logger.logSummary(`${flowType} Flow failed: ${error.message}`);
                    }
                }

                // All flows failed
                logger.logSummary('=== ALL UPLOAD FLOWS FAILED ===');
                logger.setFinalStatus('Failed', 'All Methods', 0, 0);
                const finalReport = logger.getFinalReport();
                //console.log(finalReport);

                // Send failure notification
                const deviceInfo = logger.getDeviceInfo();
                $api('slack/notify-block', {
                    title: `❌ UPLOAD AA FAILED - ${config.public.ENV} - ${config.public.MERCHANT}`,
                    block: {
                        data: `All upload flows failed for file: ${file.name}\n\nDevice: ${deviceInfo.deviceType} | Browser: ${deviceInfo.browserType}\n\nComplete Log:\n${finalReport}`
                    }
                });

                return { status: false, msg: 'All upload flows failed', report: finalReport };

            } catch (error) {
                logger.logSummary(`Upload AA Error: ${error.message}`);
                logger.setFinalStatus('Failed', 'Error', 0, 0);
                const finalReport = logger.getFinalReport();
               // console.log(finalReport);

                // Send error notification
                const deviceInfo = logger.getDeviceInfo();
                $api('slack/notify-block', {
                    title: `❌ UPLOAD AA ERROR - ${config.public.ENV} - ${config.public.MERCHANT}`,
                    block: {
                        data: `Upload AA error: ${error.message}\n\nDevice: ${deviceInfo.deviceType} | Browser: ${deviceInfo.browserType}\n\nComplete Log:\n${finalReport}`
                    }
                });

                return { status: false, msg: error.message, report: finalReport };
            }
        };

        // Helper function to change upload configuration
        const setUploadConfig = (newConfig) => {
            Object.assign(UPLOAD_CONFIG, newConfig);
        };

        // Assign the functions and config to top-level variables
        setUploadConfigFunction = setUploadConfig;
        uploadConfig = UPLOAD_CONFIG;

    } else if (uploadStyle == "1") {
        const { $api } = useNuxtApp()
        try {
            // Main upload function
            upload = async (file, isPublic, preReadData = null) => {
                let uploadLog = [];
                let hasFailures = false; // Track if there were any failures
                uploadLog.push("Upload style 1");
                uploadLog.push(""); // Empty line for spacing

                // Validate file object first
                if (!file && !preReadData) {
                    uploadLog.push("Error: No file or pre-read data provided");
                    $api('slack/notify-block', {
                        title: `❌ FILE ERROR - ${config.public.ENV} - ${config.public.MERCHANT}`,
                        block: { data: `No file or pre-read data provided for upload` }
                    });
                    return { status: false, msg: "No file or pre-read data provided" };
                }

                // If we have pre-read data, use it directly
                let fileBuffer;
                let freshFile;
                let preReadSuccess = false;
                let newFileName = randomFileName(file);

                if (preReadData) {
                    uploadLog.push("Using pre-read file data");
                    uploadLog.push(`Pre-read data type: ${typeof preReadData}`);
                    uploadLog.push(`Pre-read data constructor: ${preReadData.constructor.name}`);

                    try {
                        if (preReadData instanceof ArrayBuffer) {
                            fileBuffer = new Uint8Array(preReadData);
                            freshFile = new File([preReadData], newFileName || 'uploaded-file', {
                                type: file?.type || 'application/octet-stream',
                                lastModified: file?.lastModified || Date.now()
                            });
                            uploadLog.push("Processed ArrayBuffer pre-read data");
                            preReadSuccess = true;
                        } else if (preReadData instanceof Uint8Array) {
                            fileBuffer = preReadData;
                            freshFile = new File([preReadData.buffer], newFileName || 'uploaded-file', {
                                type: file?.type || 'application/octet-stream',
                                lastModified: file?.lastModified || Date.now()
                            });
                            uploadLog.push("Processed Uint8Array pre-read data");
                            preReadSuccess = true;
                        } else if (preReadData instanceof File) {
                            fileBuffer = new Uint8Array(await preReadData.arrayBuffer());
                            freshFile = preReadData;
                            uploadLog.push("Processed File pre-read data");
                            preReadSuccess = true;
                        } else if (preReadData instanceof Blob) {
                            const arrayBuffer = await preReadData.arrayBuffer();
                            fileBuffer = new Uint8Array(arrayBuffer);
                            freshFile = new File([arrayBuffer], newFileName || 'uploaded-file', {
                                type: preReadData.type || file?.type || 'application/octet-stream',
                                lastModified: file?.lastModified || Date.now()
                            });
                            uploadLog.push("Processed Blob pre-read data");
                            preReadSuccess = true;
                        } else if (typeof preReadData === 'string') {
                            const encoder = new TextEncoder();
                            fileBuffer = encoder.encode(preReadData);
                            freshFile = new File([fileBuffer], newFileName || 'uploaded-file', {
                                type: file?.type || 'text/plain',
                                lastModified: file?.lastModified || Date.now()
                            });
                            uploadLog.push("Processed string pre-read data");
                            preReadSuccess = true;
                        } else if (Array.isArray(preReadData)) {
                            fileBuffer = new Uint8Array(preReadData);
                            freshFile = new File([fileBuffer], newFileName || 'uploaded-file', {
                                type: file?.type || 'application/octet-stream',
                                lastModified: file?.lastModified || Date.now()
                            });
                            uploadLog.push("Processed array pre-read data");
                            preReadSuccess = true;
                        } else if (typeof preReadData === 'object' && preReadData !== null) {
                            // Simple object handling - just try to use it as a File
                            if (preReadData instanceof File || preReadData instanceof Blob) {
                                const arrayBuffer = await preReadData.arrayBuffer();
                                fileBuffer = new Uint8Array(arrayBuffer);
                                freshFile = new File([arrayBuffer], newFileName || 'uploaded-file', {
                                    type: preReadData.type || file?.type || 'application/octet-stream',
                                    lastModified: file?.lastModified || Date.now()
                                });
                                uploadLog.push("Processed object as File/Blob");
                                preReadSuccess = true;
                            } else {
                                uploadLog.push("Pre-read data is an object but not a File/Blob, falling back to original file");
                                preReadSuccess = false;
                            }
                        }
                    } catch (preReadError) {
                        uploadLog.push(`Pre-read data processing failed: ${preReadError.message}`);
                        preReadSuccess = false;
                    }

                    if (preReadSuccess) {
                        uploadLog.push(`Pre-read data used: ${fileBuffer.length} bytes`);
                    } else {
                        uploadLog.push("Pre-read data failed, falling back to original file reading logic");
                        // Continue to the original file reading logic below
                    }
                }

                // If no pre-read data or pre-read failed, use original file reading logic
                if (!preReadData || !preReadSuccess) {
                    // Original file reading logic
                    if (!(file instanceof File) && !(file instanceof Blob)) {
                        uploadLog.push(`Error: Invalid file type - ${typeof file}`);
                        $api('slack/notify-block', {
                            title: `❌ FILE ERROR - ${config.public.ENV} - ${config.public.MERCHANT}`,
                            block: { data: `Invalid file type: ${typeof file}` }
                        });
                        return { status: false, msg: `Invalid file type: ${typeof file}` };
                    }

                    uploadLog.push(`File validation passed: ${file.name}, ${file.size} bytes, ${file.type}`);

                    // Additional debugging information
                    uploadLog.push(`File constructor: ${file.constructor.name}`);
                    uploadLog.push(`File instanceof File: ${file instanceof File}`);
                    uploadLog.push(`File instanceof Blob: ${file instanceof Blob}`);
                    uploadLog.push(`File has arrayBuffer method: ${typeof file.arrayBuffer === 'function'}`);
                    uploadLog.push(`File size: ${file.size} bytes`);
                    uploadLog.push(`File lastModified: ${file.lastModified}`);

                    // Create a fresh file object to avoid consumption issues
                    try {
                        uploadLog.push("Creating fresh file object...");

                        // Method 1: Try to create a fresh File object using slice
                        try {
                            const blob = file.slice(0, file.size, file.type);
                            freshFile = new File([blob], newFileName, {
                                type: file.type,
                                lastModified: file.lastModified
                            });
                            uploadLog.push("Fresh file created using slice method");
                        } catch (sliceError) {
                            uploadLog.push(`Slice method failed: ${sliceError.message}`);

                            // Method 2: Try to create a fresh File object using stream
                            try {
                                if (typeof file.stream === 'function') {
                                    const stream = file.stream();
                                    const chunks = [];
                                    const reader = stream.getReader();

                                    while (true) {
                                        const { done, value } = await reader.read();
                                        if (done) break;
                                        chunks.push(value);
                                    }

                                    const blob = new Blob(chunks, { type: file.type });
                                    freshFile = new File([blob], newFileName, {
                                        type: file.type,
                                        lastModified: file.lastModified
                                    });
                                    uploadLog.push("Fresh file created using stream method");
                                } else {
                                    throw new Error("Stream method not supported");
                                }
                            } catch (streamError) {
                                uploadLog.push(`Stream method failed: ${streamError.message}`);

                                // Method 3: Try to create a fresh File object using FileReader
                                try {
                                    const fileReader = new FileReader();
                                    const arrayBuffer = await new Promise((resolve, reject) => {
                                        fileReader.onload = () => resolve(fileReader.result);
                                        fileReader.onerror = () => reject(fileReader.error);
                                        fileReader.readAsArrayBuffer(file);
                                    });

                                    const blob = new Blob([arrayBuffer], { type: file.type });
                                    freshFile = new File([blob], newFileName, {
                                        type: file.type,
                                        lastModified: file.lastModified
                                    });
                                    uploadLog.push("Fresh file created using FileReader method");
                                } catch (fileReaderError) {
                                    uploadLog.push(`FileReader method failed: ${fileReaderError.message}`);

                                    // Method 4: Last resort - try to create a minimal file object
                                    try {
                                        // Create minimal fallback data
                                        try {
                                            // Try to create a minimal file with placeholder content
                                            const placeholderText = `File upload placeholder for ${file.name}`;
                                            const encoder = new TextEncoder();
                                            const placeholderBuffer = encoder.encode(placeholderText);

                                            fileBuffer = placeholderBuffer;
                                            freshFile = new File([placeholderBuffer], newFileName, {
                                                type: file.type || 'text/plain',
                                                lastModified: file.lastModified
                                            });
                                            uploadLog.push("Created fallback placeholder file - upload methods will be attempted");
                                            uploadLog.push(`Fallback file size: ${fileBuffer.length} bytes`);
                                            uploadLog.push("Note: This will upload a placeholder file instead of the original content");
                                        } catch (fallbackError) {
                                            uploadLog.push(`Fallback creation failed: ${fallbackError.message}`);

                                            // Last resort: empty buffer
                                            try {
                                                const emptyBuffer = new Uint8Array(0);
                                                fileBuffer = emptyBuffer;
                                                freshFile = new File([emptyBuffer], newFileName, {
                                                    type: file.type,
                                                    lastModified: file.lastModified
                                                });
                                                uploadLog.push("Created empty buffer fallback - upload methods will be attempted");
                                                uploadLog.push("Warning: This will result in empty file uploads");
                                            } catch (emptyFallbackError) {
                                                uploadLog.push(`Empty fallback creation failed: ${emptyFallbackError.message}`);
                                                $api('slack/notify-block', {
                                                    title: `❌ FILE READ ERROR - ${config.public.ENV} - ${config.public.MERCHANT}`,
                                                    block: { data: `Failed to create/read fresh file: ${error.message}\n\nFile info: ${file.name}, ${file.size} bytes, ${file.type}\n\nLog:\n${uploadLog.join('\n')}\n\nSuggestion: Pass pre-read file data as third parameter to avoid this error.` }
                                                });
                                                return { status: false, msg: `File creation/read failed: ${error.message}. Consider passing pre-read file data.` };
                                            }
                                        }
                                    } catch (minimalError) {
                                        uploadLog.push(`Minimal method failed: ${minimalError.message}`);
                                        throw new Error(`All file creation methods failed. File may be corrupted or already consumed.`);
                                    }
                                }
                            }
                        }

                        // Now read the fresh file
                        uploadLog.push("Reading fresh file...");
                        const arrayBuffer = await freshFile.arrayBuffer();
                        fileBuffer = new Uint8Array(arrayBuffer);
                        uploadLog.push(`Fresh file read successfully: ${fileBuffer.length} bytes`);

                    } catch (error) {
                        uploadLog.push(`File creation/read failed: ${error.message}`);
                        uploadLog.push("Suggestion: Pass pre-read file data as third parameter to avoid this error");

                        // Instead of stopping completely, try to continue with fallback
                        uploadLog.push("Attempting to continue with fallback approach...");

                        // Create minimal fallback data
                        try {
                            // Try to create a minimal file with placeholder content
                            const placeholderText = `File upload placeholder for ${file.name}`;
                            const encoder = new TextEncoder();
                            const placeholderBuffer = encoder.encode(placeholderText);

                            fileBuffer = placeholderBuffer;
                            freshFile = new File([placeholderBuffer], newFileName, {
                                type: file.type || 'text/plain',
                                lastModified: file.lastModified
                            });
                            uploadLog.push("Created fallback placeholder file - upload methods will be attempted");
                            uploadLog.push(`Fallback file size: ${fileBuffer.length} bytes`);
                            uploadLog.push("Note: This will upload a placeholder file instead of the original content");
                        } catch (fallbackError) {
                            uploadLog.push(`Fallback creation failed: ${fallbackError.message}`);

                            // Last resort: empty buffer
                            try {
                                const emptyBuffer = new Uint8Array(0);
                                fileBuffer = emptyBuffer;
                                freshFile = new File([emptyBuffer], newFileName, {
                                    type: file.type,
                                    lastModified: file.lastModified
                                });
                                uploadLog.push("Created empty buffer fallback - upload methods will be attempted");
                                uploadLog.push("Warning: This will result in empty file uploads");
                            } catch (emptyFallbackError) {
                                uploadLog.push(`Empty fallback creation failed: ${emptyFallbackError.message}`);
                                $api('slack/notify-block', {
                                    title: `❌ FILE READ ERROR - ${config.public.ENV} - ${config.public.MERCHANT}`,
                                    block: { data: `Failed to create/read fresh file: ${error.message}\n\nFile info: ${file.name}, ${file.size} bytes, ${file.type}\n\nLog:\n${uploadLog.join('\n')}\n\nSuggestion: Pass pre-read file data as third parameter to avoid this error.` }
                                });
                                return { status: false, msg: `File creation/read failed: ${error.message}. Consider passing pre-read file data.` };
                            }
                        }
                    }
                }

                //Set Params
                let params = {
                    'filename': freshFile?.name,
                    'filetype': file.type || file.mimeType,
                    'is_public': isPublic
                }
                // Rotation between SDK v2, SDK v3, and API methods (up to 3 attempts)
                const maxAttempts = 3;
                // Define the desired order: [SDK v2, SDK v3, API]
                const methodOrder = ['SDKv2', 'SDKv3', 'API'];
                for (let attempt = 1; attempt <= maxAttempts; attempt++) {
                    methodType = methodOrder[attempt - 1];
                    try {
                        if (methodType === 'SDKv2') {
                            uploadLog.push(`Attempt ${attempt}: Using SDK v2 Method`);
                            const stsToken = await retryOperation(() => $api('general/get-sts-token', params), 'SDK v2 STS token', 3, 500, uploadLog);
                            if (!stsToken || !stsToken.result || !stsToken.result.status) {
                                const msg = `SDK v2 STS token failed after 3 retries: ${JSON.stringify(stsToken)}`;
                                uploadLog.push(msg);
                                hasFailures = true; // Mark that we had failures
                                throw new Error(stsToken);
                            }
                            let credentials = stsToken.result.data;
                            // Pass fileBuffer instead of file object
                            let result = await retryOperation(() => uploadToS3v2.directUpload(credentials, fileBuffer, newFileName, file.type, isPublic, uploadLog), 'SDK v2 upload', 3, 1000, uploadLog);
                            if (result && result.status) {
                                // Only send success notification if there were previous failures
                                if (hasFailures) {
                                    $api('slack/notify-block', {
                                        title: `✅ UPLOAD SUCCESS - ${config.public.ENV} - ${config.public.MERCHANT}`,
                                        block: { data: `Upload completed successfully using ${methodType} method after previous failures.\n\nComplete Log:\n${uploadLog.join('\n')}` }
                                    });
                                }
                                return result;
                            } else {
                                hasFailures = true; // Mark that we had failures
                                throw new Error(result);
                            }
                        } else if (methodType === 'SDKv3') {
                            uploadLog.push(`Attempt ${attempt}: Using SDK v3 Method`);
                            const stsToken = await retryOperation(() => $api('general/get-sts-token', params), 'SDK v3 STS token', 3, 500, uploadLog);
                            if (!stsToken || !stsToken.result || !stsToken.result.status) {
                                const msg = `SDK v3 STS token failed after 3 retries: ${JSON.stringify(stsToken)}`;
                                uploadLog.push(msg);
                                hasFailures = true; // Mark that we had failures
                                throw new Error(stsToken);
                            }
                            let credentials = stsToken.result.data;
                            // Pass fileBuffer instead of file object
                            let result = await retryOperation(() => uploadToS3v3.directUpload(credentials, fileBuffer, newFileName, file.type, isPublic, uploadLog), 'SDK v3 upload', 3, 1000, uploadLog);
                            if (result && result.status) {
                                // Only send success notification if there were previous failures
                                if (hasFailures) {
                                    $api('slack/notify-block', {
                                        title: `✅ UPLOAD SUCCESS - ${config.public.ENV} - ${config.public.MERCHANT}`,
                                        block: { data: `Upload completed successfully using ${methodType} method after previous failures.\n\nComplete Log:\n${uploadLog.join('\n')}` }
                                    });
                                }
                                return result;
                            } else {
                                hasFailures = true; // Mark that we had failures
                                throw new Error(result);
                            }
                        } else if (methodType === 'API') {
                            uploadLog.push(`Attempt ${attempt}: Using API Method`);
                            const stsTokenApi = await retryOperation(() => $api('general/get-sts-token-new', params), 'STS Token API', 3, 500, uploadLog);
                            if (!stsTokenApi || !stsTokenApi.result || !stsTokenApi.result.status) {
                                const msg = `API STS token failed after 3 retries: ${JSON.stringify(stsTokenApi)}`;
                                uploadLog.push(msg);
                                hasFailures = true; // Mark that we had failures
                                throw new Error(msg);
                            }
                            // Use the fresh file object for API upload
                            let result = await retryOperation(() => uploadByRestApi(freshFile, isPublic, uploadLog), 'API upload', 3, 1000, uploadLog);
                            if (result && result.status) {
                                // Only send success notification if there were previous failures
                                if (hasFailures) {
                                    $api('slack/notify-block', {
                                        title: `✅ UPLOAD SUCCESS - ${config.public.ENV} - ${config.public.MERCHANT}`,
                                        block: { data: `Upload completed successfully using ${methodType} method after previous failures.\n\nComplete Log:\n${uploadLog.join('\n')}` }
                                    });
                                }
                                return result;
                            } else {
                                hasFailures = true; // Mark that we had failures
                                throw new Error(result);
                            }
                        }
                    } catch (error) {
                        const msg = `Attempt ${attempt} failed: ${error}`;
                        uploadLog.push(msg);
                        uploadLog.push(""); // Empty line for spacing
                        hasFailures = true; // Mark that we had failures
                        if (attempt === maxAttempts) {
                            // Send comprehensive failure notification with complete log
                            $api('slack/notify-block', {
                                title: `UPLOAD3 FAILED - ${config.public.ENV} - ${config.public.MERCHANT}`,
                                block: { data: `All upload attempts failed. ${error}\n\nComplete Log:\n${uploadLog.join('\n')}` }
                            });
                            return { status: false, msg: `All upload attempts failed. ${error}` };
                        }
                        // Wait before next attempt (exponential backoff)
                        await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, attempt - 1)));
                    }
                }
            }

            // Upload to S3 using SDK v2
            async function uploadToS3v2(credentials, fileBuffer, filename, filetype, isPublic) {
                return new Promise(async (resolve, reject) => {
                    try {
                        const uploadStartTime = Date.now();
                        let totalBytesUploaded = 0;
                        let completedParts = 0;

                        // Use direct AWS S3 method with MAXIMUM SPEED settings
                        const _AWS = window.AWS;
                        _AWS.config.httpOptions = {
                            timeout: 3600000, // 1 hour timeout - no speed cap
                            connectTimeout: 300000, // 5 minutes connect
                            maxRetries: 0 // No retries for speed
                        };

                        //Default Params
                        let params = {
                            apiVersion: '2006-03-01',
                            accessKeyId: credentials.AccessKeyId,
                            secretAccessKey: credentials.SecretAccessKey,
                            sessionToken: credentials.SessionToken,
                            region: credentials.region,
                            expiration: credentials.Expiration,
                            Body: fileBuffer, // Use buffer instead of file
                            Key: credentials.filepath,
                            Bucket: credentials.bucket,
                            ContentType: credentials.contentType,
                            // Speed optimizations
                            ServerSideEncryption: null,
                            StorageClass: 'STANDARD',
                            Metadata: {
                                'upload-speed': 'max'
                            }
                        };
                        const s3 = new _AWS.S3(params);

                        const createMultipartParams = {
                            Bucket: credentials.bucket,
                            Key: credentials.filepath,
                            ContentType: credentials.contentType
                        };
                        const multipartData = await new Promise((resolve, reject) => {
                            s3.createMultipartUpload(createMultipartParams, (err, data) => {
                                if (err) {
                                    reject(err);
                                } else {
                                    resolve(data);
                                }
                            });
                        });
                        const uploadId = multipartData.UploadId;
                        const partSize = 5 * 1024 * 1024; // 5MB parts (AWS minimum)
                        const numParts = Math.ceil(fileBuffer.length / partSize);
                        if (fileBuffer.length < partSize) {
                            const singleUploadParams = {
                                Bucket: credentials.bucket,
                                Key: credentials.filepath,
                                Body: fileBuffer.buffer, // Use buffer.buffer for ArrayBuffer
                                ContentType: credentials.contentType,
                            };

                            // Showing Upload Progress
                            const upload = s3.upload(singleUploadParams);
                            upload.on('httpUploadProgress', function (progress) {
                                const percent = Math.round((progress.loaded / progress.total) * 100);
                                const speed = progress.loaded / ((Date.now() - uploadStartTime) / 1000);
                            });

                            upload.send((err, data) => {
                                const uploadTime = (Date.now() - uploadStartTime) / 1000;
                                if (err) {
                                    return resolve({ status: false, msg: err })
                                } else {
                                    return resolve({ status: true, data: { key: credentials.filepath } });
                                }
                            });
                            return;
                        }

                        const uploadPromises = [];
                        for (let partNumber = 1; partNumber <= numParts; partNumber++) {
                            const start = (partNumber - 1) * partSize;
                            const end = Math.min(start + partSize, fileBuffer.length);
                            const chunk = fileBuffer.slice(start, end); // Use buffer.slice
                            const chunkSize = chunk.length;
                            const uploadPartPromise = new Promise((resolve, reject) => {
                                const partStartTime = Date.now();
                                const uploadPartParams = {
                                    Bucket: credentials.bucket,
                                    Key: credentials.filepath,
                                    PartNumber: partNumber,
                                    UploadId: uploadId,
                                    Body: chunk.buffer // Use chunk.buffer for ArrayBuffer
                                };
                                s3.uploadPart(uploadPartParams, (err, partData) => {
                                    const partTime = (Date.now() - partStartTime) / 1000;
                                    if (err) {
                                        reject(err);
                                    } else {
                                        completedParts++;
                                        totalBytesUploaded += chunkSize;
                                        const overallProgress = Math.round((totalBytesUploaded / fileBuffer.length) * 100);
                                        const overallTime = (Date.now() - uploadStartTime) / 1000;
                                        const overallSpeed = totalBytesUploaded / overallTime;
                                        resolve({
                                            ETag: partData.ETag,
                                            PartNumber: partNumber
                                        });
                                    }
                                });
                            });
                            uploadPromises.push(uploadPartPromise);
                        }
                        const uploadedParts = await Promise.all(uploadPromises);
                        const completeParams = {
                            Bucket: credentials.bucket,
                            Key: credentials.filepath,
                            UploadId: uploadId,
                            MultipartUpload: { Parts: uploadedParts }
                        };
                        const finalData = await new Promise((resolve, reject) => {
                            s3.completeMultipartUpload(completeParams, (err, data) => {
                                if (err) {
                                    resolve({ status: false, message: err.message });
                                } else {
                                    resolve({ status: true, data: { key: credentials.filepath } });
                                }
                            });
                        });
                        resolve(finalData);

                    } catch (error) {
                        reject(error);
                    }
                });
            }

            // Upload to S3 using SDK v3
            async function uploadToS3v3(credentials, fileBuffer, filename, filetype, isPublic) {
                return new Promise(async (resolve, reject) => {
                    try {
                        const fileSize = fileBuffer.length; // Use .length for Uint8Array

                        // Create S3 client with credentials
                        const s3Client = new S3Client({
                            region: credentials.region,
                            credentials: {
                                accessKeyId: credentials.AccessKeyId,
                                secretAccessKey: credentials.SecretAccessKey,
                                sessionToken: credentials.SessionToken
                            }
                        });

                        // Set default options
                        const options = {
                            chunkSize: 100 * 1024 * 1024, // 100MB default
                            maxConcurrency: 10,
                            acl: undefined,
                            storageClass: 'STANDARD'
                        };

                        const CHUNK_SIZE = options.chunkSize;
                        const MAX_CONCURRENCY = options.maxConcurrency;
                        const chunks = Math.ceil(fileSize / CHUNK_SIZE);

                        // Initialize multipart upload
                        const createMultipartParams = {
                            Bucket: credentials.bucket,
                            Key: credentials.filepath,
                            ContentType: credentials.contentType
                        };

                        if (options.acl) {
                            createMultipartParams.ACL = options.acl;
                        }

                        const createMultipartCommand = new CreateMultipartUploadCommand(createMultipartParams);
                        const multipartUpload = await s3Client.send(createMultipartCommand);
                        const uploadId = multipartUpload.UploadId;

                        try {
                            // Upload parts with controlled concurrency - MAXIMUM SPEED
                            const uploadedParts = [];

                            for (let i = 0; i < chunks; i += MAX_CONCURRENCY) {
                                const batch = [];

                                for (let j = 0; j < MAX_CONCURRENCY && i + j < chunks; j++) {
                                    const partNumber = i + j + 1;
                                    const start = (i + j) * CHUNK_SIZE;
                                    const end = Math.min(start + CHUNK_SIZE, fileSize);
                                    const chunk = fileBuffer.slice(start, end);

                                    const uploadPartParams = {
                                        Bucket: credentials.bucket,
                                        Key: credentials.filepath,
                                        PartNumber: partNumber,
                                        UploadId: uploadId,
                                        Body: chunk.buffer // Use chunk.buffer for ArrayBuffer
                                    };

                                    const uploadPartCommand = new UploadPartCommand(uploadPartParams);
                                    batch.push(s3Client.send(uploadPartCommand));
                                }

                                const batchResults = await Promise.all(batch);
                                uploadedParts.push(...batchResults);
                            }

                            // Complete multipart upload
                            const completeParams = {
                                Bucket: credentials.bucket,
                                Key: credentials.filepath,
                                UploadId: uploadId,
                                MultipartUpload: {
                                    Parts: uploadedParts.map((part, index) => ({
                                        ETag: part.ETag,
                                        PartNumber: index + 1
                                    }))
                                }
                            };
                            const completeCommand = new CompleteMultipartUploadCommand(completeParams);
                            let resp = await s3Client.send(completeCommand);
                            resp = { ...resp, status: true, data: { key: credentials.filepath } }
                            resolve(resp);
                        } catch (error) {
                            // Abort multipart upload on error
                            const abortParams = {
                                Bucket: credentials.bucket,
                                Key: credentials.filepath,
                                UploadId: uploadId
                            };
                            const abortCommand = new AbortMultipartUploadCommand(abortParams);
                            await s3Client.send(abortCommand);
                            throw error;
                        }
                    } catch (error) {
                        reject(error);
                    }
                });
            }

            // Upload to S3 by API Method
            async function uploadByApi(stsTokenApi, file) {
                const uploadImage = await fetch(`${stsTokenApi.data.url}`, {
                    method: stsTokenApi.data.body.method,
                    body: file,
                    headers: {
                        'Content-Type': file.type || file.mimeType
                    }
                });
                if (uploadImage.ok) {
                    return { status: true, data: { key: stsTokenApi.data.field.key } };
                } else {
                    return { status: false, msg: uploadImage };
                }
            }

            //Retry function for both STS token calls and upload operations
            async function retryOperation(operation, operationName, maxRetries = 3, baseDelay = 500, uploadLog = []) {
                let lastError;
                for (let retry = 1; retry <= maxRetries; retry++) {
                    try {
                        const result = await operation();
                        if (!result.status && [1001,1003].includes(result?.code)) {
                            return result; // Logged Out, return immediately
                        }

                        if (result && result.status) {
                            return result; // Success, return immediately
                        }
                        // If result exists but status is false, it's a failure
                        lastError = result;
                        const msg = `${operationName} retry ${retry}: ${JSON.stringify(result)}`;
                        uploadLog.push(msg);
                        if (retry < maxRetries) {
                            await new Promise(resolve => setTimeout(resolve, baseDelay * retry));
                        }
                    } catch (error) {
                        const msg = `${operationName} retry ${retry} error: ${error.message}`;
                        uploadLog.push(msg);
                        lastError = error;
                        if (retry < maxRetries) {
                            await new Promise(resolve => setTimeout(resolve, baseDelay * retry));
                        }
                    }
                }
                // If all retries failed, return the last error
                return lastError;
            }

        } catch (error) {
            $api('slack/notify-block', {
                title: `UPLOAD ISSUE 3 (Catch Error) - ${config.public.ENV} - ${config.public.MERCHANT}`,
                block: { data: error }
            });
        }

    } else if (uploadStyle == "2") {
        console.log("upload style 2");
        const { $api, $loadScript } = useNuxtApp()
        const dashboardStore = useDashboardStore()
        const userStore = useUserStore()

        // Retry helper function
        async function retry(fn, retries = 3, delay = 100) {
            let lastError;
            for (let i = 0; i < retries; i++) {
                try {
                    return await fn();
                } catch (err) {
                    lastError = err;
                    if (i < retries - 1) {
                        await new Promise(res => setTimeout(res, delay * Math.pow(2, i)));
                    }
                }
            }
            return lastError;
        }

        upload = async (file, isPublic, options = {}) => {
            try {
                // Compress file before upload
                const compressedFile = await compressFile(file, options.compression);

                // Retry get-sts-token up to 3 times
                const sts = await retry(async () => {
                    const result = await $api('general/get-sts-token', {
                        'filename': randomFileName(compressedFile),
                        'filetype': compressedFile.type || compressedFile.mimeType,
                        'is_public': isPublic
                    });
                    if (result && !result.status) {
                        throw result;
                    }
                    return result;
                }, 3, 500);

                if (sts && !sts.status) {
                    $api('slack/notify-block', {
                        title: `⬆️ UPLOAD2 FAILED - ${config.public.ENV} - ${config.public.MERCHANT} ⬆️`,
                        block: { FAILED: JSON.stringify(sts) }
                    });
                    return sts;
                }

                const credentials = sts.data;
                const fileBuffer = await compressedFile.arrayBuffer();

                // Create S3 client with credentials
                const s3Client = new S3Client({
                    region: credentials.region,
                    credentials: {
                        accessKeyId: credentials.AccessKeyId,
                        secretAccessKey: credentials.SecretAccessKey,
                        sessionToken: credentials.SessionToken
                    }
                });

                const fileSize = fileBuffer.byteLength;

                // Set default options
                const defaultOptions = {
                    chunkSize: 100 * 1024 * 1024, // 100MB default
                    maxConcurrency: 10,
                    //metadata: {},
                    acl: undefined,
                    //storageClass: 'STANDARD',
                    compression: {
                        quality: 0.8,
                        maxSizeMB: 5
                    }
                };

                const uploadOptions = { ...defaultOptions, ...options };
                // Retry multipartUpload up to 3 times
                return await retry(() => multipartUpload(s3Client, credentials, fileBuffer, fileSize, uploadOptions), 3, 1000);
            } catch (err) {
                $api('slack/notify-block', {
                    title: `⬆️ UPLOAD2 FAILED - ${config.public.ENV} - ${config.public.MERCHANT} ⬆️`,
                    block: { FAILED: `${err?.message}` }
                });
                return { status: false, data: {}, error: err, msg: err.message };
            }
        }

        // Multipart upload for files - MAXIMUM SPEED
        async function multipartUpload(s3Client, credentials, fileBuffer, fileSize, options) {
            const CHUNK_SIZE = options.chunkSize;
            const MAX_CONCURRENCY = options.maxConcurrency;
            const chunks = Math.ceil(fileSize / CHUNK_SIZE);

            // Initialize multipart upload
            const createMultipartParams = {
                Bucket: credentials.bucket,
                Key: credentials.filepath,
                ContentType: credentials.contentType
            };

            if (options.acl) {
                createMultipartParams.ACL = options.acl;
            }

            const createMultipartCommand = new CreateMultipartUploadCommand(createMultipartParams);
            const multipartUpload = await s3Client.send(createMultipartCommand);
            const uploadId = multipartUpload.UploadId;

            try {
                // Upload parts with controlled concurrency - MAXIMUM SPEED
                const uploadedParts = [];

                for (let i = 0; i < chunks; i += MAX_CONCURRENCY) {
                    const batch = [];

                    for (let j = 0; j < MAX_CONCURRENCY && i + j < chunks; j++) {
                        const partNumber = i + j + 1;
                        const start = (i + j) * CHUNK_SIZE;
                        const end = Math.min(start + CHUNK_SIZE, fileSize);
                        const chunk = fileBuffer.slice(start, end);

                        const uploadPartParams = {
                            Bucket: credentials.bucket,
                            Key: credentials.filepath,
                            PartNumber: partNumber,
                            UploadId: uploadId,
                            Body: chunk
                        };

                        const uploadPartCommand = new UploadPartCommand(uploadPartParams);
                        batch.push(s3Client.send(uploadPartCommand));
                    }

                    const batchResults = await Promise.all(batch);
                    uploadedParts.push(...batchResults);
                }

                // Complete multipart upload
                const completeParams = {
                    Bucket: credentials.bucket,
                    Key: credentials.filepath,
                    UploadId: uploadId,
                    MultipartUpload: {
                        Parts: uploadedParts.map((part, index) => ({
                            ETag: part.ETag,
                            PartNumber: index + 1
                        }))
                    }
                };

                const command = new CompleteMultipartUploadCommand(completeParams);
                const result = await s3Client.send(command);
                return result;
            } catch (error) {
                // Abort multipart upload on error
                await s3Client.send(new AbortMultipartUploadCommand({
                    Bucket: credentials.bucket,
                    Key: credentials.filepath,
                    UploadId: uploadId
                }))

                throw error;
            }
        }
    } else if (uploadStyle == "3") {
        console.log("upload style 3");
        const { $api, $loadScript } = useNuxtApp()
        const dashboardStore = useDashboardStore()
        const userStore = useUserStore()

        const maxRetry = 4;
        const priorityType = 0; // 0 - BySdk | 1 - ByApi

        const isEven = (num) => {
            return (num + priorityType) % 2 === 0;
        }

        const newSDK = ['8mbets'].includes(config.public.MERCHANT);

        // const compress = async (file) => {
        //     return new Promise(async (resolve) => {
        //         new Compressor(file, {
        //             quality: 0.3,
        //             maxWidth: 720,
        //             success(result) {
        //                 resolve({
        //                     status: true,
        //                     msg: "compress success",
        //                     file: result
        //                 })
        //             },
        //             error(err) {
        //                 resolve({
        //                     status: false,
        //                     msg: err.message
        //                 })
        //             },
        //         })
        //     })
        // }

        const uploadToS3ByApi = async (file, isPublic, retryCount, debugParams) => {
            try {
                console.log('uploadToS3ByApi - ', retryCount)
                let is_v3 = false;
                if (dashboardStore.ready && dashboardStore.is_v3) {
                    is_v3 = dashboardStore.is_v3;
                }

                // const filesplit_Name = file?.name?.split('.')
                // const extension = filesplit_Name[filesplit_Name.length - 1]
                // const name = filesplit_Name.reduce((old, curr, i) => { return i < filesplit_Name.length - 1 ? old + curr : old }, '').substring(0, 99)
                // const newFileName = filesplit_Name.length ? `${name}.${extension}` : file.name
                const newFileName = randomFileName(file);

                const paramsV3 = {
                    file_name: newFileName,
                    content_type: file.type || file.mimeType,
                    is_public: isPublic,
                }

                const paramsV1 = {
                    'filename': newFileName,
                    'filetype': file.type || file.mimeType,
                    'is_public': isPublic
                }

                const res = await $api('general/get-sts-token-new', is_v3 ? paramsV3 : paramsV1)

                if (!res.status) {
                    throw new Error(`Upload failed get token : ${res?.msg} : ${res?.code} | Path : general/get-sts-token-new | params : ${JSON.stringify(is_v3 ? paramsV3 : paramsV1)}`, { cause: res });
                }

                const act_url = is_v3 ? res.Credential : res.data.url

                let uploadAct = await fetch(`${act_url}`, {
                    method: res.data.body.method,
                    body: file,
                    headers: {
                        'Content-Type': file.type || file.mimeType
                    }
                });

                if (!uploadAct.ok) {
                    throw new Error(`Upload failed with status: ${uploadAct.status} - ${uploadAct.statusText}`, { cause: uploadAct });
                }

                if (is_v3) {
                    return { status: true, data: { key: res.key, url: `${res.data.body.action}/${res.key}` } }
                } else {
                    return { status: true, data: { key: res.data.field.key, url: `${res.data.body.action}/${res.data.field.key}` } }
                }
            } catch (err) {
                debugParams.push(err)
                if (retryCount < maxRetry && isEven(retryCount)) { // max retry 2 times
                    await wait(2000)
                    return uploadToS3ByApi(file, isPublic, retryCount + 1, debugParams)
                }
                if (retryCount < maxRetry && !isEven(retryCount)) {
                    await wait(2000)
                    return newSDK ? uploadToS3ByNewSdk(file, isPublic, retryCount + 1, debugParams) : uploadToS3BySdk(file, isPublic, retryCount + 1, debugParams)
                }

                return { status: false, data: {}, error: err, msg: err.message }
            }
        }

        const uploadToS3BySdk = async (file, isPublic, retryCount, debugParams) => {
            const newFileName = randomFileName(file);

            if (['8mbets'].includes(config.public.MERCHANT)) {
                try {
                    console.log('uploadToS3BySdk - ', retryCount)
                    const awsLoaded = await $loadScript(`${config.public.STATIC_ROOT}js/aws-sdk-2.1.12.min.js`, () => window.AWS)
                    if (!awsLoaded) {
                        throw new Error(`AWS SDK loaded fail`);
                    }

                    const res = await $api('general/get-sts-token', {
                        'filename': newFileName,
                        'filetype': file.type || file.mimeType,
                        'is_public': isPublic
                    });
                    if (!res.status) {
                        throw new Error(`Upload failed get token : ${res?.msg} : ${res?.code} | Path : general/get-sts-token | Params : ${JSON.stringify({
                            'filename': newFileName,
                            'filetype': file.type || file.mimeType,
                            'is_public': isPublic
                        })}`, { cause: res });
                    }
                    const _AWS = window.AWS

                    _AWS.config.update({
                        accessKeyId: res.data.AccessKeyId,
                        secretAccessKey: res.data.SecretAccessKey,
                        sessionToken: res.data.SessionToken,
                        region: res.data.region,
                        httpOptions: {
                            timeout: 1200000  // 20 minutes in milliseconds
                        }
                    })

                    let s3 = new _AWS.S3({ apiVersion: '2006-03-01' })

                    let params = {
                        Body: file,
                        Key: res.data.filepath,
                        Bucket: res.data.bucket,
                        ACL: 'private',
                        ContentType: res.data.contentType
                    }

                    let options = { partSize: 5 * 1024 * 1024, queueSize: 1 }

                    const sdkPromise = await new Promise((resolve, reject) => {
                        s3.upload(params, options).send((err, data) => {
                            if (err) {
                                reject(new Error(err));
                            } else {
                                resolve({ status: true, data: { key: data.Key } });
                            }
                        })
                    });

                    return sdkPromise;
                } catch (err) {
                    debugParams.push(err)
                    if (retryCount < maxRetry && isEven(retryCount)) { // max retry 2 times
                        await wait(2000)
                        return uploadToS3ByApi(file, isPublic, retryCount + 1, debugParams)
                    }
                    if (retryCount < maxRetry && !isEven(retryCount)) {
                        await wait(2000)
                        return uploadToS3BySdk(file, isPublic, retryCount + 1, debugParams)
                    }

                    return { status: false, data: {}, error: err }
                }
            } else {
                try {
                    console.log('uploadToS3BySdk - ', retryCount)
                    const awsLoaded = await $loadScript(`${config.public.STATIC_ROOT}js/aws-sdk-2.1.12.min.js`, () => window.AWS)
                    if (!awsLoaded) {
                        throw new Error(`AWS SDK loaded fail`);
                    }

                    const res = await $api('general/get-sts-token', {
                        'filename': newFileName,
                        'filetype': file.type || file.mimeType,
                        'is_public': isPublic
                    });
                    if (!res.status) {
                        throw new Error(`Upload failed get token : ${res?.msg} : ${res?.code} | Path : general/get-sts-token | Params : ${JSON.stringify({
                            'filename': newFileName,
                            'filetype': file.type || file.mimeType,
                            'is_public': isPublic
                        })}`, { cause: res });
                    }
                    const _AWS = window.AWS
                    _AWS.config.httpOptions.timeout = 1200000
                    let params = {
                        apiVersion: '2006-03-01',
                        accessKeyId: res.data.AccessKeyId,
                        secretAccessKey: `${res.data.SecretAccessKey}`,
                        sessionToken: res.data.SessionToken,
                        region: res.data.region,
                        Body: file,
                        Key: res.data.filepath,
                        Bucket: res.data.bucket,
                        ACL: 'private',
                        ContentType: res.data.contentType
                    }

                    let options = { partSize: 5 * 1024 * 1024, queueSize: 1 }
                    let s3 = new _AWS.S3(params)

                    const sdkPromise = await new Promise((resolve, reject) => {
                        s3.upload(params, options, (err, data) => {
                            if (err) {
                                reject(new Error(err));
                            } else {
                                resolve({ status: true, data: { key: data.Key } });
                            }
                        }).on('httpUploadProgress', (progress) => {
                            const percentage = Math.floor((progress.loaded / progress.total) * 100);
                        }).on('error', (err) => {
                            reject(new Error(`S3 Upload Internal Error: ${err.message || err}`));
                        });
                    });

                    return sdkPromise;
                } catch (err) {
                    debugParams.push(err)
                    if (retryCount < maxRetry && isEven(retryCount)) { // max retry 2 times
                        await wait(2000)
                        return uploadToS3ByApi(file, isPublic, retryCount + 1, debugParams)
                    }
                    if (retryCount < maxRetry && !isEven(retryCount)) {
                        await wait(2000)
                        return uploadToS3BySdk(file, isPublic, retryCount + 1, debugParams)
                    }

                    return { status: false, data: {}, error: err }
                }
            }
        }

        // Single upload for smaller files
        const singleUpload = async (s3, uploadData, fileBuffer) => {
            const singleParam = {
                Bucket: uploadData.bucket,
                Key: uploadData.filepath,
                Body: fileBuffer,
                ContentType: uploadData.contentType
            }
            const command = new PutObjectCommand(singleParam)
            const result = await s3.send(command)
            return result
        }

        // Multipart upload for larger files - MAXIMUM SPEED
        async function multipartUpload(s3, uploadData, fileBuffer, fileSize) {
            const CHUNK_SIZE = 5 * 1024 * 1024; // 100MB chunks for MAXIMUM SPEED
            const chunks = Math.ceil(fileSize / CHUNK_SIZE);

            // Initialize multipart upload
            const multipartParams = {
                Bucket: uploadData.bucket,
                Key: uploadData.filepath,
                ContentType: uploadData.contentType
            };

            const command = new CreateMultipartUploadCommand(multipartParams)
            const multipartUpload = await s3.send(command)

            const uploadId = multipartUpload.UploadId;

            try {
                // Upload parts in parallel - MAXIMUM SPEED
                const uploadPromises = [];

                for (let i = 0; i < chunks; i++) {
                    const start = i * CHUNK_SIZE;
                    const end = Math.min(start + CHUNK_SIZE, fileSize);
                    const chunk = fileBuffer.slice(start, end);

                    const partParams = {
                        Bucket: uploadData.bucket,
                        Key: uploadData.filepath,
                        PartNumber: i + 1,
                        UploadId: uploadId,
                        Body: chunk,
                        ContentLength: chunk.byteLength
                    };

                    uploadPromises.push(
                        s3.send(new UploadPartCommand(partParams))
                    );
                }

                const uploadedParts = await Promise.all(uploadPromises);

                // Complete multipart upload
                const completeParams = {
                    Bucket: uploadData.bucket,
                    Key: uploadData.filepath,
                    UploadId: uploadId,
                    MultipartUpload: {
                        Parts: uploadedParts.map((part, index) => ({
                            ETag: part.ETag,
                            PartNumber: index + 1
                        }))
                    }
                };

                const command = new CompleteMultipartUploadCommand(completeParams);
                const result = await s3.send(command);
                return result;
            } catch (error) {
                // Abort multipart upload on error
                await s3.send(new AbortMultipartUploadCommand({
                    Bucket: uploadData.bucket,
                    Key: uploadData.filepath,
                    UploadId: uploadId
                }))

                throw error;
            }
        }

        const uploadToS3ByNewSdk = async (file, isPublic, retryCount, debugParams) => {
            const newFileName = randomFileName(file);
            
            try {
                console.log('uploadToS3ByNewSdk - ', retryCount)

                const res = await $api('general/get-sts-token', {
                    'filename': newFileName,
                    'filetype': file.type || file.mimeType,
                    'is_public': isPublic
                });
                if (!res.status) {
                    throw new Error(`Upload failed get token : ${res?.msg} : ${res?.code} | Path : general/get-sts-token | Params : ${JSON.stringify({
                        'filename': newFileName,
                        'filetype': file.type || file.mimeType,
                        'is_public': isPublic
                    })}`, { cause: res });
                }

                const fileBuffer = await file.arrayBuffer();
                const fileSize = fileBuffer.byteLength;

                if (!(fileBuffer instanceof ArrayBuffer)) {
                    throw new Error(`fileBuffer not an instanceof ArrayBuffer`);
                } else if (fileSize == 0) {
                    throw new Error(`fileSize is 0`);
                }

                const s3 = new S3Client({
                    region: res.data.region,
                    credentials: {
                        accessKeyId: res.data.AccessKeyId,
                        secretAccessKey: res.data.SecretAccessKey,
                        sessionToken: res.data.SessionToken,
                        expiration: res.data.Expiration,
                        filepath: res.data.filepath,
                        contentType: res.data.contentType,
                        bucket: res.data.bucket
                    }
                })

                // Use multipart upload for files larger than 5MB for MAXIMUM SPEED
                if (fileSize > 5 * 1024 * 1024) {
                    let multipartUploadRes = await multipartUpload(s3, res.data, fileBuffer, fileSize);
                    multipartUploadRes = { ...multipartUploadRes, status: true, data: { key: res.data.filepath } }
                    return multipartUploadRes;
                } else {
                    let singleUploadRes = await singleUpload(s3, res.data, fileBuffer);
                    singleUploadRes = { ...singleUploadRes, status: true, data: { key: res.data.filepath } }
                    return singleUploadRes;
                }
            } catch (err) {
                console.log('uploadToS3ByNewSdk error - ', err)
                debugParams.push(err)
                if (retryCount < maxRetry && isEven(retryCount)) { // max retry 2 times
                    await wait(2000)
                    return uploadToS3ByApi(file, isPublic, retryCount + 1, debugParams)
                }
                if (retryCount < maxRetry && !isEven(retryCount)) {
                    await wait(2000)
                    return uploadToS3ByNewSdk(file, isPublic, retryCount + 1, debugParams)
                }

                return { status: false, data: {}, error: err }
            }
        }

        const wait = (miliseconds) => {
            return new Promise(resolve => {
                setTimeout(() => {
                    resolve(true)
                }, miliseconds)
            })
        }

        upload = async (file, isPublic, debugParams, options = {}) => {
            return new Promise(async (resolve) => {
                if (!file && !file instanceof File) return { status: false }

                // new upload compress
                const compressedFile = await compressFile(file, options.compression);
                file = compressedFile;

                // if (file.size > 2 * 1024 * 1024) { // compress if image bigger than 2mb
                //     //compress images only
                //     if (['image/png', 'image/jpg', 'image/jpeg'].indexOf(file.type) > -1) {
                //         const compressedFile = await compress(file)
                //         if (!compressedFile.status) {
                //             resolve(compressedFile)
                //             return { status: false }
                //         }
                //         file = compressedFile.file
                //     }
                // }

                let uploadErrorArr = []

                const uploadRes = newSDK ? (isEven(0) ? await uploadToS3ByNewSdk(file, isPublic, 0, uploadErrorArr) : await uploadToS3ByApi(file, isPublic, 0, uploadErrorArr)) : (isEven(0) ? await uploadToS3BySdk(file, isPublic, 0, uploadErrorArr) : await uploadToS3ByApi(file, isPublic, 0, uploadErrorArr))

                try {
                    if (uploadErrorArr.length > 0) {
                        const ckcountry = useCookie('ipcountry')

                        let errorObj = {
                            MERCHANT: config.public.MERCHANT,
                            FINAL_UPLOAD_STATUS: uploadRes.status,
                            UID: userStore.data.uid,
                            COUNTRY: ckcountry.value,
                            FILE: `SIZE: ${((file?.size || 0) / 1048576).toFixed(2)} MB | TYPE: ${file?.type} | MIMETYPE: ${file?.mimeType} | NAME: ${file?.name}`
                        }

                        const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;

                        if (connection) {
                            errorObj['CONNECTION'] = `Connection Type: ${connection?.effectiveType} | Downlink Speed (Mbps): ${connection?.downlink} | RTT (ms): ${connection?.rtt} | Save Data Mode: ${connection?.saveData}`
                        }

                        if (window.location.hostname) {
                            errorObj['DOMAIN'] = window.location.hostname
                        }

                        uploadErrorArr.forEach((e, i) => {
                            errorObj[`UPLOAD${i}`] = JSON.stringify({ message: e.message })
                        })

                        $api('slack/notify-block', {
                            title: `⬆️ UPLOAD ISSUE - ${config.public.ENV} ⬆️`,
                            block: errorObj
                        })
                    }
                } catch (e) { }

                resolve(uploadRes)
            })
        }
    }

    // File compression function
    async function compressFile(file, options = {}) {
        const {
            quality = 0.5,
            maxSizeMB = 1,
            maxWidth = 720
        } = options;

        const imageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
        if (!imageTypes.includes(file.type)) {
            return file; // Not an image we can handle
        }

        return new Promise((resolve) => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            const img = new Image();

            img.onload = () => {
                let width = img.width;
                let height = img.height;

                // Always resize if width > maxWidth
                if (width > maxWidth) {
                    const scaleFactor = maxWidth / width;
                    width = maxWidth;
                    height = Math.round(height * scaleFactor);
                }

                canvas.width = width;
                canvas.height = height;
                ctx.drawImage(img, 0, 0, width, height);

                // If file size is below limit, keep full quality
                const finalQuality = file.size <= maxSizeMB * 1024 * 1024 ? 1 : quality;

                canvas.toBlob((blob) => {
                    if (blob) {
                        const compressedFile = new File([blob], file.name, {
                            type: file.type,
                            lastModified: Date.now()
                        });
                        resolve(compressedFile);
                    } else {
                        resolve(file);
                    }
                }, file.type, finalQuality);
            };

            img.onerror = () => resolve(file);
            img.src = URL.createObjectURL(file);
        });
    }


    const randomFileName = (file) => {
        const userStore = useUserStore();
        const {$randomId} = useNuxtApp();

        let userid = userStore?.data?.member_id;
        const fileExt = file?.name?.split('.').pop();
        const fileName = userid + '_' + $randomId(16) + '.' + fileExt;
        return fileName;
    }

    return {
        provide: {
            upload,
            setUploadConfig: setUploadConfigFunction,
            UPLOAD_CONFIG: uploadConfig
        }
    };
});