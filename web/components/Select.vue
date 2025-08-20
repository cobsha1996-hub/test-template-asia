<template>
    <div>
        <div class="o-input-wrapper right o-select-container" @click="toggle" ref="select" :class="{open: open, 'cursor-pointer' : !disabled}">
            <div class="o-input right" :class="`${selectClass} ${ disabled ? 'disabled' : '' }`">
                <div v-show="search && open">
                    <input type="text" class="o-select-lg-input select-search-input" ref="lgSearchInput" v-model="searchVal" placeholder="Search" @input="searchApi">
                </div>
                <div v-show="!search || !open">
                    <div v-if="!multiple">
                        <div v-if="selectedOption" class="o-select-value-label">
                            <div v-if="customIcon" class="o-select-value-label-icon-container">
                                <i :class="`icon-${customIcon}`">
                                    <span v-if="requiredField" class="star-danger">*</span>
                                </i>
                            </div>
                            <div v-else-if="selectedOption.icon" class="o-select-value-label-img-container">
                                <img :src="selectedOption.icon+'?v=1'">
                            </div>
                            <span v-if="selectedOption && !labelText" :class="isMobile ? 'mobile-code-font' : ''">{{formatLabel ? formatLabel(selectedOption) : unref(selectedOption.text)}}</span>
                            <div v-else class="border-l pl-[0.85em]">
                                <div class="text-[12px] text-center leading-[10px] text-text-light" v-if="label">{{label}}</div>
                                <span v-if="selectedOption">{{formatLabel ? formatLabel(selectedOption) : unref(selectedOption.text)}}</span>
                            </div>
                        </div>
                        <div v-else>&nbsp;</div>
                    </div>
                    <div v-else>
                        <div v-if="multiple && allSelected" class="o-select-pills-wrapper">
                            <div class="o-select-pill">
                                <div class="leading-[16px]">{{ $t('all') }}</div>
                                <span v-show="!disabled" class="" @click="removeALL">
                                    <svg class="w-[7px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22.616 22.616"><path d="m0 18.503 4.116 4.113 7.192-7.195 7.195 7.195 4.113-4.113-7.195-7.195 7.195-7.192L18.503.003l-7.195 7.195L4.116 0 0 4.116l7.195 7.195Z" fill="var(--text-base)"></path></svg>
                                </span>
                            </div>
                        </div>
                        <div v-else-if="multiple && modelValue?.length > 0 && !allSelected" class="o-select-pills-wrapper">
                            <div class="o-select-pill" v-for="o in modelValue" :key="o">
                                <div class="leading-[16px]">{{ labelValue ? o : (unref(optionsMap[o]) || '') }}</div>
                                <span v-show="!disabled" class=""
                                    @click="removeSelectedOption(o)">
                                    <svg class="w-[6px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22.616 22.616"><path d="m0 18.503 4.116 4.113 7.192-7.195 7.195 7.195 4.113-4.113-7.195-7.195 7.195-7.192L18.503.003l-7.195 7.195L4.116 0 0 4.116l7.195 7.195Z" fill="var(--text-base)"></path></svg>
                                </span>
                            </div>
                        </div>
                        <div v-else>
                            <div class="multiple_select_text">{{ placeholder ? (placeholder) : $t('select') }}</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="o-icon right" :class="`${ disabled ? 'disabled' : '' }`">
                <svg class="o-select-arrow" xmlns="http://www.w3.org/2000/svg" width="10" viewBox="0 0 16 9">
                    <path id="Arrow" d="M8,0l8,9H0Z" transform="translate(16 9) rotate(180)" fill="#8c8c8c"/>
                </svg>
            </div>
        </div>
        <ClientOnly>
            <OptionsWrapper :open="open" :el="select" :width="minWidth" @close="open=false" :wrapperClass="dropdownClass" :search="search" :nepalLite="props.nepalLite" :dropdownOnly="dropDownOrModal" :selectDropdownClass="props.selectDropdownClass">              
                <div v-if="isMobile && props.nepalLite" class="relative flex items-center gap-2 p-2 bg-primary text-white">
                    <div @click="open=false" class="svg-arrow-bg w-[30px] h-[30px] rounded grid place-content-center">
                        <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" height="15px" width="15px" xmlns="http://www.w3.org/2000/svg"><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l128 128c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 288 480 288c17.7 0 32-14.3 32-32s-14.3-32-32-32l-370.7 0 73.4-73.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-128 128z"></path></svg>
                    </div>
                    <div v-if="label" class="font-bold uppercase">{{ label }}</div>
                </div>
                <div v-else class="o-select-label-container">
                    <div>
                        <div v-if="label">{{label}}</div>
                    </div>
                    <button class="o-select-close btn-size-32" @click="open=false">
                        <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-close"></Icon>
		                <span v-else>&times;</span>
                    </button>
                </div>
                <div v-if="search || searchIcon" class="o-select-search-container">
                    <div v-if="searchIcon" class="relative">
                        <svg class="w-[18px] absolute left-3 top-4" viewBox="0 0 512 512" focusable="false"><path d="M505 443L405 343c-4-4-10-7-17-7h-16a208 208 0 10-36 36v16c0 7 3 13 7 17l100 100c9 9 24 9 34 0l28-28c9-10 9-25 0-34zM208 336a128 128 0 110-256 128 128 0 010 256z" fill="#757575"></path></svg>
                        <div class="absolute left-10 top-1/2 -translate-y-1/2 w-[1px] h-[70%] bg-[var(--line)]"></div>
                        <input type="text" v-model="searchVal" class="o-input !py-3 !pl-14" placeholder="Search" @input="searchApi"/>
                    </div>
                    <input v-else type="text" v-model="searchVal" class="o-input" placeholder="Search" @input="searchApi"/>
                </div>
                <div class="o-select-options-container content-scrollbar">
                    <div class="o-select-body" :class="{multiple: multiple}">
                        <div v-if="multiple && filteredOption?.length>1 && all && limit == 0" class="o-select-option" :class="{ selected: allSelected }" @click="toggleAll">
                            <div class="o-checkbox" :class="{ checked: allSelected }"></div>
                            <span>{{ $t('all') }} </span>
                        </div>
                        <div v-if="multiple && limit != 0 && modelValue.length === limit" class="o-select-option">
                            <div class="o-checkbox"></div>
                            <span>{{ $t('you_can_only_select_items', { n: limit }) }} </span>
                        </div>
                        <div v-else ref="selectedOpt" v-for="o in filteredOption" :key="o.id ? o.id : o.value" class="o-select-option" :class="{ selected: isSelected(o.value) }" @click="selectOption(o)">
                            <div v-if="multiple" class="o-checkbox" :class="{ 'checked': isSelected(o.value), 'disabled' : modelValue.length == limit }"></div>
                            <img v-if="!register && o.icon" :src="o.icon+'?v=1'" />
                            <span :data-slug="o.value" :class="isCapitalize ? 'capitalize' : ''">{{ unref(o.text) }}</span>
                        </div>
                        <div v-if="filteredOption.length == 0" class="o-select-option text-center">{{ $t('no_record') }}</div>
                    </div>
                </div>
            </OptionsWrapper>
        </ClientOnly>
    </div>
