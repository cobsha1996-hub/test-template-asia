<template>
    <div v-if="[1].includes(config.public?.TMPL_TYPE) && isMobile" class="flex min-h-screen">
		<div class="flex flex-col grow overflow-x-hidden w-full">
			<div class="grow max-w-full">
				<slot />
			</div>
		</div>
		<Toast />
	</div>
    <div v-else>
		<MerchantTopBar v-if="!Champ191Prod || !isMobile"></MerchantTopBar>
		<div v-if="!isMobile" class="flex min-h-screen">
			<div class="flex flex-col overflow-x-hidden w-full">
				<div class="grow">
					<slot></slot>
				</div>
				<div class="flex-shrink-0">
					<Footer></Footer>
				</div>
			</div>
		</div>
		
		<div v-else class="w-full bg-layout-default">
			<slot></slot>
			<MerchantMenuNav></MerchantMenuNav>
		</div>
		<Toast />
	</div>
</template>

<script setup>
const config = useRuntimeConfig()
const { isMobile } = useDevice()

const Champ191Prod = computed(() => {
    if([1].includes(config.public?.TMPL_TYPE) || ['champ191','aw8','dis88','finbet8','gcwin99','jolibet','jw8','wic11','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','jaya11','sanuk99'].includes(config.public.MERCHANT)) {
        return true 
    }
    return false
})
</script>
