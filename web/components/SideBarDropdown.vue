<template>
	<div class="relative">
		<div class="relative flex items-center" @click="open = !open">
			<slot name="head"></slot>
			
			<svg class="sidebar_dropdown_arrow" :class="open ? 'active' : ''" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 13.544 8">
				<path id="Path_91165" data-name="Path 91165" d="M13.328,101.367l-.444-.447a.743.743,0,0,0-1.048,0l-5.061,5.061-5.067-5.067a.743.743,0,0,0-1.048,0l-.444.444a.742.742,0,0,0,0,1.048l6.033,6.054a.757.757,0,0,0,.525.238h0a.757.757,0,0,0,.524-.238l6.027-6.038a.748.748,0,0,0,.216-.529A.741.741,0,0,0,13.328,101.367Z" transform="translate(0 -100.698)" fill="#fff"/>
			</svg>
		</div>
		<div class="sidebar_dropdown_box" :style="`max-height: ${dropdownBoxSetHeight}px;`">
			<div ref="dropdownBoxHeight">
				<slot name="body"></slot>
			</div>
		</div>
	</div>
</template>

<script setup>
const emit = defineEmits(['toggle'])
const open = ref(false);
const dropdownBoxSetHeight = ref(0);
const dropdownBoxHeight = ref();
watch(() => open.value, () => {
	if (open.value) {
		dropdownBoxSetHeight.value = dropdownBoxHeight.value.clientHeight;
	} else {
		dropdownBoxSetHeight.value = 0;
	}
	emit('toggle', dropdownBoxSetHeight.value);
})
</script>

<style scoped>
.sidebar_dropdown_box {
	overflow: hidden;
	transition: all 0.3s;
}
</style>