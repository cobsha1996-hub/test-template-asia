<template>
	<div>
		<div @click="toggleCollapse">
			<slot name="head" :opened="opened"></slot>
		</div>
		<div ref="body" class="collapse_box" :style="bodyStyle">
			<slot name="body" :opened="opened"></slot>
		</div>
	</div>
</template>


<script setup>
const opened = ref(false);
const body = ref();

const toggleCollapse = () => {
	if (remainOpen.value) return
	opened.value = !opened.value
}

const triggleExpand = (e) => {
	nextTick(() => {
		opened.value = true;
	})
}

const remainOpen = ref(false)
const triggerUncollapsible = () => {
	remainOpen.value = true
}

const bodyStyle = computed(() => {
	if (opened.value) {
		return {
			maxHeight: body.value.scrollHeight + "px",
		};
	} else {
		return {
			maxHeight: 0,
		};
	}
});

defineExpose({triggleExpand,triggerUncollapsible})
</script>
<style scoped>
.collapse_box {
	overflow: hidden;
	transition: all 0.3s;
	max-height: 0px;
}
</style>