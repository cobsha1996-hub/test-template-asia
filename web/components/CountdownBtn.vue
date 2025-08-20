<template>
     <button class="flex gap-2 justify-between min-w-[92px] items-center py-2 px-3 withdraw-refresh-btn transition text-white !rounded-[4rem]" :disabled="!canStart" :class="{'opacity-50': !canStart}" @click="clickHandler">
        <span class="text-sm">{{otpTimeDisplay}}</span>
        <svg xmlns="http://www.w3.org/2000/svg" height="16" viewBox="0 0 19.994 20">
            <path d="M147.63,135.91h-5.555a.556.556,0,0,1-.556-.556v-.322a.544.544,0,0,1,.167-.4l1.978-1.978a7.7,7.7,0,0,0-5.478-2.3,7.777,7.777,0,1,0,7.777,8.3.556.556,0,0,1,.556-.522h1.111a.578.578,0,0,1,.4.178.556.556,0,0,1,.144.411,10,10,0,1,1-2.911-7.655l1.655-1.655a.544.544,0,0,1,.389-.167h.322a.556.556,0,0,1,.556.556v5.555A.556.556,0,0,1,147.63,135.91Z" transform="translate(-128.191 -128.136)" fill="currentColor"/>
        </svg>
    </button>
</template>

<script setup>

const props = defineProps({
    seconds: {
        type: Number,
        default: 300
    },
    storageKey: {
        required: true,
        type: String
    }
})

const {canStart, otpTimeDisplay, startTimer} = useRefreshTimer({seconds: props.seconds, storageKey: props.storageKey})

const emit = defineEmits(['click'])

const clickHandler = () => {
    const started = startTimer()
    if (started) {
        emit('click')
    }
}


</script>