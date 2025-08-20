<template>
    <div class="flex mt-2 w-full gap-2">
        <div v-for="p in length" :key="p" class="pin-input-container"
            :class="(inputValue.length == p - 1 || (!inputValue && p - 1 == 0)) && isFocused ? 'focus' : ''">
            <div class="o-input o-number pin-input" @click="focusStart"
                :class="(inputValue.length == p - 1 || (!inputValue && p - 1 == 0)) && isFocused ? 'focus' : ''"
                :disabled="disabled">
                <!-- Show dot instead of number -->
                <span v-if="inputValue[p - 1]" class="circle-dot"></span>
            </div>
        </div>

        <input id="pinz" type="text" v-model="inputValue" inputmode="numeric" pattern="[0-9]*" :maxlength="props.length"
            @input="handleInput" :disabled="disabled" class="o-input o-number visually-hidden"
            :class="isIos ? 'isIos' : 'isNormal'" ref="pins" autocomplete="one-time-code" @paste="pasteHandler"
            @focus="isFocused = true;" @blur="isFocused = false" />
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

const config = useRuntimeConfig()
const { isIos } = useDevice()
const pins = ref()
const inputValue = ref('')
const isFocused = ref(false)

const emit = defineEmits(['update:modelValue', 'complete'])

function handleInput(e) {
    inputValue.value = e.target.value.replace(/\D/g, '')

    const targ = e.target

    if (inputValue.value.length > props.length) {
        inputValue.value = inputValue.value.slice(0, props.length)
    }

    setTimeout(() => {
        if (inputValue.value.length >= props.length) {
            targ.blur()
            emit('complete', inputValue.value)
        }
        emit('update:modelValue', inputValue.value)
    }, 50)
}

const focusStart = () => {
    pins.value.focus()
    setTimeout(() => {
        pins.value.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        })
    }, 100)
}

const clear = () => {
    inputValue.value = ''
}

const pasteHandler = (event) => {
    const pastedText = event.clipboardData.getData('text')
    const isNumber = !isNaN(pastedText) && pastedText.trim() !== ''

    if (!isNumber) {
        event.preventDefault()
        inputValue.value = ''
    }
}

defineExpose({ focusStart, clear })
</script>

<style scoped>
.pin-input {
    width: 100%;
    height: 50px;
    padding: 0.5em 0.6em;
    border-radius: 10px;
    text-align: center !important;
    font-size: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.pin-input-container {
    flex: 1;
    position: relative;
}

.circle-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: #fff;
    display: inline-block;
}

.pin-input-container.focus::after {
    content: "|";
    font-size: 16px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    animation: blinkingAnimation 1.2s infinite linear;
}

@keyframes blinkingAnimation {

    0%,
    49% {
        opacity: 1;
    }

    50%,
    100% {
        opacity: 0;
    }
}

@media (min-width: 768px) {
    .pin-input-container {
        flex: unset;
    }

    .pin-input {
        width: 50px;
        height: 50px;
        padding: var(--o-padding);
    }
}

.isNormal.visually-hidden {
    position: absolute;
    width: 1px;
    margin: 0px;
    padding: 0;
    border: 0;
    font-size: 16px;
    min-height: 44px;
    color: transparent;
    background: transparent;
    caret-color: transparent;
    user-select: none;
    -webkit-user-select: none;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
}

.isIos.visually-hidden {
    position: absolute;
    width: unset;
    margin: 0px;
    padding: 0;
    border: 0;
    font-size: 16px;
    min-height: 44px;
    color: transparent;
    background: transparent;
    caret-color: transparent;
    user-select: text;
    -webkit-user-select: text;
    pointer-events: none;
}
</style>
