<template>
    <div class="mx-auto overflow-x-scroll light-scrollbar-h">
        <table class="min-w-full bg-white table-fixed">
            <thead class="bg-[var(--primary-light)] text-black">
                <tr>
                    <th class="py-2 min-w-[125px] w-1/6 text-center">{{ $t('rank') }}</th>
                    <th class="py-2 min-w-[125px] w-1/6 text-center">{{ $t('tipster') }}</th>
                    <th class="py-2 min-w-[125px] w-1/6 text-center">{{ $t('win_loss_points') }}</th>
                    <th class="py-2 min-w-[125px] w-1/6 text-center">{{ $t('prize') }}</th>
                    <th class="py-2 min-w-[125px] w-1/6 text-center">{{ $t('pool_share') }}</th>
                    <th class="py-2 min-w-[125px] w-1/6 text-center">{{ $t('action') }}</th>
                </tr>
            </thead>
            <tbody v-if="!loading">
                <tr v-for="(tipster, index) in data" :key="tipster.rank" class="text-black leaderboard-table-body"
                    :class="{ 'even-index-content': index % 2 === 0, 'bg-white': index % 2 !== 0 }">
                    <td class="text-center py-2" :class="index < 3 ? 'font-extrabold' : ''">{{ tipster.rank_no
                        }}
                    </td>
                    <td class="text-center py-2" :class="index < 3 ? 'font-extrabold' : ''">{{ tipster.
                        display_username

                        }}</td>
                    <td class="text-center py-2" :class="index < 3 ? 'font-extrabold' : ''">{{ tipster.score }}
                    </td>
                    <td class="text-center py-2" :class="index < 3 ? 'font-extrabold' : ''">{{
                        $fn(tipster.prize,2) }}
                    </td>
                    <td class="text-center py-2" :class="index < 3 ? 'font-extrabold' : ''">{{
                        $fn(tipster.pool_share,2) }}%
                    </td>
                    <td class="text-center py-2">
                        <button type="button" @click="sendUsername(tipster)" class="underline">{{ $t('view_tips') }}</button>
                    </td>
                </tr>
                <tr v-if="!data.length">
                    <td colspan="6" class="text-center font-extrabold py-3 text-black leaderboard-table-body">{{ $t('no_record') }}</td>
                </tr>
            </tbody>
            <tbody v-else>
                <tr v-for="i in (data.length || 10)">
                    <td colspan="100">
                        <div class="skeleton w-full h-[38px]"></div>
                    </td>
                </tr>
            </tbody>
        </table>
        <div v-if="paginationData?.pageCount > 1" class="text-center flex justify-end items-center leaderboard-table-pagination p-5">
            <button @click="emit('paginate', paginationData.current - 1)" class="px-2 text-black rounded-md bg-white font-extrabold"
                :disabled="paginationData.current <= 1">&lt;</button>
            <span class="px-2 py-2 text-black">
                <span class="px-2">Page</span>
                <span class="font-extrabold bg-white px-2 py-1 rounded-md cursor-pointer">{{ paginationData.current }}</span> /
                <span class="px-1">{{ paginationData?.pageCount }}</span>
            </span>
            <button @click="emit('paginate', paginationData.current + 1)" class="px-2 text-black rounded-md bg-white font-extrabold"
                :disabled="paginationData.current >= paginationData?.pageCount">&gt;</button>
        </div>
    </div>
</template>

<script setup>
const emit = defineEmits(['getusername', 'paginate'])
const { $fn } = useNuxtApp()
const props = defineProps({
    paginationData: Object,
    data: Array,
    loading: Boolean
})

const sendUsername = (data)=>{
    const username = data?.username
    if(!username) return
    emit('getusername', username)
}
</script>

<style scoped>
th,
td {
    border-bottom: 1px solid #ddd;
}
</style>
