<template>
    <div class="rounded-full border-vip w-full sm:w-fit mx-auto">
        <div class="b-dotted border-[3px] md:border-[6px] text-[10px] sm:text-sm md:text-lg lg:text-2xl uppercase font-black text-center rounded-full">
            <div class="vbg w-full h-full rounded-full py-1 sm:py-2 md:py-3 px-4 md:px-8 relative">
                <Lottie class="absolute top-[-5px] right-2" file="blink.json" :width="50" />
                <slot></slot>
            </div>
        </div>
    </div>
</template>

<script setup>

</script>

<style scoped>
.b-dotted {
    color: #FFEFE6;
    border-style: dotted;
    border-color: #FFEFAD;
}
</style>