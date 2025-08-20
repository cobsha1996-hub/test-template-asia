<template>
    <div class="!flex o-input !p-0 items-center" :class="`${selectClass} ${isInputFocused ? 'focus' : ''} ${disabled ? 'pointer-events-none' : ''}`" ref="inputWrapper">
        <div class="flex-shrink-0 o-phone-select">
            <Select @change="(e) => emit('change', e)" :nepalLite="isNepalLite" :labelText="isNepalLite" :register="register" v-model="code" :options="codes" :formatLabel="formatLabel" :minWidth="minWidth" selectClass="!max-w-[120px] !border-none !pr-4 phone-select-bg !py-2" :label="register ? $t('mobile_number') : isNepalLite ? $t('code') : $t('phone_number')" />
        </div>
        <div class="flex-grow">
            <input v-model="number" :id="inputId" :minlength="dialMinLength" :maxlength="dialMaxLength" type="text" pattern="[0-9]*" inputmode="numeric" autocomplete="off" class="outline-none w-full phone-input-bg p-2"
                @paste="handlePaste"
                @keydown="$filterNumberInput"
                @focus="isInputFocused = true"
                @blur="isInputFocused = false"
                ref="innerInput"
                :placeholder="placeholder"
            >
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    modelValue: String,
    restrictFirstNumber: Array,
    selectClass: {
        type: String,
        default: ''
    },
    placeholder: String,
    disabled: Boolean,
    register: {
        type: Boolean,
        default: false
    },
    isLogin: Boolean,
    inputId: String,
    isShowAllCode:{
        type: Boolean,
        default: false
    }
})

const config = useRuntimeConfig()
const isNepalLite = config.public.MERCHANT == 'nepal-lite';
const code = ref('')
const number = ref('')
const dialMinLength = ref(5)
const dialMaxLength = ref(13)


const minWidth = ref(320)

const updateMinWidth = () => {
  minWidth.value = window.innerWidth < 370 ? 260 : 320
}

watch(code, (newValue, oldValue) => {
    number.value = "";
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
    
    if (newValue && newValue[0] && props.restrictFirstNumber && props.restrictFirstNumber.length > 0 && props.restrictFirstNumber.includes(newValue[0])) {
        number.value = '';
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
const emit = defineEmits(['update:modelValue','change'])
const countryStore = useCountryStore()
const codes = ref([])
const { t } = useI18n()

watch(() => props.modelValue, (newValue) => {
    number.value = newValue  ? newValue.split('-')[1] : ''
    code.value = newValue  ? newValue.split('-')[0] : ''

    if (countryStore.ready) {
        if (config.public.REGISTER_CURRENCY_LOCK && !props.isLogin) {
            let tmp = countryStore.data.map(c => ({
                icon: `${config.public.COMMON_BUCKET}flags/${c.abr.toLowerCase()}.png`,
                value: c.code,
                text: props.register ? " +" + c.code + " " + t(`country_${c.abr.toLowerCase()}`) : t(`country_${c.abr.toLowerCase()}`) + " +" + c.code,
            }))
            if(props.isShowAllCode) {
                tmp = tmp // for USD filter based on goldbet88 merchant 
            } else {
                tmp = tmp.filter(c => c.value == code.value) // default case to filter based on code value.
            }
            codes.value = tmp
        }
    }
    // added immediate FR-8823
}, {immediate: true})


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
    updateMinWidth()
    window.addEventListener("resize", updateMinWidth)
})

onBeforeUnmount(() => {
    if (!inputWrapper.value) return
    inputWrapper.value.removeEventListener('click', checkWrapperClick)
    window.removeEventListener("resize", updateMinWidth)
})

const formatLabel = (selectedOption) => {
    return '+' + selectedOption.value.replace('+', '(') // + ')'
}

const handlePaste = (event) => {
    event.preventDefault();
};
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