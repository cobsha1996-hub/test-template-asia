<template>
    <div class="w-full">
        <div class="relative">
             <input @input="onInput" :id="inputId" class="!pr-[120px] o-input" :class="inputClass" type="text" :maxlength="config.public.OTP_LENGTH" pattern="[0-9]*" inputmode="numeric" autocomplete="off" :placeholder="placeholder">
             <button type="button" :disabled="!canStart" class="top-0 right-0 !absolute h-full !font-normal !text-xs md:!text-sm btn otp_btn" @click="requestHandler">{{ $t('request_otp') }}</button>
        </div>
        <div class="flex justify-between otp-expiry">
            <slot />
            <div class="text-right flex-shrink-0 p-1 text-xs" v-if="!canStart">{{ $t('expire_in', {timeLeft: otpTimeDisplay}) }}</div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const props = defineProps({
    modelValue: {
        type: String,
        required: true
    },
    storageKey: {
        type: String,
        required: true
    },
    placeholder: String,
    inputClass: String,
    inputId: String
})

const emit = defineEmits(['request', 'update:modelValue'])

const onInput = (e) => {
    emit('update:modelValue', e.target.value)
}

const requestHandler = () => {
    emit('request')
}

const {canStart, otpTimeDisplay, startTimer, clearTimer} = useRefreshTimer({seconds: 120, storageKey: props.storageKey})


const start = () => {
    startTimer()
}

const clear = () => {
    clearTimer()
}

defineExpose({start, clear})
</script>

