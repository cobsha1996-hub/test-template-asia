<template>
    <div class="flex justify-center relative">
        <div v-for="p in length" class="pin-input-container" :class="(inputValue.length == p - 1 || (!inputValue && p - 1 == 0)) && isFocused ? 'focus' : ''">
            <div for="pinz" class="o-input o-number mx-2 pin-input" @click="focusStart"
            :class="(inputValue.length == p - 1 || (!inputValue && p - 1 == 0)) && isFocused ? 'focus' : ''"
            :disabled="disabled" :value="inputValue[p - 1]">{{inputValue[p - 1]}}</div>
        </div>
        <input id="pinz" type="text" v-model="inputValue" inputmode="numeric" pattern="[0-9]*" :maxlength="props.length"
            @input="handleInput" :disabled="disabled" class="o-input o-number mx-2 visually-hidden" :class="isIos ? 'isIos' : 'isNormal'"
            ref="pins" autocomplete="one-time-code" @paste="pasteHandler" 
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
const inputValue = ref('');
const isFocused = ref(false);

function iosScroll(e) {
    //ios fix
    if (isIos) {
        setTimeout(() => {
            e.target.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            })
        }, 300)
    }
}

const emit = defineEmits(['update:modelValue', 'complete'])
function handleInput(e) {

    inputValue.value = e.target.value.replace(/\D/g, '')

    const targ = e.target

    //trim more than length
    if (inputValue.value.length > props.length) {
        inputValue.value = Number(inputValue.value.slice(0, props.length));
    }
    setTimeout(() => {
        if (inputValue.value.length >= props.length) {
            targ.blur();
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
        });
    }, 100);
}

const clear = () => {
    inputValue.value = '';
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
    width: 30px;
    height: 40px;
    padding: 0.5em 0.6em;
    border-radius: 10px;
    text-align: center !important;
    border-radius: 0;
    outline: none;
    font-size: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
}

.pin-input-container {
    position: relative;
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
    0%, 49% {
        opacity: 1;
    }
    50%, 100% {
        opacity: 0;
    }
}

@media screen and (min-width: 768px) {
    .pin-input {
        width: 45px;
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
    width: 100%;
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