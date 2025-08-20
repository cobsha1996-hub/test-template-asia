<template>
    <Modal :show="props.open" :max-width="650">
        <div class="select-none" >
            <div class="grid gap-4 py-[5.75rem] md:py-4">
                <div class="auth-login-text text-center">
                    <img class="max-w-[150px] mx-auto my-12"  src="/img/icons/telegram.png" alt="telegram">
                    <div class="text-xl">{{ $t('telegram_request_mobileno') }}</div>
                </div>
            </div>
        </div>
    </Modal>
</template>
<script setup>
const props = defineProps({
    open:Boolean
})
</script>