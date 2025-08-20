import { getJSON } from '~/assets/js/cache'
export default defineNuxtRouteMiddleware(async (to, from) => {
    const config = useRuntimeConfig()
    const { $getData } = useNuxtApp();
    const { $i18n } = useNuxtApp()
    try {
        let menuList = {};
        const menuUrl = config.public.MENU_LIST_URL;
        if (process.server) {
            const res = await $getData(menuUrl, 'menu')
            menuList = !res ? {} : res
        } else {
            const res2 = await getJSON(menuUrl, 'menu')
            menuList = !res2.status ? {} : res2.data
        }
        const categories = menuList?.game_category?.[$i18n.locale.value] || menuList?.data?.game_category?.[$i18n.locale.value]
        if (!categories) return
        var currentCategory = "";
        var splitPath = to.path.split("/");
        if (splitPath && splitPath[2]) {
            currentCategory = splitPath[2];
        }
        var findCategory = Object.values(categories).find(item => item.type == currentCategory);
        if (!findCategory) {
            return navigateTo(`/${$i18n.locale.value}`)
        }
        if (splitPath && splitPath[2] && splitPath[3]) {
            let providerList = {};
            var getSelectedCurrency = $i18n.locales.value.find(obj => obj.code == $i18n.locale.value);
            const providerUrl = `${config.public.PUBLIC_FE_BUCKET}backend/${config.public.ENV}/game/${getSelectedCurrency.currency}/getProvider.json.gz`;
            if (process.server) {
                const res = await $getData(providerUrl, 'provider_middleware')
                providerList = !res ? {} : res
            } else {
                const res2 = await getJSON(providerUrl, 'provider_middleware')
                providerList = !res2.status ? {} : res2.data
            }
            if (providerList && providerList[currentCategory]) {
                var checkProvider = providerList[currentCategory].find(obj => obj.providerName.toUpperCase() == to.params.provider.toUpperCase());
                if (!checkProvider) {
                    return navigateTo(`/${$i18n.locale.value}/${currentCategory}`)
                }
            }
        }
    }
    catch (err) {
        console.log(err)
    }
})