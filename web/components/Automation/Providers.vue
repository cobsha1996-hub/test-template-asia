<template>
    <div class="overflow-x-hidden">
        <div class="">{{ $t('providers') }}</div>
        <div class="w-full flex flex-wrap gap-2 m-3 overflow-x-auto none-scrollbar">
            <div v-for="p in providerList" :key="p.value">
                <button type="button"
                    class="btn outline-secondary w-full  capitalize whitespace-nowrap min-w-[120px]"
                    :class="`${tab == p.text ? 'btn primary' : '!border !border-line'}`"
                    :id="`${p.text}_provider`" @click="selectProvider(p.text)">
                    {{ p.text }}
                </button>
            </div>
        </div>
        <div class="">{{ $t('categories') }}</div>
        <div class="w-full flex flex-wrap gap-2 m-3 overflow-x-auto none-scrollbar">
            <div v-for="(c,index) in tab && categoryList[tab] ? categoryList[tab] : []" :key="index">
                <button type="button"
                    class="btn outline-secondary w-full  capitalize whitespace-nowrap min-w-[120px]"
                    :class="`${category == c ? 'btn primary' : '!border !border-line'}`"
                    :id="`${tab}_${c}_btn`" @click="selectCategory(c)">
                    {{ c }}
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
const providerStore = useProviderStore();
const emit = defineEmits(['obj'])
const tab = ref('')
const category = ref('')
const categoryList = ref([])

const providerList = computed(() => {
    if (!providerStore.ready) {
        return []
    }
    let list = []
    let cate = {}

    for (const value of Object.values(providerStore.data)) {
        // every category for that display_name should be pushed
        value.forEach(i => {
            cate[i.display_name] = cate[i.display_name] ? cate[i.display_name] : [];

            if (!cate[i.display_name].includes(i.category)) {
                cate[i.display_name].push(i.category);
            }

            if (!list.some(item => item.text === i.display_name)) {
                list.push({
                    text: i.display_name,
                    value: i.id,
                });
            }
        });
    }

    if (list.length > 0) {
        tab.value = list[0].text;
        category.value = cate[list[0].text][0];
    }

    nextTick(() => {
        emit('obj', {
            provider: tab.value,
            category: category.value
        })
    })

    categoryList.value = cate;
    return list
})

const selectProvider = (v) => {
    tab.value = v
    emit('obj', {
        provider: v,
        category: category.value
    })
}

const selectCategory = (v) => {
    category.value = v
    emit('obj', {
        provider: tab.value,
        category: v
    })
}

watch(() => tab.value, (v) => {
    if (categoryList.value[v]) {
        category.value = categoryList.value[v][0]
    }
})
</script>