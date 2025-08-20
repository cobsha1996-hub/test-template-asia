<template>
    <div class="o-input-wrapper o-phone-wrapper" :class="{'left': icon == 'left'}">
        <div class="o-icon left-[10px]" v-if="icon == 'left'">
            <svg class="phone-svg" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 11.613 20">
                <g transform="translate(-221.406)">
                    <path d="M230.438,0h-6.451a2.583,2.583,0,0,0-2.581,2.581V17.419A2.583,2.583,0,0,0,223.987,20h6.452a2.583,2.583,0,0,0,2.581-2.581V2.581A2.583,2.583,0,0,0,230.438,0h0Zm-8.387,3.226h10.323V15.484H222.051ZM223.987.645h6.451a1.937,1.937,0,0,1,1.936,1.936H222.051A1.937,1.937,0,0,1,223.987.645h0Zm6.452,18.712h-6.451a1.937,1.937,0,0,1-1.936-1.936V16.129h10.323v1.29a1.937,1.937,0,0,1-1.936,1.937h0Z" fill="currentcolor"/>
                    <path d="M470.043,858.61a.968.968,0,1,0,.968.968h0a.968.968,0,0,0-.968-.968Zm0,1.29a.324.324,0,1,1,.324-.324h0a.324.324,0,0,1-.324.324Z" transform="translate(-242.83 -841.836)" fill="currentcolor"/>
                    <path d="M453.083,65.939h-1.934l-.035,0a.324.324,0,0,0,0,.649l.036,0h1.934a.324.324,0,0,0,0-.645h0Z" transform="translate(-224.903 -64.649)" fill="currentcolor"/>
                </g>
            </svg>
        </div>
        <div class="!flex !p-0 items-center" :class="`${selectClass} ${isInputFocused ? 'focus' : ''} ${disabled ? 'pointer-events-none' : ''}`" ref="inputWrapper">
            <div class="flex-shrink-0 o-phone-select" v-if="!countryHide">
                <Select v-model="code" @change="(e) => emit('change', e)" :customIcon="customIcon" :requiredField="requiredField" :disabled="countryDisabled" :options="codes" :formatLabel="formatLabel" :minWidth="minWidth" selectClass="!max-w-[120px] !border-none !pr-4 o-phone !py-2 k-select" :label="$t('phone_number')" />
            </div>
            <div class="flex-grow">
                <input v-model="number" :minlength="dialMinLength" :maxlength="dialMaxLength" type="text" :inputmode="inputMode" autocomplete="off"
                    class="outline-none w-full o-phone p-2 o-input auth-input"
                    :class="inputClass"
                    @keydown="$filterNumberInput"
                    @focus="isInputFocused = true"
                    @blur="isInputFocused = false"
                    ref="innerInput"
                    :placeholder="placeholder"
                    @paste="e => e.preventDefault()">
            </div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { t } = useI18n()
const code = ref('')
const number = ref('')
const dashboardStore = useDashboardStore()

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

const minWidth = ref(320)

const updateMinWidth = () => {
  minWidth.value = window.innerWidth < 370 ? 260 : 320
}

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
        dialMaxLength.value = (parseInt(country.mobileno_length_max) + (showhyphen.value ? 2 : 0)) || 12
    }
}

