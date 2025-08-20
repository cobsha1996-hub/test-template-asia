<template>
    <div class="loop-list" :class="{ parent: level === 1, child: level > 1 }, `child${level - 1}`" :style="level > 2 ? { '--dynamic-left': `${((level - 1) * 10) - 8}px`} : { '--dynamic-left': `${2}px`}">
        <div class="content flex w-full">
            <div @click="item.downline_count > 0 && level <= 4 ? toggleShow(item.uid, level) : ''" class="content-list !pl-3 !pr-2" :style="{ width: `calc( 60% - ${10 * (level - 1)}px` }">
                <div class="flex items-center gap-2">
                    <div v-if="item.downline_count > 0 && level <= 4" :class="{ 'rotate-180' : isVisible(item.uid)}" class="icon-dropdown text-xs"></div>
                    <p class="text-sm line-clamp-1">{{ item.username }}</p>
                </div>
            </div>
            <div class="w-[25%] !pr-3 !pl-2 content-list text-center gap-1.5">
                <div class="text-xs xl:text-sm text-center px-2">{{ $t(item.type) }}</div>
            </div>
            <div @click="modalDetails(item.uid)" class="w-[15%] !pr-3 !pl-2 content-list text-center gap-1.5 grid place-content-center">
                <svg class="more-details cursor-pointer" xmlns="http://www.w3.org/2000/svg" width="15" viewBox="0 0 16 16">
                    <path d="M10.8,10.8H9.2V6h1.6m0,8H9.2V12.4h1.6M10,2a8,8,0,1,0,8,8,8,8,0,0,0-8-8Z" transform="translate(-2 -2)" fill="currentcolor"/>
                </svg>
            </div>
        </div>
        <DownlineTableMobile 
            v-if="isVisible(item.uid)" 
            v-for="child in item.downline" 
            :key="child.uid"
            :item="child" 
            :level="level + 1" 
            :toggle-show="toggleShow" 
            :is-visible="isVisible"
            @modalId="emitModalId"
        />
    </div>
</template>
<script setup>
    const props = defineProps({
        item: Object,
        level: Number,
        toggleShow: Function,
        isVisible: Function,
    })

    const emit = defineEmits(['modalId'])

    const modalDetails = (id) => {
        emit('modalId', id);
    } 

    const emitModalId = (id) => {
        emit('modalId', id);
    };
</script>
<style scoped>
    .downline-table .table-body .loop-list:not(.parent):before {
        content: '';
        position: absolute;
        width: 1px;
        height: fit-content;
        height: calc(100% + 41px) !important;
        top: -10px;
        left: var(--dynamic-left);
    }

    .downline-table .table-body .loop-list.child:last-child:before {
        height: 31px !important;
    }

    .downline-table .table-body .loop-list:not(.parent) .content-list:first-child:after {
        content: '';
        position: absolute;
        width: 8px;
        height: 1px;
        top: 50%;
        transform: translateY(-50%);
        left: -8px;
    }
</style>