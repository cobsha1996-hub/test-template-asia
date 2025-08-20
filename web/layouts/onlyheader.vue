<template>
    <div>
        <MerchantTopBar v-if="isMobile"></MerchantTopBar>
        <div v-if="!isMobile" class="flex min-h-screen">
            <div class="flex flex-col grow overflow-x-hidden w-full">
                <div class="grow max-w-full">
                    <slot />
                </div>
            </div>
        </div>
        <div v-else>
			<slot></slot>
		</div>
        <Toast />
    </div>
</template>

<script setup>
const { isMobile } = useDevice()
</script>
