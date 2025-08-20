<template>
    <div>
        <div v-if="!scriptReady" :style="containerStyle" class="skeleton"></div>
        <div v-if="scriptReady" :id="id" :style="containerStyle" class="qr_canvas mx-auto"></div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const {$loadScript} = useNuxtApp()
const props = defineProps({
    id: {
        type: String,
        required: true
    },
    size: {
        type: Number,
        default: 96
    },
    filename: {
        type: String,
        default: 'qr'
    },
    content: {
        type: String,
        required: true
    }
})

const containerStyle = computed(() => {
    return {
        width: `${props.size}px`,
        height: `${props.size}px`
    }
})

const scriptReady = ref(false)

let qrcode = null
const init = async () => {
    const scriptLoaded = await $loadScript(`${config.public.STATIC_ROOT}js/qrcode.min.js`, () => window.QRCode)
    if (!scriptLoaded) return

    scriptReady.value = true
    setTimeout(() => {
        qrcode = new window.QRCode(props.id)
        generateQR()
    }, 750) // need to wait for page transition (page out and in)
}

onMounted(() => {
    init()
})

const generateQR = () => {
    if (!qrcode || !props.content) return
    qrcode.makeCode(props.content)
}
watch(() => props.content, () => {
    generateQR()
})

const downloadQR = () => {
    if (!qrcode) return
    const canvasEl = document.querySelector(`#${props.id} canvas`)
    const link = document.createElement('a')
    link.download = `${props.filename}.png`
    link.href = canvasEl.toDataURL()
    link.click()
}

defineExpose({
    downloadQR
})

onBeforeUnmount(() => {
    qrcode = null
})
</script>