watch(number, (newValue, oldValue) => {
    if (/\s/g.test(newValue)) {
        number.value = number.value.replace(/\s/g, '')
        return
    }

    //do not allow zero at front - only for +880. 
    if(!['jw8','wic11','aw8','jaya11','ime88','khalti88','nex8v2'].includes(config.public.MERCHANT)) {
        if ((props.nonZeroCode.includes(code.value)) && newValue.startsWith('0')) {
            number.value = newValue.substring(1)
        }
    }

    if(['jaya11','ime88','khalti88','nex8v2'].includes(config.public.MERCHANT)) {
        if ((props.nonZeroCode.includes(code.value))) {
            // do nothing
        } else if (!newValue.startsWith('0') && newValue.length == 1 ) {
            // do nothing
        }
    }

   if (['aw8','jw8','wic11'].includes(config.public.MERCHANT)) {
        if ((props.nonZeroCode.includes(code.value))) {
            // do nothing
        } else if (!newValue.startsWith('0') && newValue.length == 1 ) {
            number.value = `0${number.value}`
        }
    } else {
        if (props.zeroCode.includes(code.value) && !newValue.startsWith('0') && newValue.length == 1) {
            number.value = `0${number.value}`
        }
    }

    if (props.isSpeedAuReg && newValue.length == 1) {
        number.value = `614-${newValue}`
    }

    if (props.isSpeedAuReg && newValue.length == 2) {
        number.value = ''
    }

    if (oldValue.endsWith('-') && newValue.length < oldValue.length) {
        number.value = number.value.substring(0, number.value.length - 1)
    }

    if (number.value.length > 12 && showhyphen.value) {
        var clearNumber = number.value.replaceAll('-', '');
        var getFirst = clearNumber.substring(0, 3);
        var getMiddle = clearNumber.substring(3, 7);
        var getLast = clearNumber.substring(7);
        var combineNumber = `${getFirst}-${getMiddle}-${getLast}`
  
        number.value = combineNumber;
    } else if (number.value.length > 7 && showhyphen.value) {
        var clearNumber = number.value.replaceAll('-', '');
        var getFirst = clearNumber.substring(0, 3);
        var getMiddle = clearNumber.substring(3, 6);
        var getLast = clearNumber.substring(6);
        var combineNumber = `${getFirst}-${getMiddle}-${getLast}`
        number.value = combineNumber;
    } else {
        if(showhyphen.value){
            if (number.value.length == 3 || number.value.length == 7) {
                number.value = `${number.value}-`
            }
        }
    }
    
    updateValue()
})

const updateValue = () => {
    var combineNumber = "";
    var num = props.removeFirstDigit ? `${number.value.slice(1)}` : `${number.value}`;
    if (props.removeCode) {
        combineNumber = `${num}`;
    } else {
        combineNumber = `${code.value}-${num}`;
    }
    emit('update:modelValue', combineNumber)
}

const emit = defineEmits(['update:modelValue', 'change'])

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
    },
    removeFirstDigit: Boolean,
    removeCode: {
        default: false,
        type: Boolean
    },
    isSpeedAuReg: Boolean,
    inputClass: {
        type: String,
        default: ''
    },
    customIcon: {
        type: String,
        default: ''
    },
    zeroCode: {
        type: Array,
        default: ['60']
    },
    nonZeroCode: {
        type: Array,
        default: ['61', '63', '880']
    },
    requiredField: Boolean,
    isMYR: Boolean,
    currencyFilter: {
        type: String,
        default: ''
    },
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
        let tmp;
        if (props?.isMYR) {
            tmp = countryStore.data.filter(item => item.currency === 'MYR').map(item => (
                {
                    icon: `${config.public.COMMON_BUCKET}flags/${item?.abr.toLowerCase()}.png`,
                    value: item?.code,
                    text: t(`country_${item?.abr.toLowerCase()}`) + " +" + item?.code,
                    currency: item?.currency,
                }
            ));
        } else if (props?.currencyFilter === 'SGD') {
            tmp = countryStore.data.filter(item => item.currency === 'SGD').map(item => (
                {
                    icon: `${config.public.COMMON_BUCKET}flags/${item?.abr.toLowerCase()}.png`,
                    value: item?.code,
                    text: t(`country_${item?.abr.toLowerCase()}`) + " +" + item?.code,
                    currency: item?.currency,
                }
            ));
        } else{
            tmp = countryStore.data.map(c => (
            {
                // id: c.code,
                icon: `${config.public.COMMON_BUCKET}flags/${c.abr.toLowerCase()}.png`,
                // icon: c.url,
                value: c.code,
                text: t(`country_${c.abr.toLowerCase()}`) + " +" + c.code,
                currency: c.currency,
                // iso: c.iso,
            }))
        }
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

const showhyphen = computed(() =>{
    if(['jw8','wic11','aw8','jaya11','nex8v2','ime88','khalti88'].includes(config.public.MERCHANT)){
        return false
    }
    return true
})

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