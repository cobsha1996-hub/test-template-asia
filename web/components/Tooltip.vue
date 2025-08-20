<template>
    <div ref="tooltipContainer">
        <div ref="tooltip" class="relative" @click="toggleTooltip" @touchstart="toggleTooltip">
            <img v-if="questionIcon" :src="$pub('/img/icons/question-mark.svg')" class="w-[15px]" alt="question-mark">
            <svg v-else-if="bankAccountTooltip" data-name="red sign" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13"><circle data-name="Ellipse 1140" cx="6.5" cy="6.5" r="6.5" fill="#ff1f1f"/><g data-name="Group 40778" transform="translate(5.372 1.527)" fill="#fff"><path data-name="Path 94399" d="M.261 6.562.001.943C-.058-.318 2.312-.31 2.25.944l-.256 5.618v.456a.867.867 0 0 1-1.733 0Z" fill-rule="evenodd"/><circle data-name="Ellipse 1141" cx=".865" cy=".865" r=".865" transform="translate(.263 8.228)"/></g></svg>
            <svg v-else class="cursor-pointer tooltip_icon" xmlns="http://www.w3.org/2000/svg" width="15" viewBox="0 0 16 16">
                <path d="M10.8,10.8H9.2V6h1.6m0,8H9.2V12.4h1.6M10,2a8,8,0,1,0,8,8,8,8,0,0,0-8-8Z" transform="translate(-2 -2)" fill="#9c9a9e"/>
            </svg>
        </div>
        <Teleport to="body">
            <div ref="dialog" :style="[{'top':`${position.top}px`},{'left':`${position.left}px`}, {'max-width': `${width}px`}]" :class="`${!show ? 'invisible' : ''} ${tooltipBoxClass ? tooltipBoxClass : ''}`" class="fixed shadow rounded-md text-sm px-4 py-3 top-0 left-0 tooltip_box" style="z-index: 9999999">
                <slot></slot>
            </div>
        </Teleport>
    </div>
</template>

<script setup>
const props = defineProps({
    bankAccountTooltip: Boolean,
    tooltipBoxClass: String,
    questionIcon: Boolean,
    direction: {
        type: String,
        required: true
    },
    width: {
        type: Number,
        default: 200
    },
})
const { isMobile, isIos } = useDevice();

const show = ref(false)
const onMouseEnter = () => {
    show.value = true
    resizeHandler()
}

const onMouseLeave = () => {
    show.value = false
}

const tooltip = ref()
const tooltipContainer = ref(null);
const dialog = ref()
const position = ref({
    top: 0,
    left: 0
})
const resizeHandler = () => {
    let rect = tooltip.value.getBoundingClientRect()
    let rectD = dialog.value.getBoundingClientRect()
    let pos = {}
    if (props.direction == "top") {
        pos = {
            top: rect.y - rectD.height - 5,
            left: rect.x
        }
    } else if (props.direction == "topleft") {
        pos = {
            top: rect.y - rectD.height - 5,
            left: rect.x - rectD.width + 15
        }
    } else if (props.direction == "bottom") {
        pos = {
            top: rect.y + 23,
            left: rect.x
        }
    } else if (props.direction == "left") {
        pos = {
            top: rect.y,
            left: rect.x - rectD.width - 8
        }
    } else if (props.direction == "right") {
        pos = {
            top: rect.y,
            left: rect.x + 25
        }
    } else if (props.direction == "topright") {
        pos = {
            top: rect.y - rectD.height - 5,
            left: rect.x + 25
        }
    }

    //check is position < 0
    if (pos.left < 0) pos.left = 16
    if (pos.top < 0) pos.top = 16
    position.value = pos
}

onMounted(async () => {
    if (isIos) {
        document.addEventListener('click', handleClickOutside, true);
    } else {
        tooltip.value.addEventListener('mouseenter', onMouseEnter)
        tooltip.value.addEventListener('mouseleave', onMouseLeave)
    }
    
})

onBeforeUnmount(() => {
    if (!tooltip.value) return
    if (isIos) {
        document.removeEventListener('click', handleClickOutside, true);
    } else {
        tooltip.value.removeEventListener('mouseenter', onMouseEnter)
        tooltip.value.removeEventListener('mouseleave', onMouseLeave)
    }
})

const toggleTooltip = () => {
  if (isIos) {
    onMouseEnter();
  }
};

const handleClickOutside = (event) => {
    if (tooltipContainer.value && !tooltipContainer.value.contains(event.target)) {
        onMouseLeave();
    }
};
</script>