<template>
	<div class="absolute flex items-center justify-center w-4 h-4" :class="containerClass">
		<span class="absolute w-5 h-5 rounded-full bg-[#F4C972] opacity-50 coin-pulse-ring-animation"></span>
		<img :src="$pub(`/img/icons/coin.png`)" alt="Coin" class="relative z-5 w-3 h-3 coin-bounce-soft-animation" />
	</div>
</template>

<script setup>
const props = defineProps({
    containerClass: String,
})
</script>


<style scoped>
.coin-pulse-ring-animation {
	animation: pulse-ring-animation 1.5s infinite;
}

@keyframes pulse-ring-animation {
	0% {
		transform: scale(1);
		opacity: 0.6;
	}

	70% {
		transform: scale(1.8);
		opacity: 0;
	}

	100% {
		transform: scale(2);
		opacity: 0;
	}
}

.coin-bounce-soft-animation {
	animation: bounce-soft-animation 1s infinite ease-in-out;
}

@keyframes bounce-soft-animation {
	0%,
	100% {
		transform: scale(1);
	}

	50% {
		transform: scale(1.1);
	}
}
</style>