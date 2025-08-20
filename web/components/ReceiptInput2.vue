<template>
    <div>
        <div class="deposit_label">{{ $t('receipt') }}</div>
        <input v-if="!disabled" type="file" class="hidden" :id="inputId" ref="fileInputRef" @change="handleFiles" accept="image/png, image/jpg, image/jpeg" />
        <div class="upload_receipt_box">
            <label v-if="files.length == 0" class="upload_receipt_button" :for="inputId">
                <div class="upload_receipt_button_container">
                    <div class="upload_receipt_plus">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                            <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                            <g id="SVGRepo_iconCarrier">
                                <path d="M6 12H18M12 6V18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                            </g>
                        </svg>
                    </div>
                    <div class="upload_receipt_text">{{$t("click_here_to_upload")}}</div>
                </div>
            </label>
            <div v-else class="upload_receipt_button">
                <div v-for="f in files" :key="f.id" class="upload_receipt_file_display">
                    <img :src="`${f.imageUrl}`" class="upload_receipt_file_img">
                    <button class="upload_receipt_remove_file_button" @click="removeFile(f.id)" :disabled="disabled">&times;</button>
                </div>
            </div>
            <div class="upload_receipt_box_note">
                <div class="upload_receipt_box_note_text" v-html="`- ${$t('upload_receipt_note_2')}`"></div>
            </div>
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