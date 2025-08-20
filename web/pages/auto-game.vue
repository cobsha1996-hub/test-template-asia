<template>
    <div class="w-full flex flex-col justify-center px-4 pt-3 bg-white">
        <!-- login -->
        <div>
            <AutomationLogin :loginBtn="loginClicked"/>
        </div>
        
        <!-- Providers & Categories -->
        <AutomationProviders @obj="handleObj" v-if="providerStore.ready" />
        <!-- Games -->
        <div v-if="providerStore.ready"> 
            <AutomationGames :type="type" :provider="provider" @triggerLogin="loginClicked = true"/>
        </div>
    </div>
</template>

<script setup>
const { $getCurrency, $api, $toast } = useNuxtApp()
const currency = $getCurrency()
const countryStore = useCountryStore()
const loginClicked = ref(false)

definePageMeta({
    layout: 'provider-auto',
    middleware: 'automation'
})

useServerSeoMeta({
    robots: 'noindex, nofollow',
    googlebot: 'noindex, nofollow'
})

const providerStore = useProviderStore();

const type = ref('sport');
const provider = ref('');

const handleObj = (obj) => {
    type.value = obj.category;
    provider.value = obj.provider;
}

const processedCurrency = computed(() => {
    if (countryStore.ready) {
        let tmp = countryStore.data.map(i => ({
            value: i.code,
            text: i.currency,
            country: i.abr
        }))
        
        return tmp
    }
    return []
})
provide('processedCurrency', processedCurrency)

const selectedCurrency = ref()
provide('selectedCurrency', selectedCurrency)
const updateCurrency = (newValue) => {
    selectedCurrency.value = processedCurrency.value.filter(i => i.value == newValue)?.[0] || null
}
watch(() => processedCurrency.value, (list) => {
    if (list.length) {
        selectedCurrency.value = list.filter(i => i.text == currency)[0]
    }
}, {
    immediate: true
});
provide('updateCurrency', updateCurrency)
</script>