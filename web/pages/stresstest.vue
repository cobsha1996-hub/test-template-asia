<template>
    <div class="stress_img_container">
        <!-- SIMULATE 2.5mb of image load, duplicate if needed more-->
        <img :src="'/img/stress-test.jpg?stress_1=' + Date.now()" />
        {{ testValue }}
    </div>
</template>

<script setup>
definePageMeta({
    layout: "none",
});

const config = useRuntimeConfig()
const route = useRoute()
const localePath = useLocalePath();

if (config.public.MERCHANT != 'finbet8' || route.query.secret != 'jajadask11239')
    navigateTo(localePath('/'));

const testValue = ref([])

//to simulate X amount of simple calculations and array manipulations in serverside
//1000
for (let i = 1000; i > 0; i--) {
    testValue.value.push(Math.random() + Math.random());
}

if(process.server)
console.log("server-side done")

onMounted(() => {
    console.log('client ready')
    setTimeout(async () => {
        location.reload();
    }, 5000)
})

</script>