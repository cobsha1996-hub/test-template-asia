<template>
    <div>
        <div v-if="!isMobile && initBefore && !loading" class="mb-[100px] md:mb-0 overflow-x-auto light-scrollbar-h">
            <div class="downline-table desktop w-[800px] md:w-full">
                <div class="table-head rounded-tl-md rounded-tr-md flex w-full">
                    <div class="w-[25%] grid place-content-center border-r text-center p-[5px] font-semibold text-xs xl:text-sm">{{ $t('username') }}</div>
                    <div class="w-[17.5%]">
                        <div class="grid grid-flow-col grid-cols-2 h-full">
                            <div class="grid place-content-center border-r text-center p-[5px] font-semibold text-xs xl:text-sm">{{ $t('type') }}</div>
                            <div class="grid place-content-center border-r text-center p-[5px] font-semibold text-xs xl:text-sm">{{ $t('shares') }}</div>
                        </div>
                    </div>
                    <div :class="agent_share > 0 ? 'w-[22.5%]' : 'w-[27.5%]'">
                        <div class="grid grid-flow-col grid-cols-2 h-full">
                            <div class="grid place-content-center border-r text-center p-[5px] font-semibold text-xs xl:text-sm">{{ $t('joined_date') }}</div>
                            <div class="grid place-content-center border-r text-center p-[5px] font-semibold text-xs xl:text-sm">{{ $t('total_downlines') }}</div>
                        </div>
                    </div>
                    <!-- <div class="w-[24%] border-r text-center">
                        <div class="p-[5px] font-semibold text-xs xl:text-sm">{{ $t('total_turnover') }}</div>
                        <div class="grid grid-flow-col grid-cols-2">
                            <div class="border-t text-center p-[5px] font-semibold text-xs xl:text-sm">{{ $t('this_month') }}</div>
                            <div class="border-l border-t text-center p-[5px] font-semibold text-xs xl:text-sm">{{ $t('last_month') }}</div>
                        </div>
                    </div> -->
                    <div :class="agent_share > 0 ? 'w-[25%]' : 'w-[30%]'" class="text-center">
                        <div class="p-[5px] font-semibold text-xs xl:text-sm">{{ $t('total_w_l') }}</div>
                        <div class="grid grid-flow-col grid-cols-2">
                            <div class="border-t text-center p-[5px] font-semibold text-xs xl:text-sm">{{ $t('this_month') }}</div>
                            <div class="border-l border-t text-center p-[5px] font-semibold text-xs xl:text-sm">{{ $t('last_month') }}</div>
                        </div>    
                    </div>
                    <div v-if="agent_share > 0" class="w-[10%] grid place-content-center border-l text-center p-[5px] font-semibold text-xs xl:text-sm">{{ $t('action') }}</div>
                </div>
                <div class="table-body">
                    <DownlineTable v-if="data.length > 0" v-for="item in data" :key="item.id" :item="item" @downlineID="editDownlines" :level="1" :toggle-show="toggleShow" :is-visible="isVisible" />
                    <div v-else class="text-center py-5">{{ $t('no_record') }}</div>
                </div>
            </div>
        </div>
        <div v-if="isMobile && initBefore && !loading" class="mb-[100px] md:mb-0">
            <div v-if="data.length > 0" class="downline-table mobile">
                <div class="table-head rounded-tl-md rounded-tr-md flex px-3 py-2 w-full">
                    <div class="w-[60%] text-sm">{{ $t('username') }}</div>
                    <div class="w-[25%] text-center text-sm">{{ $t('type') }}</div>
                    <div class="w-[15%] text-center text-sm">{{ $t('w_l') }}</div>
                </div>
                <div class="table-body">
                    <DownlineTableMobile v-for="item in data" :key="item.id" :item="item" :level="1" :toggle-show="toggleShow" :is-visible="isVisible" @modalId="handleModalId" />
                </div>
            </div>
            <div v-else class="bg-[--table-odd-bg] text-center py-4 text-xs">{{ $t('no_record') }}</div>
        </div>
        <div v-if="loading">
            <div v-for="i in 4">
                <div class="skeleton w-full h-8 my-2"></div>
            </div>
        </div>
        <FullScreenOverlay :show="modalDetails" @close="modalDetails = false" :maxWidth="500" classes="p-3 sm:p-5">
            <div class="downline-modal-mobile bg-modal p-5 rounded-[10px] w-full relative">
                <div class="flex justify-between items-start border-b pb-3 mb-5">
                    <div>
                        <div class="flex flex-wrap items-center gap-3">
                            <h2 class="text-lg font-medium text pb-1 capitalize">{{ modalData.username }}</h2>
                            <button v-if="agent_share > 0 && modalData.action" @click="editDownlines(modalData.uid, modalData.action)" type="button" class="text-[12px] xl:text-[14px] border-b" :class="modalData.action == 'upgrade' ? 'border-b-[--status-red] text-[--status-red]' : modalData.action == 'edit' ? 'border-b-[--status-blue] text-[--status-blue]' : 'border-b-0'">{{ $t(modalData.action) }}</button>
                        </div>
                        <p class="text-sm pb-1.5 line-clamp-1">{{ $t('type') }}: {{ modalData.type ? $t(modalData.type) : '-' }}</p>
                        <p class="text-sm pb-1.5 line-clamp-1">{{ $t('share') }}: {{ modalData.share }}</p>
                        <p class="text-sm line-clamp-1">{{ $t('joined_date') }}: {{ modalData.date_join }}</p>
                    </div>
                    <button @click="modalDetails = false">
                        <svg class="w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22.616 22.616"><path d="m0 18.503 4.116 4.113 7.192-7.195 7.195 7.195 4.113-4.113-7.195-7.195 7.195-7.192L18.503.003l-7.195 7.195L4.116 0 0 4.116l7.195 7.195Z" fill="#767574"></path></svg>
                    </button>
                </div>
                <div class="font-medium text-md text pb-3">{{$t("personal_w_l_info")}}</div>
                <table class="downline-table-mobile w-full mb-4">
                    <thead>
                        <tr>
                            <!-- <th colspan="2" class="table-head border text-xs sm:text-sm text-center !px-[2px] !py-[6px] sm:!p-[8px]">{{ $t('total_turnover') }}</th> -->
                            <th colspan="2" class="table-head border text-xs sm:text-sm text-center !px-[2px] !py-[6px] sm:!p-[8px]">{{ $t('total_w_l') }}</th>
                        </tr>
                        <tr>
                            <!-- <th class="table-head border text-xs sm:text-sm text-center !rounded-none !px-[2px] !py-[6px] sm:!p-[8px]">{{ $t('this_month') }}</th>
                            <th class="table-head border text-xs sm:text-sm text-center !px-[2px] !py-[6px] sm:!p-[8px]">{{ $t('last_month') }}</th> -->
                            <th class="table-head border text-xs sm:text-sm text-center !px-[2px] !py-[6px] sm:!p-[8px]">{{ $t('this_month') }}</th>
                            <th class="table-head border text-xs sm:text-sm text-center !rounded-none !px-[2px] !py-[6px] sm:!p-[8px]">{{ $t('last_month') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <!-- <td class="table-body text-center p-2 text-sm font-bold">{{ modalData.sum_this_month_turnover }}</td>
                            <td class="table-body text-center p-2 text-sm font-bold">{{ $fn(modalData.sum_last_month_turnover,2) }}</td> -->
                            <td class="table-body text-center p-2 text-sm font-bold">{{ modalData.sum_this_month_winloss }}</td>
                            <td class="table-body text-center p-2 text-sm font-bold">{{ $fn(modalData.sum_last_month_winloss,2) }}</td>
                        </tr>
                    </tbody>
                </table>
                <div class="font-medium text-md text pb-3">{{$t("group_w_l_info")}}</div>
                <div v-if="modalData" class="bg-[--content-light] px-4 py-2">
                    <div class="flex items-center justify-between my-2">
                        <div class="font-bold text-sm">{{ $t("total_downlines") }}:</div>
                        <div class="font-bold text-sm">{{ modalData.downline_count }}</div>
                    </div>
                    <!-- <div class="flex items-center justify-between my-2">
                        <div class="font-bold text-sm">{{ $t("total_last_month_turnover") }}:</div>
                        <div class="font-bold text-sm">{{ $fn(modalData.this_month_turnover, 2) }}</div>
                    </div> -->
                    <div class="flex items-center justify-between my-2">
                        <div class="font-bold text-sm">{{ $t("total_last_month_w_l") }}:</div>
                        <div class="font-bold text-sm" :class="modalData.this_month_winloss > 0 ? 'text-[--status-green]' : 'text-[--status-red]'">{{ $fn(modalData.this_month_winloss, 2) }}</div>
                    </div>
                    <!-- <div class="flex items-center justify-between my-2">
                        <div class="font-bold text-sm">{{ $t("total_this_month_turnover") }}:</div>
                        <div class="font-bold text-sm">{{ $fn(modalData.last_month_turnover, 2) }}</div>
                    </div> -->
                    <div class="flex items-center justify-between my-2">
                        <div class="font-bold text-sm">{{ $t("total_this_month_w_l") }}:</div>
                        <div class="font-bold text-sm">{{ $fn(modalData.last_month_winloss, 2) }}</div>
                    </div>
                </div>
            </div>
        </FullScreenOverlay>
        <FullScreenOverlay :show="modalDownlines" @close="modalDownlines = false" :maxWidth="500" classes="p-3 sm:p-5">
            <div class="downlines-modal-agent bg-modal p-5 rounded-[10px] w-full relative">
                <button @click="modalDownlines = false" class="absolute right-5 top-5">
                    <svg class="w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22.616 22.616"><path d="m0 18.503 4.116 4.113 7.192-7.195 7.195 7.195 4.113-4.113-7.195-7.195 7.195-7.192L18.503.003l-7.195 7.195L4.116 0 0 4.116l7.195 7.195Z" fill="#767574"></path></svg>
                </button>
                <h2 class="text-center text-lg font-bold text-black pb-5 capitalize">{{ $t(modalName == 'edit' ? 'downlines_edit': 'downlines_upgrade') }}</h2>
                <DForm @submit="submitHandler">
                    <div class="pb-2">
                        <div class="text-sm pb-1">{{ $t('agent_username') }}</div>
                        <input v-model="form.agent_username" type="text" class="o-input" :disabled="true">
                    </div>
                    <div class="pb-2">
                        <div class="text-sm pb-1">{{ $t('my_share') }}</div>
                        <input v-model="form.agent_share" type="text" class="o-input" :disabled="true">
                    </div>
                    <div class="pb-2">
                        <div class="text-sm pb-1">{{ $t('player_username') }}</div>
                        <input v-model="form.downline_username" type="text" class="o-input" :disabled="true">
                    </div>
                    <div class="pb-4">
                        <div class="text-sm pb-1">{{ $t('downline_share') }}</div>
                        <input v-model="form.downline_share" type="text" class="o-input" @keydown="$filterNumberInput">
                        <DError v-model="form.downline_share" required />
                    </div>
                    <p class="text-sm text-[--status-red] capitalize" v-html="$t('min_share_agent', { share_gap: form.share_gap })"></p>
                    <div class="grid grid-flow-row grid-cols-2 gap-2 pt-8">
                        <button @click="modalDownlines = false" type="button" class="button1 w-full bg-[--text-light] rounded-md py-2.5 uppercase text-sm font-semibold">{{ $t('cancel') }}</button>
                        <button type="submit" class="button2 w-full bg-primary rounded-md py-2.5 uppercase text-sm font-semibold">{{ $t('submit') }}</button>
                    </div>
                </DForm>
            </div>
        </FullScreenOverlay>
        <StatusModal :show="downlinesSuccess" :cta="$t('ok')"  @close="downlinesSuccess=false">
            <div>{{ $t('submit_successfully') }}</div>
            <div class="mx-auto mt-4" style="max-width: 370px;">{{ $t('you_have_submit_successfully') }},</div>
        </StatusModal>
        <StatusModal :success="false" :show="downlinesFailed" :cta="$t('try_again')"  @close="downlinesFailed=false">
            <div>{{ $t('submit_failed') }}</div>
            <div class="mx-auto mt-4" style="max-width: 370px;">{{ $t('please_try_again') }},</div>
        </StatusModal>
    </div>
</template>

<script setup>
    const { isMobile } = useDevice();
    const { $api, $toast} = useNuxtApp()
    const dashboardStore = useDashboardStore()
    const props = defineProps({
        isShown: Boolean
    })
    const agent_share = ref(dashboardStore.data?.agent_bonus_display.agent_share);
    const loading = ref(false)
    const initBefore = ref(false)
    const data = ref([])
    const getData = async () => {
        loading.value = true;
        const res = await $api('referral/get-agent-downline', {})
        if (!res.status) {
            $toast(res.status, res.msg)
            return
        }
        data.value = res.data
        loading.value = false;
    }

    watch(() => props.isShown, (shown) => {
        if (shown && !initBefore.value) {
            initBefore.value = true
            getData()
        }

    }, {immediate: true})

    const visibleItems = ref(new Set());
    let currentMainId = null;

    const toggleShow = (id, level) => {
        if (level === 1 && currentMainId !== id) {
            visibleItems.value.clear();
            currentMainId = id;
        }
        if (visibleItems.value.has(id)) {
            visibleItems.value.delete(id);
        } else {
            visibleItems.value.add(id);
        }
    };

    const isVisible = (id) => visibleItems.value.has(id);

    const modalDetails = ref(false);
    const modalData = ref({});

    const findItemById = (list, id) => {
        for (const item of list) {
            if (item.uid === id) {
                return item;
            }
            if (item.downline && item.downline.length) {
                const found = findItemById(item.downline, id);
                if (found) {
                    return found;
                }
            }
        }
        return null;
    };

    const handleModalId = (id) => {
        modalData.value = findItemById(data.value, id);
        
        if (modalData.value) {
            modalDetails.value = true;
        }
    };
    
    const form = ref({
        downline_share: ''
    })

    const modalDownlines = ref(false)
    const downlinesSuccess = ref(false)
    const downlinesFailed = ref(false)
    const modalName = ref()
    const editDownlines = async (id, action) => {
        modalDetails.value = false
        modalName.value = action
        const res = await $api('referral/update-agent-share', {downline_uid: id, method: 'get' }) 
        if(res.status) {
            form.value = res.data
            modalDownlines.value = true
        }
        else {
            $toast(res.status, res.msg)
        }
    }

    const submitHandler = async (e) => {
        if (!e.isValid) return
        try {
            const res = await $api('referral/update-agent-share', {downline_uid: form.value.downline_id, share_transfer: form.value.downline_share, method: 'update' }) 
            if(res.status) {
                getData()
                modalDownlines.value = false
                downlinesSuccess.value = true
            }
            else {
                $toast(res.status, res.msg)

            }
        }
        catch(err) {
            modalDownlines.value = false
            downlinesFailed.value = true
        }
    }
</script>