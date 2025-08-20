<template>
    <div class="pin-wrapper" @click="focusStart">
        <input
            ref="hiddenInput"
            type="text"
            inputmode="numeric"
            autocomplete="one-time-code"
            maxlength="6"
            v-model="inputValue"
            @input="onInput"
            class="hidden-input"
            autocapitalize="off"
            autocorrect="off"
            spellcheck="false"
        />
        <div id="pinbox" class="pin-box" v-for="(char, index) in displayDigits" :key="index">
            {{ char }}
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    modelValue: String,
    length: Number,
    disabled: {
        type: Boolean,
        default: false
    }
})

const emit = defineEmits(['update:modelValue', 'complete'])

const hiddenInput = ref()
const inputValue = ref('');

const displayDigits = computed(() => {
    return Array.from({ length: props.length }, (_, i) => inputValue.value[i] || '');
})

const focusStart = () => {
    hiddenInput.value.focus();
    // sometimes helps on iOS
    setTimeout(() => {
        hiddenInput.value.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
}

const clear = () => {
    inputValue.value = '';
    emit('update:modelValue', '');
}

const onInput = () => {
    emit('update:modelValue', inputValue.value)
    if (inputValue.value.length === props.length) {
        verifyCode(inputValue.value);
    }
}

const verifyCode = (vrfdCode) => {
    console.log('Verifying:', vrfdCode);
    // Call API here
}

defineExpose({
    focusStart,
    clear
})
</script>

<style scoped>
.pin-wrapper {
    display: flex;
    gap: 8px;
    cursor: text;
    justify-content: center;
}
.hidden-input {
    position: absolute;
    left: -9999px; /* Move off screen but not hidden */
    width: 1px;
    height: 1px;
    border: none;
    background: transparent;
    color: transparent;
}
.pin-box {
    width: 40px;
    height: 50px;
    border: 2px solid #ccc;
    font-size: 24px;
    text-align: center;
    line-height: 50px;
    border-radius: 6px;
}
</style>