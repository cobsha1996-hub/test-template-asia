<template>
    <div>
        <RecordTable api="instant-rebate/instant-rebate-provider-history" @data="(e) => (additional = e.additional)"
            :payload="{ ...payload }" containerClass="withdrawal_table">
            <template #head>
                <th>{{ $t("provider") }}</th>
                <th>{{ $t("category") }}</th>
                <th>{{ $t("total_turnover") }}</th>
                <th>{{ $t("total_eligible_turnover") }}</th>
                <th>{{ $t("instant_rebate") }} (%)</th>
                <th>{{ $t("instant_rebate_amount") }}</th>
                <th>{{ $t("release_amount") }}</th>
            </template>
            <template #body="{ rows }">
                <span class="hidden" v-if="(tablerows = rows)"></span>
                <tr v-for="(r, i) in rows" :key="i">
                    <td class="whitespace-nowrap text-center">{{ r.provider_name }}</td>
                    <td class="whitespace-nowrap text-center">{{ r.game_category || "-" }}</td>
                    <td class="text-center">{{ $fn(r.total_bonus_turnover || 0, 2) }}</td>
                    <td class="text-center">{{ $fn(r.total_eligible_turnover || 0, 2) }}</td>
                    <td class="text-center">{{ $fn(r.rebate_rate || 0, 2) }} %</td>
                    <td class="text-primary text-center underline cursor-pointer" @click="openModal(r)">{{ $fn(r.rebate_amount, 2) }}</td>
                    <td class="text-center">{{ $fn(r.release_amount, 2) }}</td>
                </tr>
                <tr>
                    <td>
                        <div class="!pl-4">{{ $t("summary") }}</div>
                    </td>
                    <td></td>
                    <td>
                        <div class="text-center">{{ additional?.total_summary?.total_valid_bet }}</div>
                    </td>
                    <td>
                        <div class="text-center">
                            {{ additional?.total_summary?.total_eligible_valid_bet }}
                        </div>
                    </td>
                    <td>
                        <div class="text-center"></div>
                    </td>
                    <td>
                        <div class="text-center">{{ additional?.total_summary?.rebate_amount }}</div>
                    </td>
                    <td>
                        <div class="text-center">{{ additional?.total_summary?.release_amount }}</div>
                    </td>
                </tr>
            </template>
        </RecordTable>
        <Modal :show="detailsmodal.show" @close="detailsmodal.show = false" :maxWidth="1000">
            <div>
                <div class="flex justify-end py-2">
                    <button @click="detailsmodal.show = false">
                        <img src="~/assets/img/icons/close.svg" alt="close" width="18" />
                    </button>
                </div>
                <RecordTable v-if="detailsmodal.show" api="instant-rebate/get-instant-approved-detail"
                    @data="(e) => (additionalModal = e.additional)"
                    :payload="detailsmodal"
                    containerClass="withdrawal_table">
                    <template #head>
                        <th>{{ $t("created_time") }}</th>
                        <th>{{ $t("provider") }}</th>
                        <th>{{ $t("category") }}</th>
                        <th>{{ $t("game") }}</th>
                        <th>{{ $t("total_turnover") }}</th>
                        <th>{{ $t("total_eligible_turnover") }}</th>
                        <th>{{ $t("instant_rebate") }} (%)</th>
                        <th>{{ $t("instant_rebate_amount") }}</th>
                        <th>{{ $t("release_amount") }}</th>
                    </template>
                    <template #body="{ rows }">
                        <span class="hidden" v-if="(tablerows = rows)"></span>
                        <tr v-for="(r, i) in rows" :key="i">
                            <td class="whitespace-nowrap text-center">
                                {{ $fdf(r.created) || "-" }}
                            </td>
                            <td class="whitespace-nowrap text-center">
                                {{ r.provider_name || "-" }}
                            </td>
                            <td class="whitespace-nowrap text-center">
                                {{ r.game_category || "-" }}
                            </td>
                            <td class="whitespace-nowrap text-center">
                                {{ r.game_name || "-" }}
                            </td>
                            <td class="text-center">
                                {{ $fn(r.total_valid_turnover, 2) }}
                            </td>
                            <td class="text-center">
                                {{ $fn(r.total_eligible_turnover, 2) }}
                            </td>
                            <td class="text-center">{{ $fn(r.rebate_rate, 2) }} %</td>
                            <td class="text-center">{{ $fn(r.rebate_amount, 2) }}</td>
                            <td class="text-center">{{ $fn(r.release_amount, 2) }}</td>
                        </tr>
                        <tr>
                            <td>
                                <div class="!pl-4">{{ $t("summary") }}</div>
                            </td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td>
                                <div class="text-center">
                                    {{ additionalModal?.total_summary?.total_valid_bet }}
                                </div>
                            </td>
                            <td>
                                <div class="text-center">
                                    {{ additionalModal?.total_summary?.total_eligible_valid_bet }}
                                </div>
                            </td>
                            <td>
                                <div class="text-center"></div>
                            </td>
                            <td>
                                <div class="text-center">
                                    {{ additionalModal?.total_summary?.rebate_amount }}
                                </div>
                            </td>
                            <td>
                                <div class="text-center">{{ additionalModal?.total_summary?.release_amount }}</div>
                            </td>
                        </tr>
                    </template>
                </RecordTable>
            </div>
        </Modal>
    </div>
</template>
<script setup>
const props = defineProps({
    payload: Object,
});

const detailsmodal = ref({
    show: false,
    rebate_date: "",
    provider_id: "",
    game_id: "",
    min_start_irod_id: "",
    max_last_irod_id: "",
});

const openModal = (r) => {
    detailsmodal.value.rebate_date = r.date;
    detailsmodal.value.provider_id = r.provider;
    detailsmodal.value.game_id = r.game_id;
    detailsmodal.value.min_start_irod_id = r.min_start_irod_id;
    detailsmodal.value.max_last_irod_id = r.max_last_irod_id;
    detailsmodal.value.show = true;
};

const additional = ref({});
const additionalModal = ref({});
</script>
