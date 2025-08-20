<template>
    <button @click="copy" class="quick-copy-btn text-sm font-semibold flex gap-2" :class="slotClass ? slotClass : 'text-text-base'">
        <template v-if="!copying && !showSlotOnly">
            <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-copy text-lg cursor-pointer"></Icon>
            <svg v-else class="block  w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 19">
                <g transform="translate(-1 -1)">
                    <path d="M13.091,20.545H4.455A3.455,3.455,0,0,1,1,17.091V8.455A3.455,3.455,0,0,1,4.455,5h8.636a3.455,3.455,0,0,1,3.455,3.455v8.636A3.455,3.455,0,0,1,13.091,20.545ZM4.455,6.727A1.727,1.727,0,0,0,2.727,8.455v8.636a1.727,1.727,0,0,0,1.727,1.727h8.636a1.727,1.727,0,0,0,1.727-1.727V8.455a1.727,1.727,0,0,0-1.727-1.727Z" transform="translate(0 -0.545)" fill="currentColor"/>
                    <path d="M17.091,16.545V14.818a1.727,1.727,0,0,0,1.727-1.727V4.455a1.727,1.727,0,0,0-1.727-1.727H8.455A1.727,1.727,0,0,0,6.727,4.455H5A3.455,3.455,0,0,1,8.455,1h8.636a3.455,3.455,0,0,1,3.455,3.455v8.636A3.455,3.455,0,0,1,17.091,16.545Z" transform="translate(-0.545 0)" fill="currentColor"/>
                    <rect width="13.818" height="13.818" rx="3" transform="translate(15.682 19.136) rotate(180)" fill="currentColor"/>
                </g>
            </svg>
        </template>
        <div v-if="!copying" :class="slotClass">
            <slot></slot>
        </div>
        <span v-if="copying">{{ $t('copied') }}</span>
    </button>
</template>

<script setup>
const config = useRuntimeConfig()
const props = defineProps({
    copyText: String,
    showSlotOnly: Boolean,
    slotClass: String,
    reverse: Boolean
})

const copying = ref(false)
const copy = async () => {
    if (!props.copyText || copying.value) return
    try {
        await navigator.clipboard.writeText(props.copyText)
        copying.value = true
        setTimeout(() => {
            copying.value = false
        }, 1000)
    }
    catch(err) {
        console.log(err)
    }
}
</script>