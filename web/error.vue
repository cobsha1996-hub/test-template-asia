<script setup>
const props = defineProps({
  error: Object
})

if (process.server)
  console.error('Server Error:', props.error)

if (process.client) {
  const localePath = useLocalePath()
  const cookieLocale = useCookie('usrSelectedLang');
  cookieLocale.value = null;
  setTimeout(() => {
      navigateTo(localePath('/'), { redirectCode: 301 })
  }, 300)
  console.error('Error:', props.error)
}
</script>

<template>
  <div>
    <div style="color: transparent">
      
    </div>
  </div>
</template>