<template>
    <div ref="laiveContainer" class="laive" data-merchant-id="a08b77efa79ff28e01c31383d586eb68" data-env="development"
    :data-member-id="userStore.data?.uid" :data-member-name="userStore.data?.username" data-direct-chat="1"></div>
</template>

<script setup>
const config = useRuntimeConfig()
const laiveContainer = ref(null);
const userStore = useUserStore();
const laiveCookie = useCookie('laive_token'); 

onMounted(() => {
    appendLaiveChat();
});

function appendLaiveChat(){
    // Create and append a script element
    const script = document.createElement('script');
    script.textContent = `(function (w, d, s, a) {
                    var f, j, v;
                    !w[a] && (f = d.getElementsByTagName(s)[0],
                            j = d.createElement(s),
                            j.async = true,
                            j.src = "https://web-laivechat.ibstest.site/asset_web/js/laive.js?v=11",
                            f.parentNode.insertBefore(j, f),
                            w[a] = true,
                            w[a + s] = j.src)
                })(window, document, "script", "laive")`;
    laiveContainer.value.appendChild(script);
}


watch(() => userStore.loggedIn, (loggedIn) => {
    if (config.public.ENV == 'production') {
        laiveCookie.value = null
        reloadNuxtApp()
    }
})
</script>