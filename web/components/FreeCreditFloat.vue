<template> 
    <div v-if="dashboardStore.ready && dashboardStore.data.promotion_content?.display == 1 && mainStore.showFreeCredit" class="fixed left-5 bottom-[8rem] z-10">
    <a href="javascript:void(0);" @click="hideFreeCredit" class="fc-close"><img src="/img/icons/close.png" alt="close"></a>
    <NuxtLink class="fc-image" :to="localePath(`/promotions/${dashboardStore.data.promotion_content.id}`)">
        <img src="https://common-public.s3.amazonaws.com/freeCredit/free_credit.png" alt="free-credit">
    </NuxtLink>
    </div>
</template>

<script setup>
const localePath = useLocalePath()
const config = useRuntimeConfig()
const dashboardStore = useDashboardStore()
const mainStore = useMainStore()
const { startTimer } = useRefreshTimer({seconds: 21600, storageKey: 'showFreeCredit'})

const hideFreeCredit = () => {
    startTimer()
    mainStore.showFreeCredit = false
}

onMounted(() => {
    var FCFlag = window.localStorage.getItem('_cd_showFreeCredit');
    if (FCFlag == null) {
        mainStore.showFreeCredit = true;
    }else{
        mainStore.showFreeCredit = false
    }
});



</script>


<style scoped>
.fc-image{
    display: block;
    width: 150px;
    height: 150px;
}

.fc-close{
    width: 30px;
    float: right;
}

@media (max-width: 768px) {
    .fc-image{
        width: 100px;
        height: 100px;
    }
}
</style>