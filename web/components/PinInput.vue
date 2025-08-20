<template>
    <div class="flex justify-center">
        <input type="number" inputmode="numeric" v-for="p in length" :key="p" :disabled="disabled" class="o-input o-number mx-2 pin-input" autocomplete="off" @keyup="handleKeyUp" @input="handleInput" :data-index="p - 1" ref="pins" @paste="e => pasteHandler(e, p - 1)">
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

const pins = ref()

// const handleKeyUp = (e) => {
//     console.log('jkl')
//     const index = e.target.dataset.index;
//     if (e.code == 'Backspace' || e.key == 'Backspace') {
//         if (e.target.value.length < 1 && index > 0) {
//             pins.value[parseInt(index) - 1].focus()
//         }
//     }
// }
const handleKeyUp = (e) => {
    const { index } = e.target.dataset;
    const currentIndex = parseInt(index);

    if ((e.code === 'Backspace' || e.key === 'Backspace') && 
        e.target.value.length === 0 && 
        currentIndex > 0) {
        pins.value[currentIndex - 1].focus();
        pins.value[currentIndex - 1].value = null;
    }
};


const emit = defineEmits(['update:modelValue', 'complete'])
// const handleInput = (e) => {
//     const targ = e.target
//     targ.value = targ.value.trim();
//     const index = targ.dataset.index;
//     if (targ.value.length > 1) {
//         if (index < pins.value.length - 1) {
//             var lastC = targ.value.charAt(targ.value.length - 1);
//             targ.value = targ.value.charAt(0);
//             pins.value[parseInt(index) + 1].value = lastC;
//             pins.value[parseInt(index) + 1].focus();
//         }
//         else {
//             targ.value = targ.value.charAt(targ.value.length - 1);
//         }
//     }
//     setTimeout(() => {
//         let temp = ''
//         for (let n = 0; n < pins.value.length; n++) {
//             temp += pins.value[n].value;
//         }
//         if (targ.value.length > 0) {
//             if (index < pins.value.length - 1) {
//                 pins.value[parseInt(index) + 1].focus();
//             }
//             if (temp.length >= props.length) {
//                 targ.blur();
//                 emit('complete', temp)
//             }
//         }
//         else if (index > 0) {
//             pins.value[parseInt(index) - 1].focus();
//         }
//         emit('update:modelValue', temp)
//     }, 50)
// }

const handleInput = (e) => {
    const target = e.target;
    const { index } = target.dataset;
    const currentIndex = parseInt(index);
    const maxIndex = pins.value.length - 1;

    // Clean input and handle multi-character paste
    target.value = target.value.trim();
    
    if (target.value.length > 1) {
        const lastChar = target.value.slice(-1);
        target.value = target.value[0]; // Keep only first character
        
        if (currentIndex < maxIndex) {
            pins.value[currentIndex + 1].value = lastChar;
            pins.value[currentIndex + 1].focus();
        }
    }

    // Process the input after a slight delay
    setTimeout(() => {
        const code = pins.value.reduce((acc, pin) => acc + pin.value, '');
        
        // Move focus appropriately
        if (target.value.length > 0) {
            if (currentIndex < maxIndex) {
                pins.value[currentIndex + 1].focus();
            }
            
            if (code.length >= props.length) {
                target.blur();
                emit('complete', code);
            }
        } else if (currentIndex > 0) {
            pins.value[currentIndex - 1].focus();
        }

        emit('update:modelValue', code);
    }, 50);
};

const focusStart = () => {
    pins.value[0].focus()
}

const clear = () => {
    for (let i = 0; i < pins.value.length; i++) {
        pins.value[i].value = ''
    }
}

defineExpose({focusStart, clear})

const pasteHandler = (event, index) => {
    // temporary remove paste handler
    /* if (index != 0) return
    let copiedContent = (event.clipboardData || window.clipboardData).getData("text");
    if (!copiedContent) return
    let contentToBePasted = copiedContent.substring(0, 6)
    let regex = new RegExp(/\d{6}/g)
    if (!regex.test(contentToBePasted)) return
    for (let i = 0; i < contentToBePasted.length; i++) {
        pins.value[i].value = contentToBePasted[i]
    } */
}
</script>

<style scoped>
.pin-input {
    width: 30px;
    height: 40px;
    padding: 0.5em 0.6em;
    border-radius: 10px;
    text-align: center !important;
    /* background: #D6D6D6; */
    border-radius: 0;
    /* border: 2px solid #D6D6D6; */
    outline: none;
    font-size: 16px;
}

@media screen and (min-width: 768px) {
    .pin-input {
        width: 45px;
        height: 50px;
        padding: var(--o-padding);
    }
}

</style>