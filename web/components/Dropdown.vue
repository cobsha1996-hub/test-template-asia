<template>
	<div ref="dropdownToggle" @click="open = !open">
		<div class="relative flex items-center">
			<slot name="head"></slot>
		</div>
		<ClientOnly>
			<OptionsWrapper :open="open" :el="dropdownToggle" @close="open=false" :width="width">
				<slot name="body"></slot>
			</OptionsWrapper>
		</ClientOnly>
	</div>
</template>

<script setup>
const props = defineProps({
    width: Number,
})
const dropdownToggle = ref();
const open = ref(false);

const toggle = () => {
	if (!open.value) {
		open.value = true;
	}
};

const close = () => {
	open.value = false
}
defineExpose({close})

</script>
