import { decode } from "../server/helper/utils"

export default defineNuxtPlugin(async (nuxtApp) => {
    const userStore = useUserStore()
    const storedUserCookie = useCookie('user')
    let user = null
    if (storedUserCookie.value) {
        try {
            user = JSON.parse(decode(storedUserCookie.value))
        }
        catch(err) {
        }
        finally {
            if (user && user.uid && user.token) {
                userStore.setUser(user)
            }
        }
    }
})