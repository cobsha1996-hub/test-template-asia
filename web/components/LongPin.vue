<template>
    <div ref="pinContainer" class="flex items-center gap-2">
        <input @input="handleInput" autocomplete="off" @keyup="handleKeyUp" data-index="1" type="text" pattern="[0-9]*" inputmode="numeric" :disabled="disabled" class="!w-full md:!w-[4.25em] o-input !text-sm md:!text-base">
        <span>-</span>
        <input @input="handleInput" autocomplete="off" @keyup="handleKeyUp" data-index="2" type="text" pattern="[0-9]*" inputmode="numeric" :disabled="disabled" class="!w-full md:!w-[4.25em] o-input !text-sm md:!text-base">
        <span>-</span>
        <input @input="handleInput" autocomplete="off" @keyup="handleKeyUp" data-index="3" type="text" pattern="[0-9]*" inputmode="numeric" :disabled="disabled" class="!w-full md:!w-[4.25em] o-input !text-sm md:!text-base">
        <span>-</span>
        <input @input="handleInput" autocomplete="off" @keyup="handleKeyUp" data-index="4" type="text" pattern="[0-9]*" inputmode="numeric" :disabled="disabled" class="!w-full md:!w-[4.25em] o-input !text-sm md:!text-base">
    </div>
</template>

<script setup>
const props = defineProps({
    disabled: Boolean,
    modelValue: {
        type: String,
        required: true
    }
})

const emit = defineEmits(['update:modelValue', 'complete'])

const pinContainer = ref()

const handleInput = (e) => {
    const targ = e.target
    targ.value = targ.value.trim();
    targ.value = targ.value.replace(/\D/g, '')

    const index = targ.dataset.index;
    const pins = pinContainer.value.querySelectorAll('input')
    if (targ.value.length > 3) {
        const last4C = targ.value.substr(targ.value.length - 4);
        if (index < pins.length) {
            targ.value = last4C;
            pins[parseInt(index)].focus();
        }
        else {
            targ.value = last4C
            targ.blur();
            // emitValue()
        }
    }
    emitValue()
   /*  setTimeout(() => {
        let temp = ''
        for (let n = 0; n < pins.value.length; n++) {
            temp += pins.value[n].value;
        }
        if (targ.value.length > 3 ) {
            if (index < pins.value.length - 1) {
                pins[parseInt(index) + 1].focus();
            }
            if (temp.length >= props.length) {
                targ.blur();
                emit('complete', temp)
            }
        }
        else if (index > 0) {
            pins[parseInt(index) - 1].focus();
        }
        emit('update:modelValue', temp)
    }, 50) */
}

const handleKeyUp = (e) => {
    const index = e.target.dataset.index;
    if (e.code == 'Backspace' || e.key == 'Backspace') {
        if (e.target.value.length < 1 && index > 1) {
            const pin = pinContainer.value.querySelector(`input[data-index="${index - 1}"]`)
            pin.focus()
        }
    }
}

const emitValue = () => {
    const pins = pinContainer.value.querySelectorAll('input')
    let fullVal = ''
    pins.forEach(p => {
        fullVal += p.value
    })
    if (fullVal.length < 10) {
        fullVal = ''
    }
    emit('update:modelValue', fullVal)
}
</script>