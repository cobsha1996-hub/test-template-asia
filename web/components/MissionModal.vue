<template>
    <Teleport to="body">
        <div class="mmodal-overlay" :class="{show: show}" style="height: var(--window-height);">
            <div class="mmodal-wrapper"  @click="closeModal" ref="wrapper">
                <div class="mmodal-content w-full" style="max-width: 550px;">
                    <MissionCalendar diaryBtn />
                </div>
            </div>
        </div>
    </Teleport>
</template>


<script setup>
const props = defineProps({
    show: Boolean,
    clickClose: Boolean                                                                                
})

const emit = defineEmits(['close'])

const wrapper = ref()
const closeModal = (e) => {
    if (props.clickClose && e.target == wrapper.value) {
        emit('close')
    }
}

const detectClose = (e) => {
    if (e.key == 'Escape') {
        emit('close')
    }
}

const mainStore = useMainStore()
watch(() => props.show, (isShown) => {
    if (isShown) {
        document.addEventListener('keyup', detectClose)
        mainStore.noScrollCount++
    }
    else  {
        document.removeEventListener('keyup', detectClose)
        mainStore.noScrollCount--
    }
})

onBeforeUnmount(() => {
    if (props.show) {
        document.removeEventListener('keyup', detectClose)
        mainStore.noScrollCount--  
    }
})
</script>

<style scoped>
.mmodal-overlay {
    position: fixed;
    background-color: rgba(0,0,0,0.3);
    width: 100vw;
    top: 0;
    left: 0;
    z-index: 1050;
    overflow: hidden;
    visibility: hidden;
    opacity: 0;
    transition: all 0.3s;
    backdrop-filter: blur(3px);
}

.mmodal-wrapper {
    position: relative;
    padding: 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    overflow-y: hidden;
}

.mmodal-overlay.show {
    visibility: visible;
    opacity: 1;
}

.mmodal-content {
    /* overflow-y: auto; */
    max-height: 100%;
    transition: all 0.1s;
    transform: translateY(70px);
}

.mmodal-overlay.show .mmodal-content {
    transform: translateY(0);

}</style>