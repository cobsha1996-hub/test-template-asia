<template>
    <div class="rounded-md overflow-hidden border-line border md:border-none">
        <button type="button" class="md:bg-primary-light px-4 py-3 w-full border-line relative" @click="expandHandler">
            <div class="flex items-center gap-2 md:gap-4 col-span-3">
                <div>
                    <img :src="`${config.public.COMMON_BUCKET}bank_image/${data.bank_image}`" :alt=" data.bank_name" class="w-[26px] md:w-[32px]">
                </div>
                <div class="text-sm md:text-base text-left">{{ data.bank_display }}</div>
            </div>
            <img src="~/assets/img/stickers/success.svg" width="28" class="absolute top-2 right-4 max-w-none opacity-0" :class="{'!opacity-100' : !isExpanded && hasSelectedPortal}">
        </button>
        <div class="overflow-hidden max-h-0 border-line md:border rounded-b-md" :class="{'max-h-[500px]': isExpanded}" style="transition: max-height 0.3s;">
            <div class="p-4 md:p-6 grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                <button type="button" v-for="portal in data.list" class="px-3 py-2 flex items-center border border-line rounded bg-primary-light md:bg-transparent relative" @click="selectPortal(portal)">
                    <div>
                        <img :src="`${config.public.COMMON_BUCKET}bank_image/${portal.bank_image}`" class="w-[26px] md:w-[32px]">
                    </div>
                    <div class="text-sm md:text-base text-left ml-2">{{ portal.bank_name }}</div>
                    <img src="~/assets/img/stickers/success.svg" width="16" class="absolute top-3 right-2 max-w-none opacity-0"  :class="{'!opacity-100' : selectedChannel?.id == portal.id}">
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const props = defineProps({
    data: Object,
    isExpanded: Boolean
})

const selectedChannel = inject('selectedChannel')

const emit = defineEmits(['expand', 'select'])
const expandHandler = () => {
    emit('expand')
}

const hasSelectedPortal = computed(() => {
    if (!selectedChannel.value) return false
    return props.data.list.find(portal => portal.id == selectedChannel.value.id)

})

const selectPortal = (portal) => {
    emit('select', portal)
}
</script>