<template>
  <NuxtLink class="blog-card w-full pb-3" :to="localePath(`/blog/${encodeURIComponent(props.blogData.url_title)}`)">
      <div class="relative">
          <span class="blog-card-type-badge absolute capitalize text-xs px-3 py-1 m-3" :class="{ 'skeleton h-6 w-20' : loading}">{{ blogData.type }}</span>
          <div class="blog-card-image" :class="{ 'skeleton' : loading}">
              <img v-if="!loading" :src="checkImg(blogData.small_img)" :alt="`${blogData.small_img}`" loading="lazy" class="object-cover">
          </div>
      </div>
      <div class="flex blog-details-container" :class="hideContent ? 'flex-col-reverse pb-3' : 'flex-col'">
        <div class="flex items-center gap-2 text-xs px-3 pt-3">
            <span class="blog-card-author font-bold" :class="{ 'skeleton h-6 w-20' : loading}">{{ blogData.author }}</span>
                <svg class="blog-card-dot" xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8">
                    <circle cx="4" cy="4" r="4" fill="currentColor"/>
                </svg>
            <span class="blog-card-publish-date uppercase" :class="{ 'skeleton h-6 w-20' : loading}">{{ blogData?.publish_date && formatDate(blogData.publish_date) }}</span>
        </div>
        <div class="px-3 pt-1">
            <span class="blog-card-title font-bold text-2xl" :class="{ 'skeleton h-8 w-full' : loading}">{{ blogData.title }}</span>
            <div class="hidden">{{ blogData.description }}</div>
            <div v-if="!hideContent" class="blog-card-description text-sm pb-3" :class="{ 'skeleton h-5 w-full' : loading}" v-html="blogData.description"></div>
        </div>
      </div>
  </NuxtLink>
</template>

<script setup>
const props = defineProps({
  blogData: {
      type: Object,
      default: {},
      required: false
  },
  loading: {
      type: Boolean,
      default: false,
      required: false
  },
  hideContent: {
    type: Boolean,
    default: false,
    required: false
  }
})

const config = useRuntimeConfig()
const localePath = useLocalePath();

const checkImg = (e) => {
if (e) {
  if (e.includes('https')) {
    return e;
  } else {
    return `${config.public.PUBLIC_FE_BUCKET}${e}`;
  }
} else {
  return `/${config.public.MERCHANT}/img/logo-black.png`;
}
}

const formatDate = (dateString) => {
const options = { year: 'numeric', month: 'long', day: 'numeric' };
const date = new Date(dateString);
return date.toLocaleDateString('en-US', options);
};
</script>

<style scoped>
.blog-card-image {
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-items: center;
  aspect-ratio: calc(600/360);
}

.blog-card-image img {
  width: 100%;
  height: 100%; 
  display: block; 
  object-fit: contain;
}

.blog-card-title {
  text-align: left;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  height: calc(2rem*1);
}

.blog-card-description {
  text-align: left;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  height: calc(1.25rem*3);
}

:deep(.blog-card-description img) {
  display: none;
}
</style>