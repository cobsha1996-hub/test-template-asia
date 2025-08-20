<template>
    <div class="loop-list" :class="{ parent: level === 1, child: level > 1 }, `child${level - 1}`" :style="level > 2 ? { '--dynamic-left': `${((level - 1) * 20) - 10}px`} : { '--dynamic-left': `${10}px`}">
        <div class="content flex w-full">
            <div @click="item.downline_count > 0 && level <= 4 ? toggleShow(item.uid, level) : ''" :class="{ 'cursor-pointer' : item.downline_count > 0 && level <= 4 }" class="content-list" :style="{ width: `calc( 25% - ${20 * (level - 1)}px` }">
                <div class="flex items-center gap-2 px-3 2xl:px-4">
                    <div v-if="item.downline_count > 0 && level <= 4" :class="{ 'rotate-180' : isVisible(item.uid)}" class="icon-dropdown text-xs"></div>
                    <p class="text-xs xl:text-sm line-clamp-1">{{ item.username }}</p>
                    <Tooltip direction="topleft">
                        <ul>
                            <!-- <li class="flex text-[10px] gap-1">{{$t('this_month_turnover')}}: <span class="text-primary">{{ $fn(item.this_month_turnover, 2) }}</span></li> -->
                            <li class="flex text-[10px] gap-1">{{$t('this_month_w_l')}}: <span class="text-primary">{{ $fn(item.this_month_winloss, 2) }}</span></li>
                            <!-- <li class="flex text-[10px] gap-1">{{$t('last_month_turnover')}}: <span class="text-primary">{{ $fn(item.last_month_turnover, 2) }}</span></li> -->
                            <li class="flex text-[10px] gap-1">{{$t('last_month_w_l')}}: <span class="text-primary">{{ $fn(item.last_month_winloss, 2) }}</span></li>
                        </ul>
                    </Tooltip>
                </div>
            </div>
            <div class="content-list w-[17.5%]">
                <div class="grid grid-flow-col grid-cols-2">
                    <div class="text-xs xl:text-sm text-center px-1 xl:px-2">{{ $t(item.type) }}</div>
                    <div class="text-xs xl:text-sm text-center px-2">{{ item.share }}</div>
                </div>
            </div>
            <div :class="agent_share > 0 ? 'w-[22.5%]' : 'w-[27.5%]'" class="content-list">
                <div class="grid grid-flow-col grid-cols-2">
                    <div class="text-xs xl:text-sm text-center px-1 xl:px-2">{{ item.date_join }}</div>
                    <div class="text-xs xl:text-sm text-center px-2">{{ item.downline_count }}</div>
                </div>
            </div>
            <!-- <div class="content-list w-[24%]">
                <div class="grid grid-flow-col grid-cols-2">
                    <div class="text-xs xl:text-sm text-center px-2">{{ $fn(item.sum_this_month_turnover,2) }}</div>
                    <div class="text-xs xl:text-sm text-center px-2">{{ $fn(item.sum_last_month_turnover,2) }}</div>
                </div>
            </div> -->
            <div :class="agent_share > 0 ? 'w-[25%]' : 'w-[30%]'" class="content-list">
                <div class="grid grid-flow-col grid-cols-2">
                    <div class="text-xs xl:text-sm text-center px-2" :class="item.sum_this_month_winloss >= 0 ? 'text-[--status-green]' : 'text-[--status-red]'">{{ $fn(item.sum_this_month_winloss,2) }}</div>
                    <div class="text-xs xl:text-sm text-center px-2" :class="item.sum_last_month_winloss >= 0 ? 'text-[--status-green]' : 'text-[--status-red]'">{{ $fn(item.sum_last_month_winloss,2) }}</div>
                </div>    
            </div>
            <div v-if="agent_share > 0" class="content-list w-[10%] text-center px-2">
                <button @click="editDownlines(item.uid, item.action)" type="button" class="text-[12px] xl:text-[14px] border-b" :class="item.action == 'upgrade' ? 'border-b-[--status-red] text-[--status-red]' : item.action == 'edit' ? 'border-b-[--status-blue] text-[--status-blue]' : 'border-b-0 pointer-events-none'">{{ item.action != '' ? $t(item.action) : '-' }}</button>
            </div>
        </div>
        <DownlineTable 
            v-if="isVisible(item.uid)" 
            v-for="child in item.downline" 
            :key="child.uid"
            :item="child" 
            :level="level + 1" 
            :toggle-show="toggleShow" 
            :is-visible="isVisible"
            @downlineID="editDownlines"
        />
    </div>
</template>
<script setup>
    const dashboardStore = useDashboardStore()
    const props = defineProps({
        item: Object,
        level: Number,
        toggleShow: Function,
        isVisible: Function,
    })

    const emit = defineEmits(['downlineID'])

    const editDownlines = (id, action) => {
        emit('downlineID', id, action);
    };

    const agent_share = ref(dashboardStore.data?.agent_bonus_display.agent_share);
</script>
<style scoped>
    .downline-table .table-body .loop-list:not(.parent):before {
        content: '';
        position: absolute;
        width: 1px;
        height: fit-content;
        height: calc(100% + 46px);
        top: -10px;
        left: var(--dynamic-left);
    }

    .downline-table .table-body .loop-list.child:last-child:before {
        height: 36px;
    }

    .downline-table .table-body .loop-list:not(.parent) .content-list:first-child:after {
        content: '';
        position: absolute;
        width: 10px;
        height: 1px;
        top: 50%;
        transform: translateY(-50%);
        left: -10px;
    }
</style>