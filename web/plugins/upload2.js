import { S3Client, PutObjectCommand, CreateMultipartUploadCommand, AbortMultipartUploadCommand, UploadPartCommand, CompleteMultipartUploadCommand } from '@aws-sdk/client-s3'
export default defineNuxtPlugin(nuxtApp => {
    const { $api, $loadScript } = useNuxtApp()
    const config = useRuntimeConfig()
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
        throw lastError;
    }

    // File compression function
    async function compressFile(file, options = {}) {
        const {
            quality = 0.75,
            maxSizeMB = 1
        } = options;

        // If file is smaller than maxSizeMB, return as is
        if (file.size <= maxSizeMB * 1024 * 1024) {
            return file;
        }

        // Check if it's an image file
        const imageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
        if (!imageTypes.includes(file.type)) {
            // For non-image files, we can't compress them
            return file;
        }

        return new Promise((resolve) => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            const img = new Image();

            img.onload = () => {
                // Keep original dimensions
                const { width, height } = img;

                canvas.width = width;
                canvas.height = height;

                // Draw and compress (keeping original resolution)
                ctx.drawImage(img, 0, 0, width, height);

                canvas.toBlob((blob) => {
                    if (blob) {
                        // Create new file with compressed data
                        const compressedFile = new File([blob], file.name, {
                            type: file.type,
                            lastModified: Date.now()
                        });
                        resolve(compressedFile);
                    } else {
                        resolve(file);
                    }
                }, file.type, quality);
            };

            img.onerror = () => {
                resolve(file);
            };

            img.src = URL.createObjectURL(file);
        });
    }

    async function upload2(file, isPublic, options = {}) {
        // Compress file before upload
        const compressedFile = await compressFile(file, options.compression);

        // Retry get-sts-token up to 3 times
        let sts;
        try {
            sts = await retry(async () => {
                const result = await $api('general/get-sts-token', {
                    'filename': compressedFile.name,
                    'filetype': compressedFile.type || compressedFile.mimeType,
                    'is_public': isPublic
                });
                if (result && !result.status) {
                    throw new Error(result.message || 'Failed to get STS token');
                }
                return result;
            }, 3, 500);
        } catch (e) {
            // Return proper error response when retry fails
            return { status: false, message: 'fail token generate' };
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
            const completeCommand = new CompleteMultipartUploadCommand(completeParams);
            let resp = await s3Client.send(completeCommand);
            resp = { ...resp, status: true, data: { key: credentials.filepath } }
            $api('slack/notify-block', {
                title: `⬆️ UPLOAD2 SUCCESS - ${config.public.ENV} ⬆️`,
                block: { SUCCESS: JSON.stringify(resp) }
            });
            return resp;
        } catch (error) {
            $api('slack/notify-block', {
                title: `⬆️ UPLOAD2 ISSUE - ${config.public.ENV} ⬆️`,
                block: { ERROR: JSON.stringify(error) }
            });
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
    }

    return {
        provide: {
            upload2,
        }
    };
});