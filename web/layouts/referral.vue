<template>
	<div>
		<MerchantTopBar></MerchantTopBar>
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
		
		<div v-else class="w-full bg-layout-referral">
			<slot></slot>
			<MerchantMenuNav></MerchantMenuNav>
		</div>
		<Toast />
	</div>
</template>

<script setup>
const { isMobile } = useDevice()
</script>