</template>

<script setup>
const props = defineProps({
    options: {
        type: Array,
        required: true
    },
    modelValue: {
        type: [Number, String, Array],
        required: true
    },
    multiple: Boolean,
    search: Boolean,
    searchIcon: Boolean,
    minWidth: Number,
    labelValue: Boolean,
    labelText: Boolean,
    formatLabel: Function,
    label: String,
    selectClass: String,
    dropdownClass: String,
    api: Boolean,
    disabled: Boolean,
    nepalLite: {
        type: Boolean,
        default: false
    },
    allSelect: Boolean,
    register: {
        type: Boolean,
        default: false
    },
    all: {
        typeof: Boolean,
        default: true
    },
    placeholder: String,
    isCapitalize: {
        typeof: Boolean,
        default: false
    },
    limit: {
        type: Number,
        default: 0
    },
    customIcon: String,
    requiredField: Boolean,
    selectDropdownClass: String
})
const { isMobile } = useDevice();
const config = useRuntimeConfig()
//add conditions if need seperate merchants
const dropDownOrModal = computed(() => {
    //dropdown = true ..... modal = false
    if(!props.nepalLite && !['siam345','siam369'].includes(config.public.MERCHANT) && ![1].includes(config.public?.TMPL_TYPE)){
        return true
    }
    else{
        return false
    }
})

const selectedOption = computed(() => {
    return props.options.find(o => o.value == props.modelValue)
})

const isSelected = (val) => {
    if (typeof props.modelValue == 'string' || typeof props.modelValue == 'number') {
        return val == props.modelValue
    }
    if (Array.isArray(props.modelValue)) {
        return props.modelValue.indexOf(val) > -1
    }
}

const searchVal = ref('')
const filteredOption = computed(() => {
    if (!searchVal.value) return props.options
    return props.options.filter(o => o.text.toLowerCase().indexOf(searchVal.value.toLowerCase()) > -1)
})

const emit = defineEmits(['update:modelValue', 'search', 'change'])
const searchBufferTimer = ref()
const searchApi = (e) => {
    if (!props.api) return
    if (searchBufferTimer.value) clearTimeout(searchBufferTimer.value)
    searchBufferTimer.value = setTimeout(() => {
        if (e.target.value)
        emit('search', e.target.value)
    }, 300)
}

const optionsMap = computed(() => {
    let nO = {}
    props.options.forEach(o => {
        nO[o.value] = o.text
    })
    return nO
})

const allSelected = computed(() => {
    return props.options?.length>1 && props.options.every(e => props.modelValue.includes(e.value));
})

const selectOption = (o) => {
    if (typeof props.modelValue == 'string' || typeof props.modelValue == 'number') {
        emit('update:modelValue', o.value)
        emit('change', o.value)
        open.value = false
        return
    }

    if (props.limit != 0 && props.modelValue.length == props.limit && !props.modelValue.includes(o.value)) return;

    if (Array.isArray(props.modelValue)) {
        let newVal = [...props.modelValue]
        if (newVal.indexOf(o.value) > -1) {
            newVal = newVal.filter(v => v != o.value)
        }
        else {
            newVal.push(o.value)
        }
        emit('update:modelValue', newVal)
        emit('change', newVal)
    }
}

