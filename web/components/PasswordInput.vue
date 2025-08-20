<template>
    <div class="o-input-wrapper">
        <div v-if="icon" class="o-icon left-[10px]">
            <svg class="password-svg" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 20 20">
                <rect width="20" height="20" transform="translate(0 0)" fill="none"/>
                <g transform="translate(2.703)">
                    <path d="M214.015,280.339l-.263,2.363a.417.417,0,0,0,.414.463h1.666a.417.417,0,0,0,.414-.463l-.263-2.363a1.648,1.648,0,0,0,.682-1.34,1.666,1.666,0,0,0-3.332,0A1.648,1.648,0,0,0,214.015,280.339Zm.984-2.173a.83.83,0,0,1,.36,1.58.417.417,0,0,0-.233.421l.241,2.165h-.735l.241-2.165a.417.417,0,0,0-.233-.421.83.83,0,0,1,.36-1.58Z" transform="translate(-207.501 -266.503)" fill="currentcolor"/>
                    <path d="M78.579,7.5H77.33V5.832a5.832,5.832,0,0,0-11.663,0V7.5h-1.25A.416.416,0,0,0,64,7.915V18.328a1.668,1.668,0,0,0,1.666,1.666H77.33A1.668,1.668,0,0,0,79,18.328V7.915A.416.416,0,0,0,78.579,7.5ZM66.5,5.832a5,5,0,1,1,10,0V7.5h-.833V5.832a4.166,4.166,0,1,0-8.331,0V7.5H66.5Zm8.331,0V7.5H68.166V5.832a3.332,3.332,0,0,1,6.665,0Zm3.332,12.5a.834.834,0,0,1-.833.833H65.666a.834.834,0,0,1-.833-.833v-10h13.33Z" transform="translate(-64)" fill="currentcolor"/>
                </g>
            </svg>
        </div>
        <input ref="passwordRef" :type="passwordType" :inputmode="inputmode" :placeholder="placeholder" :required="required" minlength="6" :maxlength="maxLengths || 20" class="o-input o-2 password_input_right" :class="`${selectClass} ${tooltip ? 'with_tooltip' : ''}`" @input="handleInput" v-model="password" autocomplete="off" :id="inputId" :name="name" :disabled=disabled />
        <div class="o-icon password_icon" style="top: 50%">
            <i v-if="passwordType != 'password'" @click="togglePassword" class="icon-visibility password-eye-icon"></i>
            <i v-else @click="togglePassword" class="icon-invisible password-eye-icon"></i>
            <Tooltip v-if="tooltip" class="ml-2" direction="topleft" :width="200">
                <div>{{ $t("password_must_contain_between_number_characters_and_numbers",{min:6,max:16}) }}</div>
            </Tooltip>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const props = defineProps({
    modelValue: String,
    placeholder: String,
    required: Boolean,
    name: String,
    inputId: String,
    maxLengths: Number,
    // keyPressFunc: Function,
    tooltip: Boolean,
    selectClass: String,
    disabled: Boolean,
    icon: Boolean,
    id: String,
    inputmode: {
        type: String,
        default: 'text'
    },
    onlyNumbers: {
        type: Boolean,
        default: false
  }
})

const passwordRef = ref()
const focus = () => {
    passwordRef.value.focus()
    passwordRef.value.click()
}
defineExpose({focus})

const emit = defineEmits(['update:modelValue'])
const passwordType = ref("password")
const password = ref("")
const togglePassword = () => {
    if (passwordType.value == "password") {
        passwordType.value = "text";
    } else {
        passwordType.value = "password";
    }
}

const handleInput = (e) => {
  let value = e.target.value
  if (props.onlyNumbers) {
    value = value.replace(/\D/g, '')
  }
  password.value = value
  emit('update:modelValue', value)
}

watch(() => props.modelValue, (e) => {
    password.value = e
})

const showTooltipText = computed(()=>{
    if(['production'].includes(config.public.ENV) && ['jw8','wic11','aw8','jaya11','ime88','khalti88','nex8v2'].includes(config.public.MERCHANT)){
        return true
    } else if (!['production'].includes(config.public.ENV)) {
        return true
    } return false
})
</script>

<style scoped>
.password_input_right {
    padding-right: 2.25em;
}

.password_input_right.with_tooltip {
    padding-right: 70px;
}
.password_icon {
    right: 10px;
}
</style>
