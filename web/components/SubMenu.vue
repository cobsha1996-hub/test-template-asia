<template>
	<div class="menu_item" @click="toggle">
		<slot name="head"></slot>
		<div ref="body" class="menu_dropdown" :style="bodyStyle">
			<slot name="body"></slot>
		</div>
	</div>
</template>


<script setup>
const sideBarOpened = inject("sideBarOpened");
const opened = ref(false);
const toggle = () => {
	if (!sideBarOpened.value) return;
	opened.value = !opened.value;
};
const body = ref();

const bodyStyle = computed(() => {
	if (sideBarOpened.value) {
		if (opened.value) {
			return {
				maxHeight: body.value.scrollHeight + "px",
			};
		} else {
			return {
				maxHeight: 0,
			};
		}
	} else {
		return {
			maxHeight: "unset",
		};
	}
});
</script>