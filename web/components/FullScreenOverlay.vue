<template>
    <Teleport to="body">
        <div class="fs-overlay" :style="styleClasses" :class="[{ show: show }, wrapperClass]" @click="closeModal" ref="wrapper" style="height: var(--window-height)">
            <div
                class="flex-grow flex flex-col justify-center items-center mx-auto w-full" 
                :class="classes"
                :style="{
                    'max-width': `${maxWidth}px`,
                }"
            >
                <slot />
            </div>
            <!-- <div v-if="!noOffset" class="block md:hidden flex-shrink-0" style="padding-top: 40px;"></div> -->
        </div>
    </Teleport>
</template>


<script setup>
const props = defineProps({
    show: Boolean,
    clickClose: Boolean,
    wrapperClass: String,
    styleClasses: {
      type: [String, Object, Array],
      default: () => (''),
    },
    maxWidth: {
        type: Number,
        default: 500
    },
    classes: {
        type: String,
        default: ''
    },
    noOffset: Boolean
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
.fs-overlay {
    position: fixed;
    background-color: rgba(0,0,0,0.6);
    width: 100vw;
    top: 0;
    left: 0;
    z-index: 1050;
    overflow: auto;
    visibility: hidden;
    opacity: 0;
    transition: all 0.3s;
    backdrop-filter: blur(3px);
    display: flex;
    flex-direction: column;
}

.fs-overlay.show {
    visibility: visible;
    opacity: 1;
}


.fs-overlay .isLoginModal {
    background-color: #000!important;
    background-image: url("~/assets/img/modal_bg_1.png");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    width: 100vw;
    max-width: 100vw!important;
}

.isLoginModal {
    background-color: rgba(255, 255, 255, 0.8);
}
</style>