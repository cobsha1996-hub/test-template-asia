<template>
    <ClientOnly>
        <div class="position-relative">
            <label :for="id" class="fd-container rounded-md" :class="{ active: dropping }" @dragenter="dragIn" @dragover="dragOver"
                @dragleave="dragOut" @drop="dragOut">
                <div class="fd-inner-container" v-if="!previewImgUrl">
                    <div class="flex items-center flex-col">
                        <div class="mb-2 id-upload-icon-container">
                            <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-upload"></Icon>
                            <svg v-else class="w-[35px] md:w-[50px]" xmlns="http://www.w3.org/2000/svg" width="60" height="48" viewBox="0 0 60 48"><g data-name="Group 2333"><path data-name="Path 33355" d="M48.093 42.097h-6.624a2.011 2.011 0 0 1 0-4.021h6.624a7.9 7.9 0 1 0-2.957-15.219 2.01 2.01 0 0 1-2.689-2.406 12.924 12.924 0 1 0-24.893 0 2.01 2.01 0 0 1-2.689 2.406 7.9 7.9 0 1 0-2.957 15.219h6.621a2.011 2.011 0 0 1 0 4.021h-6.621a11.918 11.918 0 1 1 1.205-23.776q-.054-.679-.054-1.365a16.942 16.942 0 1 1 33.884 0q0 .685-.054 1.365.6-.06 1.205-.06a11.918 11.918 0 0 1 0 23.836Z" fill="currentColor"/></g><g data-name="Group 2334"><path data-name="Path 33356" d="M21.24 32.66a2.014 2.014 0 0 1-1.481-3.374l8.76-9.592a2.011 2.011 0 1 1 2.963 2.721l-8.76 9.592a2 2 0 0 1-1.482.654Z" fill="currentColor"/></g><g data-name="Group 2335"><path data-name="Path 33357" d="M38.761 32.659a2 2 0 0 1-1.482-.654l-8.76-9.592a2.011 2.011 0 1 1 2.963-2.721l8.761 9.592a2.014 2.014 0 0 1-1.481 3.375Z" fill="currentColor"/></g><g data-name="Group 2336"><path data-name="Path 33358" d="M30 48a2.012 2.012 0 0 1-2.011-2.014V21.693a2.009 2.009 0 1 1 4.018 0v24.293A2.012 2.012 0 0 1 30 48Z" fill="currentColor"/></g></svg>
                        </div>
                        <div v-if="label" class="photo_drop_label text-xs md:text-sm mb-2">{{ label }}</div>
                        <div v-else class="photo_drop_label text-xs md:text-sm mb-2">{{ $t('browse_your_file_here') }}</div>
                    </div>
                </div>
                <div class="fd-preview" v-if="previewImgUrl" :style="{ backgroundImage: `url(${previewImgUrl})` }"></div>
            </label>
            <input v-if="!disabled" type="file" style="display: none;" :id="id" :accept="accept || 'image/*'" @change="handleFiles">
            <button v-if="imageUrl" @click="remove" class="fd-remove-btn" type="button">&times;</button>
        </div>
    </ClientOnly>
</template>

<script setup>
const props = defineProps({
    label: String,
    accept: String,
    defaultImage: [String, Object],
    disabled: Boolean
})

const emit = defineEmits(['input'])
const randomId = () => {
    var chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghiklmnopqrstuvwxyz'.split('');
    var str = '';
    for (var i = 0; i < 4; i++) {
        str += chars[Math.floor(Math.random() * chars.length)];
    }
    return `fd_${str}`;
}

const id = ref(randomId())
const dropping = ref(false)
const imageUrl = ref('')
const localFile = ref(null)
const config = useRuntimeConfig()


const dragIn = (e) => {
    e.preventDefault()
    e.stopPropagation()
    dropping.value = true
}
const dragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
}
const dragOut = (e) => {
    e.preventDefault()
    e.stopPropagation()
    dropping.value = false
    if (e.type == 'drop') {
        handleFiles(e)
    }
}
const getLocalImage = () => {
    if (!localFile.value) return ''
    return URL.createObjectURL(localFile.value)
}
const handleFiles = (e) => {
    let t = e.dataTransfer ? e.dataTransfer : e.target
    if (t.files.length < 1) return

    localFile.value = t.files[0]
    imageUrl.value = getLocalImage()

    let files = []
    files.push({
        id: randomId(),
        file: t.files[0]
    })
    emit('input', files)
}
const remove = (e) => {
    e.stopPropagation()
    localFile.value = null
    imageUrl.value = ''
    emit('input', [])
}

onBeforeMount(() => {
    if (props.defaultImage) {
        imageUrl.value = props.defaultImage
    }
})

const previewImgUrl = computed(() => {
    return imageUrl.value || props.defaultImage || ''
})

</script>

<style scoped>
.fd-container {
    width: 100%;
    border-radius: 2px;
    padding: 1rem;
    cursor: pointer;
    position: relative;
    height: 150px;
    display:block;
}

@media screen and (min-width: 768px) {
	.fd-container {
        height: 200px;
    }
}

.fd-container .fd-inner-container {
    width: 100%;
    height: 100%;
    padding: 1.5rem;
    border: 1px dashed var(--border);
    border-radius: 2px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    pointer-events: none;
}

.fd-container.active {
    background: var(--primary-light);
    border: 1px solid var(--primary);
}

.fd-container.active .fd-inner-container {
    border: 1px dashed var(--primary);
}

.fd-drop-icon {
    width: 30px;
    height: 30px;
}

.fd-preview {
    width: 100%;
    height: 100%;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
}

.fd-remove-btn {
    position: absolute;
    top: 15px;
    right: 15px;
    color: #fff;
    background-color: #0000005F;
    border-radius: 50%;
    font-size: 30px;
    line-height: 1;
    width: 32px;
    height: 32px;
    border: none;
}
</style>