<template>
    <MerchantReferral />
</template>

<script setup>
const router = useRouter()
const localePath = useLocalePath()

definePageMeta({
    layout: 'referral',
    middleware: ['referral']
})

const userStore = useUserStore()
watch(() => userStore.loggedIn, (loggedIn) => {
    if (loggedIn) {
        router.replace(localePath('/referral-user'))
    }
})
</script>