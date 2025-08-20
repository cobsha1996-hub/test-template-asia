<template>
    <div class="o-input-wrapper">
        <input @keydown="$filterNumberInput" :type="passwordType" pattern="[0-9]*" inputmode="numeric" :placeholder="placeholder" :required="required" class="o-input o-2 password_input_right" :class="`${selectClass} ${tooltip ? 'with_tooltip' : ''}`" @input="handleInput" v-model="password" autocomplete="off" :id="inputId" :name="name" :disabled=disabled />
        <div class="o-icon password_icon" style="top: 50%">
            <i v-if="passwordType != 'password'" @click="togglePassword" class="icon-visibility password-eye-icon"></i>
            <i v-else @click="togglePassword" class="icon-invisible password-eye-icon"></i>
            <Tooltip v-if="tooltip" class="ml-2" direction="topleft" :width="200">
                <div>*{{$t("password_tooltip_1", {symbol: "(!@#%^&*()_+)"})}}</div>
                <div class="mt-2">{{$t("password_tooltip_2", {password_eg: "Crazyslot1@"})}}</div>
            </Tooltip>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    modelValue: String,
    placeholder: String,
    required: Boolean,
    name: String,
    inputId: String,
    maxLengths: Number,
    keyPressFunc: Function,
    tooltip: Boolean,
    selectClass: String,
    disabled: Boolean
})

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
    if (e.target.value.length > 6) {
        e.target.value = e.target.value.substring(0,6)
        password.value = e.target.value
    }
    emit('update:modelValue', e.target.value)
}

watch(() => props.modelValue, (e) => {
    password.value = e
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
