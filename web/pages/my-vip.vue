<template>
    <div>
        <div v-if="!isMobile">
        <template v-if="[1].includes(config.public?.TMPL_TYPE)">
            <MyVipNex />
        </template>
        <template v-else>
            <div class="text-lg font-bold uppercase">{{ $t('vip') }}</div>

            <div class="grid xl:grid-cols-5 gap-6 mt-5 items-start">
                <!-- Content -->
                <MyVipContentStaging v-if="Champ191Prod"></MyVipContentStaging>
                <MyVipContent v-else></MyVipContent>

                <!-- History -->
                <MyVipHistory></MyVipHistory>
            </div>
        </template>
        </div>

        <div v-else>
            <template v-if="![1].includes(config.public?.TMPL_TYPE)">
                <div v-if="page == 'main'">
                    <MobileQuickNav :title="$t('vip')" @back="backHandler">
                        <button @click="page = 'history'" class="btn !p-0 text-sm quick-nav-my-vip">{{ $t('vip_records') }}</button>
                    </MobileQuickNav>
                    <MyVipContentStaging v-if="Champ191Prod"></MyVipContentStaging>
                    <MyVipContent v-else></MyVipContent>
                </div>
                <div v-else>
                    <MyVipHistory @pageHandler="pageHandler"></MyVipHistory>
                </div>
            </template>
            <template v-else>
                <MyVipMobile />
            </template>
        </div>
    </div>
</template>

<script setup>
const { isMobile } = useDevice()
const config = useRuntimeConfig()

definePageMeta({
    layout: 'account',
    middleware: ['auth']
})

const types = ['point', 'level', 'reward']
provide('types', types)

const router = useRouter()
const localePath = useLocalePath()
const page = ref('main')
const pageHandler = (pg) => {
    page.value = pg
}

const backHandler = () => {
    if (!window.history.state.back) {
        if(Champ191Prod.value) {
            router.replace(localePath('/reward-center'))
        } else {
            router.replace(localePath('/account'))
        }
    }
    else {
        router.back()
    }
}

const Champ191Prod = computed(() => {
    if([1].includes(config.public?.TMPL_TYPE) || ['champ191','aw8','dis88','finbet8','gcwin99','goldbet888','jolibet','jw8','wic11','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','jaya11','sanuk99'].includes(config.public.MERCHANT)) {
        return true 
    }
    return false
})

</script>

<style scoped>
    :deep(.o-input) {
        border: none;
        padding: 0;
    }
</style>