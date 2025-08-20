export default defineEventHandler((event) => {
    const filteredPaths = [
        // '/.well-known/appspecific/com.chrome.devtools.json',
        // '/.well-known/assetlinks.json',
        // Add more paths here in the future
    ]

    const filteredStartPaths = [
        '/.well-known',
    ]

    const url = getRequestURL(event)

    if (filteredPaths.includes(url.pathname) || filteredStartPaths.some(path => url.pathname.startsWith(path))) {
        // Optional: log it silently or ignore completely
        event.node.res.statusCode = 204 // No Content
        return ''
    }
})