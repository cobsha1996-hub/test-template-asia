<template>
    <div>
        <div v-if="['changwin9'].includes(config.public.MERCHANT)" class="text-sm md:text-base">{{ $t('receipt_changwin9') }}</div>
        <div v-else class="text-sm md:text-base">{{ $t('receipt') }}</div>
        <div class="mt-2 o-input mobile-big truncate !flex gap-2 relative deposit_upload_receipt_input">
            <div v-if="files.length == 0 && ['changwin9'].includes(config.public.MERCHANT)" class="text-text-light">{{ $t('receipt_changwin9') }}</div>
            <div v-else-if="files.length == 0 && !['changwin9'].includes(config.public.MERCHANT)" class="text-text-light">{{ $t('receipt') }}</div>
            <span v-for="(f, i) in files" :key="f.id">
                {{ f.file.name }}{{ i != files.length - 1 ? ',' : '' }}
            </span>
            <label v-if="files.length < props.maxFiles" :for="inputId" class="receipt-input-search bg-primary flex items-center justify-center absolute h-full top-0 right-0 w-12 merchant_text_color">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
                    <path d="M15.9,14.557h-.729l-.274-.229a6.052,6.052,0,0,0,1.413-3.886,5.9,5.9,0,1,0-5.881,5.943A6.109,6.109,0,0,0,14.3,14.969l.273.229v.731L19.132,20.5,20.5,19.129Zm-5.47,0a4.114,4.114,0,1,1,4.1-4.114A4.091,4.091,0,0,1,10.426,14.557Z" transform="translate(-4.5 -4.5)" fill="currentColor"/>
                </svg>
            </label>
        </div>
        <input v-if="!disabled" type="file" class="hidden" :id="inputId" ref="fileInputRef" @change="handleFiles" accept="image/png, image/jpg, image/jpeg" />
        <div class="flex gap-4 items-center">
            <div v-for="f in files" :key="f.id" class="mt-4 rounded-[4px] bg-no-repeat bg-center bg-cover relative w-32 h-32 md:w-40 md:h-40 leading-none text-xl text-white" :style="{backgroundImage: `url(${f.imageUrl})`}">
                <button class="bg-black bg-opacity-60 w-6 h-6 rounded-[50%] flex items-center justify-center absolute top-0 right-0" @click="removeFile(f.id)" :disabled="disabled">&times;</button>
            </div>
            <label v-if="files.length < props.maxFiles && ['changwin9'].includes(config.public.MERCHANT)" class="mt-2 receipt-input-add cursor-pointer" :class="files.length > 0 ? '!mt-4 w-32 h-32 md:w-48 md:h-48 flex items-center justify-center' : ''" :for="inputId">+ {{ $t('upload_receipt_changwin9') }}</label>
            <label v-else-if="files.length < props.maxFiles && !['changwin9'].includes(config.public.MERCHANT)" class="mt-2 receipt-input-add cursor-pointer" :class="files.length > 0 ? '!mt-4 w-32 h-32 md:w-48 md:h-48 flex items-center justify-center' : ''" :for="inputId">+ {{ $t('receipt') }}</label>
        </div>
    </div>
</template>

<script setup>
const {$randomId, $toast} = useNuxtApp()
const config = useRuntimeConfig()
const {t} = useI18n()
const inputId = `rI_${$randomId()}`
const files = ref([])
const fileInputRef = ref(null)

const props = defineProps({
    disabled: Boolean,
    maxFiles: {
        type: Number,
        default: 2
    }
})

const emit = defineEmits(['change'])

const handleFiles = (e) => {
    if (props.disabled) return
    if (e.target.value.length < 1) return
    
    const file = e.target.files[0]
    if (!file) return
    
    if (file.size > 10485760) { // file size > 10MB, return
        $toast(false, t('error_maxsize', {n: 10}))
        clearFileInput()
        return
    }
    if (['image/jpeg', 'image/jpg', 'image/png'].indexOf(file.type) < 0) {
        $toast(false, t('please_use_supported_image_format'))
        clearFileInput()
        return
    }
    
    files.value.push({
        id: $randomId(),
        file: file,
        imageUrl: URL.createObjectURL(file)
    })
    emit('change', files.value)
    
    // Clear the file input so the same file can be selected again
    clearFileInput()
}

const clearFileInput = () => {
    if (fileInputRef.value) {
        fileInputRef.value.value = ''
    }
}

const removeFile = (fileId) => {
    const fileToRemove = files.value.find(f => f.id === fileId)
    if (fileToRemove && fileToRemove.imageUrl) {
        URL.revokeObjectURL(fileToRemove.imageUrl)
    }
    files.value = files.value.filter(f => f.id != fileId)
    emit('change', files.value)
}

// Reset files when component is unmounted
onUnmounted(() => {
    files.value.forEach(file => {
        if (file.imageUrl) {
            URL.revokeObjectURL(file.imageUrl)
        }
    })
    files.value = []
})

// Reset component state when component is recreated
const resetComponent = () => {
    files.value.forEach(file => {
        if (file.imageUrl) {
            URL.revokeObjectURL(file.imageUrl)
        }
    })
    files.value = []
    clearFileInput()
}

onMounted(() => {
    // Clear any existing files when component is mounted
    resetComponent()
})

// Watch for disabled changes to reset state
watch(() => props.disabled, (newVal, oldVal) => {
    if (newVal !== oldVal) {
        // Reset files when disabled state changes
        resetComponent()
    }
})
</script>