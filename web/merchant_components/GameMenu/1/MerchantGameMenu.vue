<template>
    <div class="">
        <div v-if="gameMenuList.length > 0" class="flex overflow-x-auto none-scrollbar bg-[var(--game-menu-bg)] py-[7px]">
            <template v-for="m in gameMenuList" :key="m.type">
                <NuxtLink :to="localePath(m.url)" class="game_menu_btn" :class="{ 'active' : selectedType == m.type}">
                    <img v-if="config.public.MENU_GAME_ICON_TYPE == '3'" class="w-[25px] z-10" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
					<img v-else-if="config.public.MENU_GAME_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-${m.type}.svg`)" :alt="`icon-${m.type}`">
                    <i v-else class="text-[15px] mr-1 relative" :class="`icon-${m.type}`"></i>
                    <span class="relative">{{ m.message }}</span>
                </NuxtLink>
            </template>
        </div>

        <div v-else class="flex overflow-x-auto">
            <!-- <div class="skeleton w-full h-[31px]"></div> -->
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig();
const { t, locale } = useI18n();
const localePath = useLocalePath();
const selectedType = ref('');
const route = useRoute();
const providerStore = useProviderStore();
const menuStore = useMenuStore();

const {$categoryName} = useNuxtApp()
onMounted(() => {
	var splitPath = route.path.split("/");
    if (splitPath[2]) {
        selectedType.value = splitPath[2];
    }
});

watch(() => route.path, () => {
    var splitPath = route.path.split("/");
    if (splitPath[2]) {
        selectedType.value = splitPath[2];
    }
})

const gameMenuList = computed(() => {
    if (providerStore.ready && menuStore.ready) {
        var buildGameMenuList = [];
        if (config.public.GAME_MENU_TYPE == 1) {
            Object.values(menuStore.data.game_category[locale.value]).forEach(m => {
                buildGameMenuList.push({
                    cat_id: m.cat_id,
				    message: m.message,
                    type: m.type,
                    width: 0,
                    url: `/${m.type}`
                });
            })
        } else if (config.public.GAME_MENU_TYPE == 2) {
            Object.values(menuStore.data.game_category[locale.value]).forEach(m => {
                if (providerStore.data[m.type]) {
                    var buildNewURL = `/${m.type}/${providerStore.data[m.type][0].providerName}`;
                    buildGameMenuList.push({
                        cat_id: m.cat_id,
                        message: m.message,
                        type: m.type,
                        width: 0,
                        url: buildNewURL
                    });
                }
            })
        }
        return buildGameMenuList;
    }
    return [];
})

</script>