<template>
    <div class="o-input-wrapper o-phone-wrapper" :class="{'left': icon == 'left'}">
        <div class="o-icon left" v-if="icon == 'left'"><i class="icon-Mobile"></i></div>
        <div class="!flex o-input !p-0 items-center" :class="`${selectClass} ${isInputFocused ? 'focus' : ''} ${disabled ? 'pointer-events-none' : ''}`" ref="inputWrapper">
            <div class="flex-shrink-0 o-phone-select" v-if="!countryHide">
                <Select v-model="code" :disabled="countryDisabled" :options="codes" :formatLabel="formatLabel" :minWidth="320" selectClass="!max-w-[120px] !border-none !pr-4 o-phone !py-2" :label="$t('phone_number')" />
            </div>
            <div class="flex-grow">
                <input v-model="number" :minlength="dialMinLength" :maxlength="dialMaxLength" type="text" :inputmode="inputMode" autocomplete="off"
                    class="outline-none w-full o-phone p-2"
                    @keydown="$filterNumberInput"
                    @focus="isInputFocused = true"
                    @blur="isInputFocused = false"
                    ref="innerInput"
                    :placeholder="placeholder"
                    @paste="e => e.preventDefault()"
                >
            </div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { t } = useI18n()
const code = ref('')
const number = ref('')

const insertNumber = (n) => {
    if (number.value.length >= dialMaxLength.value) return
    number.value += `${n}`
}
const removeNumber = () => {
    number.value = number.value.slice(0, number.value.length - 1)
}
const focus = () => {
    innerInput.value.focus()
    innerInput.value.click()
}
defineExpose({insertNumber,removeNumber,focus})

const dialMinLength = ref(5)
const dialMaxLength = ref(13)

watch(code, (newValue, oldValue) => {
    if (oldValue) {
        updateValue()
    }
    setDialLength()
})

const setDialLength = () => {
    const country = countryStore.data.find(c => c.code == code.value)
    if (country) {
        dialMinLength.value = parseInt(country.mobileno_length_min) || 5
        dialMaxLength.value = (parseInt(country.mobileno_length_max) + 2) || 12
    }
}

watch(number, (newValue, oldValue) => {
    if (/\s/g.test(newValue)) {
        number.value = number.value.replace(/\s/g, '')
        return
    }

    // do not allow stupid zero at front - only for +880. 
    if ((code.value == '880' || code.value == '63') && newValue.startsWith('0')) {
        number.value = newValue.substring(1)
    }

    if (code.value == '66' && !newValue.startsWith('0') && newValue.length == 1) {
        number.value = `0${number.value}`
    }

    if (oldValue.endsWith('-') && newValue.length < oldValue.length) {
        number.value = number.value.substring(0, number.value.length - 1)
    }

    if (number.value.length == 3 || number.value.length == 7) {
        number.value = `${number.value}-`
    }

    updateValue()
})

const updateValue = () => {
    var combineNumber = `${code.value}-${number.value}`;
    emit('update:modelValue', combineNumber)
}

const emit = defineEmits(['update:modelValue'])

const props = defineProps({
    modelValue: String,
    selectClass: {
        type: String,
        default: ''
    },
    placeholder: String,
    disabled: Boolean,
    countryDisabled: Boolean,
    countryHide: {
        default: false,
        type: Boolean
    },
    selectedCurrency: Object,
    icon: String,
    inputMode: {
        default: 'numeric',
        type: String        
    }
})

watch(() => props.modelValue, (newValue) => {
    // number.value = newValue  ? newValue.split('-')[1] : ''
    code.value = newValue  ? newValue.split('-')[0] : ''
})

onMounted(() => {
    if (props.modelValue) {
        const numberSection = props.modelValue.split('-')
        if (numberSection.length > 0) {
            code.value = numberSection[0]
        }
        
        if (numberSection.length > 1) {
            let displayNumbers = ''
            for (let i = 1; i < numberSection.length; i++) {
                displayNumbers += `${numberSection[i]}-`
            }
            displayNumbers = displayNumbers.substring(0, displayNumbers.length - 1)
            number.value = displayNumbers
        }
    }
})

const countryStore = useCountryStore()
const codes = ref([])
watch(() => countryStore.ready, (v) => {
    if (v) {
        let tmp = countryStore.data.map(c => ({
            // id: c.code,
            icon: `${config.public.COMMON_BUCKET}flags/${c.abr.toLowerCase()}.png`,
            // icon: c.url,
            value: c.code,
            text: t(`country_${c.abr.toLowerCase() == 'hk' ? 'hk_china' : c.abr.toLowerCase()}`) + " +" + c.code,
            currency: c.currency,
            // iso: c.iso,
        }))
        codes.value = tmp
        if (props.selectedCurrency) {
            var getCurrency = tmp.find(obj => obj.currency == props.selectedCurrency.text);
            if (getCurrency) {
                code.value = getCurrency.value;
            } else {
                code.value = tmp[0].value;
            }
        } else {
            code.value = tmp[0].value;
        }
        
    }
}, {immediate: true})

const isInputFocused = ref(false)
const inputWrapper = ref()
const innerInput = ref()
const checkWrapperClick = (e) => {
    if (e.target == inputWrapper.value) {
        innerInput.value.focus()
    }

}

onMounted(() => {
    number.value = "";
    inputWrapper.value.addEventListener('click', checkWrapperClick)
})

onBeforeUnmount(() => {
    if (!inputWrapper.value) return
    inputWrapper.value.removeEventListener('click', checkWrapperClick)
})


const formatLabel = (selectedOption) => {
    return '+' + selectedOption.value.replace('+', '(') // + ')'
}
</script>

<style scoped>
.o-phone-select :deep(.o-select-container .o-icon.right) {
    right: 0.25rem;
}
.o-phone-select :deep(.o-select-container .o-icon.right .o-select-arrow) {
    width: 8px;
}

.o-phone-select :deep(.o-select-value-label .o-select-value-label-img-container) {
    margin-right: 0.5em;
    clip-path: circle(50% at 50% 50%);
}

/* .o-phone-select :deep(.o-select-value-label img) {
    transform: scale(2);
    margin: auto;
    display: block;
} */
</style>