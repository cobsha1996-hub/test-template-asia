export const useScreenHeight = (e) => {

    const screenHeight = ref(0);
    const screenWidth = ref(0);
    const onResize = (e) => {
        setTimeout(() => {
            screenHeight.value = window.innerHeight;
            screenWidth.value = window.innerWidth;
        }, 500)
    }
    
    onMounted(() => {
        screenHeight.value = window.innerHeight;
        screenWidth.value = window.innerWidth;
        window.addEventListener('resize', onResize);
    })

    onBeforeUnmount(() => {
        window.removeEventListener('resize', onResize);
    })

    return {screenHeight, screenWidth}
}