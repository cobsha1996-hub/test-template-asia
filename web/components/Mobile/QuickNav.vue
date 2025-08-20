<template>
    <!-- <div class="nav-top-bar quick-nav p-3 sticky top-0 flex-shrink-0 z-10"></div> -->
    <div class="quick-nav p-3 sticky top-0 flex-shrink-0 z-20">
        <div class="relative flex justify-between items-center">
            <button class="quick-nav-back-btn flex-shrink-0 w-6 btn-size-32" @click="backHandler">
                <i class="icon-back" v-if="[1].includes(config.public?.TMPL_TYPE)"></i>
                <svg v-else xmlns="http://www.w3.org/2000/svg" width="8" height="14.276" viewBox="0 0 8 14.276">
                    <g transform="translate(8 14.276) rotate(180)">
                        <path d="M0,.862.862,0,8,7.138.862,14.276,0,13.413,6.275,7.138Z" transform="translate(0)" fill="currentColor"/>
                    </g>
                </svg>
            </button>
            <div v-if="title" class="quick-nav-title uppercase">{{ title }}</div>
            <slot name="logo"/>
            <div class="w-6"></div>
            <div class="absolute right-0 top-1/2 -translate-y-1/2">
                <slot />
            </div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const props = defineProps({
    title: {
        type: String,
        default: 'Title'
    }
})
const emit = defineEmits(['back'])
const backHandler = () => {
    emit('back')
}
</script>