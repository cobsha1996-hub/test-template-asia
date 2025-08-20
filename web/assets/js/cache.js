const cache = {
    db: null,
    tableName: null,
    ready: false,
    init() {
        return new Promise((resolve, reject) => {
            if (window.indexedDB) {
                this.tableName = 'ipsCacheTable'
                 // open database for storing api response
                var openReq = indexedDB.open('ipsCacheDB', 1);
                openReq.onupgradeneeded = () => {
                    this.db = openReq.result;
                    if (!this.db.objectStoreNames.contains(this.tableName)) { // table not exist
                        this.db.createObjectStore(this.tableName); // create it
                    }
                };

                openReq.onerror = () => {
                    console.error("Error", openReq.error);
                    resolve(false)
                };

                openReq.onsuccess = () => {
                    this.db = openReq.result;
                    this.ready = true
                    resolve(true)
                };
            }
            else {
                resolve(false)
            }
        })
    },
    getData(cacheKey) {
        return new Promise((resolve, reject) => {
            if (!this.db || !this.tableName) { // db not initialized
                resolve({
                    status: false
                })
            }
            try {
                const transaction = this.db.transaction(this.tableName, "readwrite");
                const table = transaction.objectStore(this.tableName);

                // get response from db
                const getReq = table.get(cacheKey);

                getReq.onsuccess = () => {
                    if (getReq.result) { // found data
                        if (getReq.result.expiry > Date.now()) { // not yet expired
                            resolve({
                                status: true,
                                data: getReq.result.data
                            });
                            return
                        }
                        else { // expired
                            table.delete(cacheKey)
                        }
                    }

                    resolve({
                        status: false
                    })
            
                }

                getReq.onerror = () => {
                    resolve({
                        status: false
                    })
                }
            }
            catch(err) {
                resolve({
                    status: false
                })
            }
        })
    },
    setData(data, cacheKey, expiry = 600000) { // cache for 10 minutes
        return new Promise((resolve, reject) => {
            if (!this.db || !this.tableName) { // db not initialized
                resolve({
                    status: false
                })
            }
            try {
                const transaction = this.db.transaction(this.tableName, "readwrite");
                const table = transaction.objectStore(this.tableName);
    
                const addReq = table.add({
                    data: data,
                    expiry: Date.now() + expiry
                }, cacheKey);
    
                addReq.onsuccess = () => {
                    resolve({
                        status: true
                    });
                }
    
                addReq.onerror = (err) => {
                    resolve({
                        status: false
                    });
                };
            }
            catch(err) {
                resolve({
                    status: false
                })
            }
        })
    },
    deleteData(cacheKey) {
        return new Promise((resolve, reject) => {
            if (!this.db || !this.tableName) { // db not initialized
                resolve({
                    status: false
                })
            }
            try {
                const transaction = this.db.transaction(this.tableName, "readwrite");
                const table = transaction.objectStore(this.tableName);
    
                const deleteReq = table.delete(cacheKey);

                deleteReq.onsuccess = () => {
                    resolve({
                        status: true
                    });
                }
    
                deleteReq.onerror = (err) => {
                    resolve({
                        status: false
                    });
                };
            }
            catch(err) {
                resolve({
                    status: false
                })
            }
        })
    }
}

/**
 * Fetch a JSON from given URL and cache it. If the same URL has been fetched within the last 5 minutes, load from cache.
 * @param {string} jsonURL - The URL of the JSON
 * @param {string} cacheKey  - The cache key to store
 * @param {number} expiry - The cache duration in miliseconds
 * @returns {Promise} - Object
 */
const getJSON = async (jsonURL, cacheKey, cacheDuration) => {
    // indexdb havent ready, init
    let canUseDB = cache.ready
    if (!cache.ready) {
        canUseDB = await cache.init()
    }
    
    if (canUseDB) { // database is ready, try read from it
        const s = await cache.getData(cacheKey)
        if (s.status) { // successfuly get cached data from indexedDB, return chached data
            return s
        }
    }

    // cannot use DB or DB doesn't have data, fetch from url
    try {
        const fetchApi = await fetch(jsonURL)
        if (!fetchApi.ok) {
            if ([403, 404].includes(fetchApi.status)) cache.setData([], cacheKey, cacheDuration)
            return {
                status: false,
                data: {}
            }
        }
        const response = await fetchApi.json()

        if (canUseDB) {
            cache.setData(response, cacheKey, cacheDuration)
        }

        return {
            status: true,
            data: response
        }
    }
    catch(err) {
        return {
            status: false,
            data: {}
        }
    }
}

/**
 * Get data from given URL as raw text and cache it. If the same URL has been fetched within the last 5 minutes, load from cache.
 * @param {string} htmlURL - The URL of the data
 * @param {string} cacheKey  - The cache key to store
 * @param {number} expiry - The cache duration in miliseconds
 * @returns {Promise} - Object
 */
const getText = async (htmlURL, cacheKey, cacheDuration) => {
    // indexdb havent ready, init
    let canUseDB = cache.ready
    if (!cache.ready) {
        canUseDB = await cache.init()
    }

    if (canUseDB) { // database is ready, try read from it
        const s = await cache.getData(cacheKey)
        if (!s) {
            return false;
        }
        if (s.status) { // successfuly get cached data from indexedDB, return chached data
            return s
        }
    }
    
    // cannot use DB or DB doesn't have data, fetch from url
    try {
        const fetchApi = await fetch(htmlURL)
        if (!fetchApi.ok) {
            return {
                status: false,
                data: {}
            }
        }
        const response = await fetchApi.text()
        
        if (fetchApi.status == 404) {
            return {
                status: false,
                data: {}
            }
        }
        if (canUseDB) {
            cache.setData(response, cacheKey, cacheDuration)
        }
        return {
            status: true,
            data: response
        }
    }
    catch(err) {
        return {
            status: false,
            data: {}
        }
    }
}

export {
    cache,
    getJSON,
    getText
}