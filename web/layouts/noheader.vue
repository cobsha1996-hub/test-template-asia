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
		<div v-if="!isMobile">
			<MerchantTopBar />
			<div class="flex min-h-screen">
				<div class="flex flex-col grow overflow-x-hidden w-full">
					<div class="grow max-w-full">
						<slot></slot>
					</div>
					<div>
						<Footer></Footer>
					</div>
				</div>
			</div>
		</div>
		<div v-else class="w-full">
			<slot></slot>
			<MerchantMenuNav></MerchantMenuNav>
		</div>
		<Toast />
	</div>
</template>

<script setup>
const config = useRuntimeConfig()
const { isMobile } = useDevice()
const mainStore = useMainStore()
</script>