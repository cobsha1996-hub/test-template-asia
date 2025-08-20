<template>
	<div v-if="config.public?.IS_LITE_MODE" class="lite-container" :class="{ 'm' : isMobile }">
        <div class="lite-body-container">
            <div class="w-full overflow-auto none-scrollbar min-h-screen">
                <slot></slot>
            </div>
        </div>
        <Toast />
    </div>
	<div v-else>
		<div v-if="!isMobile" class="flex min-h-screen">
			<div class="flex flex-col grow overflow-x-hidden w-full">
				<div class="grow max-w-full">
					<slot></slot>
				</div>
			</div>
		</div>
		<div v-else class="w-full">
			<slot></slot>
		</div>
		<Toast />
	</div>
</template>

<script setup>
const config = useRuntimeConfig()
const mainStore = useMainStore()
const { isMobile } = useDevice()
</script>
