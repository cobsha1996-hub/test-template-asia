<template>
    <div>
        <div class="text-xs md:text-base font-bold withdraw-group-label">{{ $t('transfer_info') }}</div>
        <div class="mt-4 md:mt-6 text-xs md:text-base">
            <div class="flex justify-between items-center">
                <div>{{ $t('affiliate_username') }}</div>
            </div>
            <input class="o-input mt-3 md:mt-2 bg-inp-disabled2 mobile-big" :placeholder="$t('affiliate_username')" type="text" v-model="props.username" disabled />
        </div>
        <div class="mt-4 md:mt-6 text-xs md:text-base hidden md:block withdrawal_amount_input">
            <slot />
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    username: String
})
</script>