<template>
    <div class="pt-[60px] z-[2] relative">
        <div ref="submitFooter" class="bg-m-submit-footer fixed p-2 flex-shrink-0 bottom-0" :class="config.public?.IS_LITE_MODE ? 'lite-mode-container' : 'w-full left-0'">
            <button v-if="!loading" @click="handleSubmit" class="merchant_text_color text-sm py-3 bg-main mx-auto rounded block uppercase shining slow" :disabled="disabled" :class="[{'opacity-70' : disabled}, ctaClass]" style="width:200px;">{{ $t(cta) }}</button>
            <Spinner v-else />
        </div>
    </div>
</template>

<script setup>
const mainStore = useMainStore()
const config = useRuntimeConfig()
const props = defineProps({
    cta: {
        type: String,
        default: 'submit'
    },
    ctaClass: {
        type: String,
        default: ''
    },
    loading: Boolean,
    disabled: Boolean
})
const emit = defineEmits(['submit'])

const handleSubmit = () => {
    emit('submit')
}

const submitFooter = ref();
const getSubmitFooter = computed(() => {
    if (submitFooter.value) {
        return true;
    }
    return false;
})

watch(() => getSubmitFooter.value, (isTrue) => {
    if (isTrue) {
        mainStore.submitFooterHeight = submitFooter.value.clientHeight;
    }
})
</script>