const removeSelectedOption = (o) => {
    if (props.disabled) return
    var getSelectedValue = filteredOption.value.filter(obj => obj.value == o)[0];
    if (getSelectedValue) {
        selectOption(getSelectedValue)
    }
}

const removeALL = () => {
    emit('update:modelValue', []);
    emit('change', []);
}

const toggleAll = () => {
    if (allSelected.value) {
        removeALL()
    } else {
        const vals = filteredOption.value.map(e => e.value)
        emit('update:modelValue', vals);
        emit('change', vals);
    }
}

const open = ref(false)
const lgSearchInput = ref()
const toggle = () => {
    if (props.disabled) return
    if (!open.value) {
        open.value = true
        if (props.search && window.innerWidth > 768) {
            nextTick(() => {
                lgSearchInput.value.focus()
            })
        }
    }
    else if (!props.search) {
        open.value = false
    }
    
}
watch(open, (v) => {
    if (!v) { // when dropdown is closed
        searchVal.value = ''
    }
})

const select = ref(null)

onMounted(()=> {
    if(props.allSelect) {
        toggleAll()
    }
})
</script>

<style scoped>
.o-select-lg-input {
    outline: none;
    width: 100%;
}
.o-select-value-label {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    display: flex;
    align-items: center;
}

.o-select-value-label .o-select-value-label-img-container {
    margin-right: 0.75em;
}
.o-select-value-label img {
    width: 1.25rem;
}

.o-select-label-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.625rem 1rem;
}


.o-select-close {
    line-height: 1;
    font-size: 1.5rem;
    padding-left: 0.75rem;
    border: none;
    background-color: transparent;
    font-size: 30px;
    line-height: 0.65;
    padding-right: 0;
}

.o-select-search-container {
    flex-shrink: 0;
}

.o-select-search-container {
    padding: 0 1rem 1rem;
}

@media screen and (min-width: 768px) {
    .o-select-label-container {
        display: none;
    }

    .o-select-close {
        display: none;
    }
    .o-select-search-container {
        /* padding: 0.75rem; */
        display: none;
    }
}

.o-select-value-label .o-select-value-label-icon-container {
    margin-right: 1.5rem;
    font-size: 18px;
}

.o-select-options-container {
    width: 100%;
    overflow: auto;
    flex-grow: 1;
    font-size: 0.875em;
}

.o-select-search-container .o-input {
    font-size: 0.875em;
}

.o-select-pills-wrapper {
    display: flex;
    flex-wrap: wrap;
    max-width: 100%;
}

.o-select-pill {
    font-size: 0.75rem;
    padding: 0.125rem 0.25rem;
    background-color: var(--o-option-selected-bg);
    color: var(--o-option-selected-text);
    margin-bottom: 0.125rem;
    margin-right: 0.25rem;
    user-select: none;
    border-radius: 2px;
    display: flex;
    align-items: center;
    gap: 5px;
}

.o-select-body {
    border-radius: var(--o-border-radius);
}


.o-select-option {
    padding: 0.75em 1em;
    cursor: pointer;
    display: flex;
    align-items: center;
}

@media screen and (min-width: 768px) {
    .o-select-option {
        padding: 0.25em 1em;
    }
}

.o-select-option img {
    margin-right: 1rem;
    width: 1.25rem;
}

.isDesktop .o-select-body .o-select-option:hover {
    background-color: var(--o-option-hover-bg);
    color: var(--o-option-selected-text);
}

.o-select-body:not(.multiple) .o-select-option.selected {
    background: var(--o-option-selected-bg);
    color: var(--o-option-selected-text);
}

.o-select-body.multiple .o-select-option {
    display: flex;
}

.o-select-body.multiple .o-checkbox {
    align-self: center;
    margin-right: 0.5em;
    width: 1em;
    height: 1em;
    display: inline-block;
    vertical-align: middle;
    border: 1px solid var(--checkbox-border-color);
    background-color: var(--checbox-bg);
    border-radius: var(--checkbox-border-radius);
    cursor: pointer;
    transition: all 0.15s;
    position: relative;
    flex-shrink: 0;
    box-shadow: var(--o-shadow);
}

.o-select-body.multiple .o-checkbox.checked {
    background-color: var(--o-primary);
}

.o-select-body.multiple .o-checkbox::after {
    content: "";
    position: absolute;
    top: calc(50% - 0.04em);
    left: 50%;
    transform: translate(-50%, -50%) rotate(38deg) scale(0);
    width: 0.35em;
    height: 0.6em;
    border-right: 0.18em solid var(--tick-color);
    border-bottom: 0.18em solid var(--tick-color);
    transition: all 0.15s;
    box-sizing: border-box;
    box-shadow: var(--o-shadow);
}

.o-select-body.multiple .o-checkbox.checked::after {
    transform: translate(-50%, -50%) rotate(38deg) scale(1);
}

.icon-close{
    font-size: 14px!important;
}
</style>