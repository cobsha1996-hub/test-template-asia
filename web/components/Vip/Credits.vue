<template>
    <div>
        <div class="overflow-x-auto hidden-scrollbar">
            <div class="flex items-center gap-5 vip-cat-bg py-3 px-4 w-max md:w-full">
                <div @click="selCat = c.type" v-for="c in category" :key="c.type" class="flex gap-2 cursor-pointer items-center shrink-0 btn_vip_tab" :class="{'active' : selCat == c.type}">
                    <i class="vip_tab_icon" :class="`icon-${c.type == 'others' ? 'download' : c.type}`"></i>
                    <span class="text-xs md:text-sm font-bold vip_tab_text">{{c.message}}</span>
                </div>
            </div>
        </div>
        <div class="vip_table_bg overflow-auto mt-5 light-scrollbar-h">
            <table v-if="tableData" class="vip-table game-provider-table">
                <thead>
                    <tr>
                        <th class="!text-left vip_game_provider_padding">{{$t("game_provider")}}</th>
                        <th>{{$t("category")}}</th>
                        <th>{{$t("valid_bet")}}</th>
                        <th>{{$t("vip_points")}}</th>
                    </tr>
                </thead>
                <tbody v-if="tableData.length > 0">
                    <template v-for="(s, index) in tableData" :key="s.provider_id">
                        <template v-for="(v, i) in s.sub_category" :key="i">
                            <tr>
                                <template v-if="i == 0">
                                    <td v-if="s.provider_name" class="vip_game_provider_padding" :class="`${((index+1) == tableData.length && s.sub_category.length == 1) ? '' : '!border-b-0'}`">
                                        <div class="flex items-center gap-1 md:gap-3 mx-auto">
                                            <img class="w-6" :src="`${config.public.COMMON_BUCKET}game/provider${config.public.VIP_PROVIDER_LOGO}/${v.provider_name.toUpperCase()}.png`" :alt="`provider_${v.provider_name}`" />
                                            <span>{{ v.provider_name }}</span>
                                        </div>
                                    </td>
                                    <td v-else class="!border-b-0">
                                        <div class="flex gap-3 text-center justify-center">
                                            <img class="w-6" :src="$pub('/img/logo.png')" :alt="`provider_${v.provider_name}`" />
                                            <span>{{ v.provider_name }}</span>
                                        </div>
                                    </td>
                                </template>
                                <template v-else>
                                    <td class="!border-t-0" :class="`${(i+1) == s.sub_category.length ? '' : '!border-b-0'}`"></td>
                                </template>
                                <td>{{ v.sub_category }}</td>
                                <td>{{ $fn(v.valid_bet_amount,2) }}</td>
                                <td>{{ $fn(v.points,2) }}</td>
                            </tr>
                        </template>
                    </template>
                </tbody>
            </table>
        </div>
        <div v-show="tnc_display" class="mt-10 p-5 vip-desc-container">
            <div class="text-center font-bold text-base vip-desc-title">{{$t("rule_description")}}</div>
            <div class="overflow-auto text-sm vip-desc-content">
                <InfoText :cacheKey="`vip_credit_${locale}`" :textUrl="`${config.public.INFO_URL}backend/${config.public.ENV}/${locale}/vip_tnc_gaming_credit.html`" textClass="vip_desc" @textHandler="textHandler" />
            </div>
        </div>
    </div>
</template>

<script setup>
const {$api,$toast} = useNuxtApp()
const config = useRuntimeConfig()
const {locale} = useI18n()
const menuStore = useMenuStore()
const data = ref([])
const getRatio = async () => {
    const res = await $api('vip/get-vip-ratio', {})
    if (!res.status) {
        $toast(res.status,res.msg)
        return
    }
    data.value = res.data
}

const category = computed(() => {
    if (!menuStore.ready) return []
    let categories = []
    try{
        Object.values(menuStore.data.game_category[locale.value]).forEach(m => {
            if (data.value[m.type]){
                categories.push(m)
            }
        })
        return categories
    }catch(err){
        return []
    }
})

watch(() => category.value, (v) => {
    selCat.value = v[0]?.type
})

const selCat = ref('')
const tableData = computed(() => {
    return data.value[selCat.value] || []
})

onMounted(() => {
    getRatio()
})

const tnc_display = ref(true)
const textHandler = (e) => {
    tnc_display.value = false;
}
</script>

<style scoped>
.vip_game_provider_padding {
	padding-left: 7%!important;
}

@media (max-width: 1300px) {
    .vip_game_provider_padding {
        padding-left: 20px!important;
    }
}

@media (max-width: 375px) {
	.vip_game_provider_padding {
		padding-left: 10px!important;
	}
}
</style>