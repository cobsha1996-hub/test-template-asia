<template>
    <div class="!flex items-center" :class="`${selectClass} ${isInputFocused || toggleDropdownFlag ? 'focus' : ''} ${toggleDropdownFlag ? 'selectFocus' : ''} ${disabled ? 'pointer-events-none' : ''}`" ref="inputWrapper">
        <div v-if="inputWrapper" class="flex-shrink-0 me-2">
            <PhoneInputMobileViewSelect search :register="register" v-model="code" :options="codes" :formatLabel="formatLabel" :minWidth="inputWrapper.clientWidth" @toggleDropdown="toggleDropdown" :class="`${inputClass}`" :selectClass="`${selectClass} reg-phone`" selectClass="!max-w-[120px] !border-none !pr-4 phone-select-bg" dropdownClass="phone_input_dropdown_border" />
        </div>
        <input v-model="number" :minlength="dialMinLength" :maxlength="dialMaxLength" type="text" pattern="[0-9]*" inputmode="numeric" autocomplete="off" :class="`${inputClass} ${textClass}`" class="flex-grow o-phone-input o-input login-select-currency-bg !text-md w-full !rounded-md !overflow-hidden"
            @keydown="$filterNumberInput"
            @focus="isInputFocused = true"
            @blur="isInputFocused = false"
            ref="innerInput"
            :placeholder="placeholder"
        >
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const code = ref('')
const number = ref('')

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
        dialMaxLength.value = parseInt(country.mobileno_length_max) || 13
    }
}

watch(number, (newValue) => {
    if (/\s/g.test(newValue)) {
        number.value = number.value.replace(/\s/g, '')
        return
    }

    //do not allow stupid zero at front - only for +880.
    if ((code.value == '880' || code.value == '63' || code.value == '66') && newValue.startsWith('0')) {
        number.value = newValue.substring(1)
    }
    updateValue()
})

const updateValue = () => {
    emit('update:modelValue', `${code.value}-${number.value}`)
}

const emit = defineEmits(['update:modelValue'])

const props = defineProps({
    modelValue: String,
    inputClass: {
        type: String,
        default: ''
    },
    selectClass: {
        type: String,
        default: ''
    },
    textClass: {
        type: String,
        default: ''
    },
    placeholder: String,
    disabled: Boolean,
    register: {
        type: Boolean,
        default: false
    }
})

watch(() => props.modelValue, (newValue) => {
    number.value = newValue  ? newValue.split('-')[1] : ''
    code.value = newValue  ? newValue.split('-')[0] : ''
})

const countryStore = useCountryStore()
const codes = ref([])
const { t } = useI18n()

watch(() => countryStore.ready, (v) => {
    if (v) {
        let tmp = countryStore.data.map(c => ({
            // id: c.code,
            icon: `${config.public.COMMON_BUCKET}flags/${c.abr.toLowerCase()}.png`,
            // icon: c.url,
            value: c.code,
            text: props.register ? " +" + c.code + " " + t(`country_${c.abr.toLowerCase()}`) : t(`country_${c.abr.toLowerCase()}`) + " +" + c.code,
            // iso: c.iso,
        }))
        codes.value = tmp
        code.value = tmp[0].value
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
    inputWrapper.value.addEventListener('click', checkWrapperClick)
})

onBeforeUnmount(() => {
    if (!inputWrapper.value) return
    inputWrapper.value.removeEventListener('click', checkWrapperClick)
})


const formatLabel = (selectedOption) => {
    return '+' + selectedOption.value.replace('+', '(') // + ')'
}

const toggleDropdownFlag = ref(false);
const toggleDropdown = (e) => {
    toggleDropdownFlag.value = e;
}
</script>

<style scoped>
.o-phone-select {
    border: var(--o-border-width) solid var(--o-border-color);
    border-radius: var(--o-border-radius);
}

.o-phone-input {
    border: var(--o-border-width) solid var(--o-border-color);
    border-radius: var(--o-border-radius);
}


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