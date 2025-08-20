<template>
	<div>
		<template v-if="isProviderRoute">
			<AppDownloadBanner v-if="!isIos && (config.public.MERCHANT == 'dee99')"></AppDownloadBanner>
			<MerchantTopBar></MerchantTopBar>
			<div v-if="!isMobile" class="flex min-h-screen">
				<div class="flex flex-col overflow-x-hidden w-full bg-home">
					<div class="grow">
						<APKDownloadQuickLaunch 
							v-if="
								['jaya11','dis88','8mbets'].includes(config.public.MERCHANT) || 
								(['champ191'].includes(config.public.MERCHANT) && locale.split('-')[1] == 'my') ||
								(['jw8'].includes(config.public.MERCHANT) && locale.split('-')[1] != 'my' && locale.split('-')[1] != 'sg')
								">
						</APKDownloadQuickLaunch>
						<slot></slot>
					</div>
					<div class="flex-shrink-0">
						<Footer></Footer>
					</div>
				</div>
			</div>
			<div v-else class="w-full bg-layout-home">
				<APKDownloadQuickLaunch v-if="config.public.MERCHANT == 'jaya11' && isAndroid"></APKDownloadQuickLaunch>
				<slot></slot>
				<MerchantMenuNav></MerchantMenuNav>
			</div>
		</template>
		<template v-else>
			<MerchantTopBar />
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
			<div v-else class="w-full bg-layout-game">
				<MerchantGameMenu></MerchantGameMenu>
				<slot></slot>
				<MerchantMenuNav></MerchantMenuNav>
			</div>
		</template>
		<Toast />
	</div>
</template>

<script setup>
const config = useRuntimeConfig()
const { isMobile, isIos, isAndroid } = useDevice();
const route = useRoute()

const isProviderRoute = computed(() => {
    return route.params.provider != undefined
})
</script>
