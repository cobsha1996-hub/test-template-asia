<template>
    <Teleport to="body">
        <div :class="`${isMobile ? 'o-select-backdrop' : 'o-select-dropdown'} ${selectDropdownClass} ${registerPhone ? 'isRegister' : ''} ${ props.nepalLite ? 'nepalLite' : '' }`" v-if="open" ref="optionsWrapper">
            <div class="o-select-content" ref="content" :class="`${wrapperClass} ${dropdownOnly ? 'noAnimation' : ''}`">
                <slot></slot>
            </div>
        </div>
    </Teleport>
</template>

<script setup>
const props = defineProps({
    open: Boolean,
    width: Number,
    el: [HTMLElement, undefined],
    wrapperClass: String,
    selectDropdownClass: String,
    dropdownOnly: Boolean,
    registerPhone: Boolean,
    search: Boolean,
    nepalLite: {
        type: Boolean,
        default: false
    },
    dropdownSpacing: Number,
})
const config = useRuntimeConfig()
const isMobile = ref(false)
const mainStore = useMainStore()
watch(() => props.open, (isOpened) => {
    if (isOpened) {
        if (!props.dropdownOnly) {
            isMobile.value = window.innerWidth < 768;
        }
        document.addEventListener('click', closeCheck)
        window.addEventListener('resize', reizeHandler)
        nextTick(() => {
            if (window.innerWidth >= 768 || props.dropdownOnly) {
                posDropdown()
                posDropdown()
            }
            if (optionsWrapper.value.classList.contains('o-select-backdrop')) {
                mainStore.noScrollCount++
            } else {
                window.addEventListener('scroll', handleScroll);
            }
        })
    }
    else { // when dropdown is closed
        document.removeEventListener('click', closeCheck)
        window.removeEventListener('resize', reizeHandler)
        if (optionsWrapper.value.classList.contains('o-select-backdrop')) {
            mainStore.noScrollCount--
        } else {
            window.removeEventListener('scroll', handleScroll);
        }
    }
})

const handleScroll = (e) => {
	emit('close')
}


const content = ref(null)
const emit = defineEmits(['close'])
const closeCheck = (e) => {
    if (!props.open || !props.el) return
    if (!props.el.contains(e.target) && !content.value.contains(e.target)) {
        emit('close')
    }
}
const reizeHandler = () => {
    posDropdown()
}
const optionsWrapper = ref(null)
const posDropdown = () => {
    if (isMobile.value || !optionsWrapper.value) return
    const selectRect = props.el.getBoundingClientRect()
    const optionsRect = optionsWrapper.value.getBoundingClientRect()
    const optionsWidth = props.width || selectRect.width
    const newStyle = {
        position: 'absolute',
        width: `${optionsWidth + (props.registerPhone ? (config.public.MERCHANT == 'jolibet' ? 0 : 2) : 0)}px`
    }

    if (selectRect.x + optionsWidth < document.body.scrollWidth) { // have space on right
        newStyle.left = `${selectRect.left}px`
    } else {
        newStyle.right = `${document.body.scrollWidth - selectRect.right}px`
    }
    if (props.search) {
        const searchHeight = (window.innerHeight - selectRect.bottom) - 10
        newStyle.top = `${selectRect.bottom + window.scrollY}px`
        newStyle.maxHeight  = `${searchHeight > 100 ? searchHeight : 100}px`
    } else {
        if (selectRect.bottom + optionsRect.height < window.innerHeight || selectRect.y - optionsRect.height < 0) { // have space on bottom
            newStyle.top = `${selectRect.bottom + window.scrollY + (props.dropdownSpacing ? props.dropdownSpacing : 0)}px`
        } else {
            newStyle.top = `${selectRect.y + window.scrollY - optionsRect.height - (props.registerPhone ? 1 : 0) - (props.dropdownSpacing ? props.dropdownSpacing : 0)}px`
        }
    }

    /* if (props.minWidth) {
        optionsWrapper.value.style.minWidth = `${props.minWidth}px`
    } */

    Object.assign(optionsWrapper.value.style, newStyle)
}

onBeforeUnmount(() => {
    document.removeEventListener('click', closeCheck)
    window.removeEventListener('resize', reizeHandler)
    window.removeEventListener('scroll', handleScroll);
})
</script>

<style scoped>

.o-select-backdrop {
    position: fixed;
    z-index: 1050;
    animation: fadeIn 0.1s;
    background-color: #00000088;
    width: 100%;
    top: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    overflow: hidden;
    height: var(--window-height);
}

.o-select-content {
    background-color: var(--o-dropdown-bg);
    box-shadow: var(--o-dropdown-shadow);
    transition: all 0.1s;
    max-height: 40vh;
    display: flex;
    flex-direction: column;
    overflow: auto;
    border-radius: var(--o-border-radius);
}

.o-select-dropdown {
    /* background-color: var(--o-dropdown-bg); */
    box-shadow: var(--o-dropdown-shadow);
    border-radius: var(--o-border-radius);
    z-index: 1050;
    max-height: 50vh;
    overflow: hidden;
    /* animation: fadeIn 0.1s; */
}
@media (max-width: 800px) {
    .o-select-content {
        max-height: 40vh;
    }
    .o-select-dropdown {
        max-height: 40vh;
    }
}
.o-select-dropdown.isRegister {
    border-radius: 0px;
}

.o-select-backdrop .o-select-content {
    max-height: var(--window-height);
}

@media (max-width: 767px) {
    .o-select-content {
        border-radius: 0;
        padding-bottom: 20px; /* offset url bar in ios */
        animation: slideUp 0.3s;
    }

    .o-select-content.noAnimation {
        animation: unset;
        padding-bottom: unset;
        border-bottom-left-radius: 5px;
        border-bottom-right-radius: 5px;
    }
}

@keyframes fadeIn {
    0% {
        opacity: 0;
    }
    100% {
        opacity: 1;
    }
}

@keyframes slideUp {
    0% {
        transform: translateY(60px);
    }
    100% {
        transform: translateY(0);
    }
}
</style>