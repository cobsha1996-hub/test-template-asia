<template> 
    <div v-if="dashboardStore.ready && dashboardStore.data.promotion_content?.display == 1 && mainStore.showFreeCreditModal">
        <Modal :show="mainStore.showFreeCreditModal" :max-width="500" @close="hideFreeCredit" clickClose containerClass="!bg-transparent !p-0" wrapperClass="!items-center">
            <div class="relative flex items-center justify-center flex-wrap freeCreditModal">
                <img class="w-full" src="https://common-public.s3.amazonaws.com/freeCredit/free_credit_big.png" alt="free-credit">
                <div class="free_credit_text">{{$t("free_credit_desc")}}</div>
                <NuxtLink class="free_credit_claim_now_btn" :to="localePath(`/promotions/${dashboardStore.data.promotion_content.id}`)" @click="hideFreeCredit">{{$t("claim_now")}}</NuxtLink>
                <button type="button" @click="hideFreeCredit" class="free_credit_modal_close_btn">
                    <img :src="$pub(`/img/icons/close.png`)" alt="close">
                </button>
            </div>
        </Modal>
    </div>
</template>


<script setup>
const freeCreditModal = ref(false);
const localePath = useLocalePath()
const config = useRuntimeConfig()
const dashboardStore = useDashboardStore()
const mainStore = useMainStore()
const { startTimer } = useRefreshTimer({seconds: 21600, storageKey: 'showFreeCreditModal'})

const hideFreeCredit = () => {
    startTimer()
    mainStore.showFreeCreditModal = false
}

onMounted(() => {
    var FCFlag = window.localStorage.getItem('_cd_showFreeCreditModal');
    if (FCFlag == null) {
        mainStore.showFreeCreditModal = true;
    }else{
        mainStore.showFreeCreditModal = false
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

.free_credit_text {
	width: 70%;
	font-weight: 700;
	font-size: 14px;
	color: #fff;
	background: rgb(0, 0, 0, .6);
	border-radius: 50px;
	padding: 10px;
	position: absolute;
	bottom: 120px;
	left: 50%;
	transform: translateX(-50%);
	text-align: center;
}

.free_credit_claim_now_btn {
	width: 70%;
	font-weight: 700;
	font-size: 22px;
	color: var(--free-credit-text);
	background: var(--free-credit-bg);
	padding: 5px 10px;
	position: absolute;
	bottom: 60px;
	left: 50%;
	transform: translateX(-50%);
	text-align: center;
	border-radius: 5px;
}

@media (max-width: 768px) {
    .fc-image{
        width: 100px;
        height: 100px;
    }
}
</style>