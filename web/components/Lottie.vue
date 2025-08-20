<template>
    <div ref="animationContainer" class="mx-auto" :class="wrapperClass" :style="setWidth">
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const {$loadScript} = useNuxtApp()
const props = defineProps({
    file: {
        type: String,
        required: true
    },
    wrapperClass: String,
    width: Number 
})

const setWidth = computed(() => {
    if (props.width) {
        return {
            width: `${props.width}px`
        }
    }
    return {
        width: '100px'
    }
})

const animationContainer = ref()

// Function to load Lottie script and wait for loadAnimation
const loadLottieScript = async () => {
    try {
        // Load the Lottie script
        await $loadScript(`${config.public.STATIC_ROOT}js/lottie-5.12.2.min.js`, () => window.lottie);

        // Polling mechanism to wait until window.lottie.loadAnimation is available
        const waitForLottie = new Promise((resolve, reject) => {
            const checkLottie = setInterval(() => {
                if (window.lottie && typeof window.lottie.loadAnimation === 'function') {
                    clearInterval(checkLottie);
                    resolve(window.lottie);
                }
            }, 50); // Check every 50ms

            // Timeout after 3 seconds to prevent infinite loop
            setTimeout(() => {
                clearInterval(checkLottie);
                reject(new Error('Lottie loadAnimation not available after 3 seconds.'));
            }, 3000);
        });

        // Wait until Lottie is ready
        await waitForLottie;

        // Wait for the animation container to be rendered
        await nextTick();

        // Ensure the container is available before initializing animation
        if (animationContainer.value) {
            window.lottie.loadAnimation({
                container: animationContainer.value,
                renderer: 'svg',
                loop: true,
                autoplay: true,
                path: `${config.public.STATIC_ROOT}lottie/${props.file}` // JSON animation file
            });
        } else {
            // console.error('Animation container is not available.');
        }
    } catch (error) {
        // console.error('Error loading Lottie:', error);
    }
};

// Run on mounted
onMounted(() => {
    loadLottieScript();
});
</script>