import { allowCrossSiteCookie } from '../helper/utils'

export default defineEventHandler((event) => {
    const query = getQuery(event)
    if(query?.cred){
        setCookie(event, 'googleAuthToken', query.cred, {
            httpOnly: true,
            path: '/',
            ...(allowCrossSiteCookie(event) && {
                sameSite: 'none',
                secure: true
            })
        })
        return { message: 'Cookie set successfully',status:200 };
    }
    return { message: 'cred not found',status:401 };
})