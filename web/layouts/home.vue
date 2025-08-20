<template>
	<div v-if="config.public?.IS_LITE_MODE" class="lite-container" :class="{ 'm' : isMobile }">
        <div class="lite-body-container">
            <div class="w-full overflow-auto none-scrollbar" :style="`height: calc(var(--window-height) - ${mainStore.menuNavHeight}px)`">
                <slot></slot>
            </div>
            <MerchantMenuNav />
        </div>
        <Toast />
    </div>

	<div v-else>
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
		<Toast />
	</div>
	
</template>

<script setup>
const config = useRuntimeConfig()
const dashboardStore = useDashboardStore();
const { isMobile, isIos, isAndroid } = useDevice();
const { locale } = useI18n()
const mainStore = useMainStore()
</script>