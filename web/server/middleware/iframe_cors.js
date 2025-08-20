export default defineEventHandler((event) => {
    // Set Access-Control-Allow-Headers for preflight requests
    // This example explicitly allows 'Content-Type', 'Authorization', and 'Accept'
    // Adjust the list of headers based on your application's needs.

    const config = useRuntimeConfig();
    if (config.public.MERCHANT == 'aw8') {
        setHeaders(event, {
            'Access-Control-Allow-Headers': 'Content-Type, Authorization, Accept',
            // You might also need to set other CORS headers like:
            // 'Access-Control-Allow-Origin': '*', // Or a specific origin
            // 'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
            // 'Access-Control-Allow-Credentials': 'true', // If credentials (cookies, auth headers) are used
        });
    }
});