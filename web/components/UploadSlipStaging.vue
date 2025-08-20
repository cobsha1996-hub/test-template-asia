<template>
    <div class="flex justify-center min-w-[180px]">
        <div class="flex flex-col items-center">
            <label :for="inputId" v-if="files.length == 0"
                class="cursor-pointer min-w-[200px] min-h-[50px] flex justify-center items-center gap-2 p-[0.4rem] bg-upload border border-[#1A1A1A] rounded-[5px]">
                <Icon iconClass="icon-upload"></Icon>
                <span class="text-center block text-[14px] uppercase upload_text">{{ $t('upload') }}</span>
            </label>
            <div v-else class="relative preview-wrapper">
                <img :src="files[0].imageUrl" :alt="`upload_${files[0].id}`" class="uploaded-image">
                <button
                    class="bg-black text-white bg-opacity-60 w-6 h-6 rounded-full flex items-center justify-center absolute top-0 right-0"
                    @click="removeFile(files[0].id)" :disabled="disabled">&times;</button>
            </div>
            <div v-if="files.length == 0" class="text-[12px] !text-[#FAF7F7] mt-8 image-size-max-text">{{ $t('image_size_max') }} {{ maxSize
                }}</div>
        </div>
        <input v-if="!disabled" type="file" class="hidden" ref="fileInputRef" :id="inputId" @change="handleFiles"
            accept="image/png, image/jpg, image/jpeg" />
    </div>
</template>

<script setup>
const {$randomId, $toast} = useNuxtApp()
const {t} = useI18n()
const inputId = `rI_${$randomId()}`
const files = ref([])
const fileInputRef = ref(null)
const props = defineProps({
    disabled: Boolean,
    maxSize: String,
    reuploadTrigger: Boolean,
    clearTrigger: Boolean
})

const emit = defineEmits(['change'])

const handleFiles = (e) => {
    const file = e.target.files?.[0]
    if (!file || props.disabled) return

    if (file.size > 10485760) {
        $toast(false, t('error_maxsize', { n: 10 }))
        return
    }

    if (!['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
        $toast(false, t('please_use_supported_image_format'))
        return
    }

    files.value = [{
        id: $randomId(),
        file,
        imageUrl: URL.createObjectURL(file)
    }]
    emit('change', files.value)
}

const removeFile = (fileId) => {
    files.value = files.value.filter(f => f.id != fileId)
    emit('change', files.value)
}

watch(() => props?.reuploadTrigger, (val) => {
    if(val && fileInputRef.value){
        fileInputRef.value.value = ''
        nextTick(() =>{
            fileInputRef.value.click()
        })
    }
}, {immediate: true})

watch(() => props?.clearTrigger, (val) => {
    if(val){
        files.value = []
    }
}, {immediate: true, deep: true})

</script>

<style scoped>
.upload-file-icon {
    font-size: 40px;
}
.preview-wrapper {
    width: 250px;
    height: 250px;
    border-radius: 5px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #1a1a1a;
}

.uploaded-image {
    width: 100%;
    height: 100%;
    object-fit: contain;
    border-radius: 5px;
}

</style>