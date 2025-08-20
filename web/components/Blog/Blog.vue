<template>
  <div>
      <div v-if="isMobile" class="flex items-center justify-center w-full sticky top-0 left-0 z-50 h-[55px] uppercase text-lg mobile-blog-header">
        <button @click="onBack" class="header_back_btn">
          <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-back w-[14px] align-middle"></Icon>
          <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="w-[14px]">
              <path fill="currentColor" fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
          </svg>
        </button>
        {{ $t("blog") }}
      </div>
      <MarqueeAnnounce v-if="!isMobile"></MarqueeAnnounce>
      
      <div class="container">
        <div class="mt-7 flex justify-between">
          <div class="blog-head-title items-center justify-center flex mt-0 md:mt-2 min-w-[120px] md:min-w-[130px] font-medium md:font-bold text-base py-[5px] md:py-[10px] px-[10px] md:px-[20px]">
            {{ $t("casino_blog") }}
          </div>

          <div class="block md:hidden">
            <!-- <span class="font-bold pt-1">{{ search_text.slice(0,20) }}<span v-if="search_text.length>20">....</span></span> -->
            <div class="mt-1" @click="showsearch()">
              <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-search"></Icon>
              <svg v-else class="blog-search-toggle-icon" height="22px" width="22px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.6725 16.6412L21 21M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
            </div>
          </div>

          <div class="hidden md:block relative ml-3 pb-2">
            <input v-model="search_text" type="text" :placeholder="$t('search_article_dot')" class="blog-search-input border h-[40px] w-[250px] rounded-lg ps-4 pr-10 text-sm" autocapitalize="off" />
            <button type="button" @click="() => blog_search_text = search_text">
                <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-search blog-search-icon absolute items-center right-3 top-3"></Icon>
		            <svg v-else xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 20.058 21.472" class="blog-search-icon absolute items-center right-3 top-3">
                <g transform="translate(-10.5 -7)">
                  <path d="M18.632,11.919a7.249,7.249,0,0,1-7.066,7.419A7.249,7.249,0,0,1,4.5,11.919,7.249,7.249,0,0,1,11.566,4.5a7.249,7.249,0,0,1,7.066,7.419Z" transform="translate(7.5 4)" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" />
                  <path d="M29.586,29.586l-4.611-4.611" transform="translate(-1.148 -3.235)" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" />
                </g>
              </svg>
            </button>
          </div>
        </div>
        <div class="blog-head-border border-b-[3px] mb-0 md:mb-4"></div>

        <div v-if="searchVisible" class="block md:hidden relative mt-1 mb-1 w-full">
          <input v-model="search_text" type="text" :placeholder="$t('search_article_dot')" class="blog-search-input border h-[40px] w-full rounded-lg ps-4 pr-10 text-sm" @keyup.enter="blog_search_text = search_text" autocapitalize="off" />
          <button type="button" @click="blog_search_text = search_text">
            <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-search blog-search-icon absolute items-center right-3 top-3"></Icon>
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 20.058 21.472" class="blog-search-icon absolute items-center right-3 top-3">
              <g transform="translate(-10.5 -7)">
                <path d="M18.632,11.919a7.249,7.249,0,0,1-7.066,7.419A7.249,7.249,0,0,1,4.5,11.919,7.249,7.249,0,0,1,11.566,4.5a7.249,7.249,0,0,1,7.066,7.419Z" transform="translate(7.5 4)" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" />
                <path d="M29.586,29.586l-4.611-4.611" transform="translate(-1.148 -3.235)" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" />
              </g>
            </svg>
          </button>
        </div>

        <div class="flex gap-4 md:gap-6 px-0 md:px-4 max-w-full overflow-x-auto light-scrollbar-h blog-type-btn-container">
          <button v-for="(category, index) in categories" :key="index" @click="selectCategory(index)" class="blog-type-btn py-3 text-base capitalize whitespace-nowrap" :class="{ 'active': selectedCategory == category }">{{ category }}</button>
        </div>

        <div class="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6 mt-2 md:mt-4">
          <template v-if="!loading" v-for="blogData in catList">
            <BlogCard :blogData="blogData" />
          </template>
          <div v-else v-for="i in ( isMobile ? 3 : 6)">
            <BlogCard :loading="true" />
          </div>
        </div>
        <div class="mt-5 w-full">
          <PaginationGame :totalPage="totalPage" :value="currentPage" @change="paginate"></PaginationGame>
        </div>
      </div>
  </div>
</template>

<script setup>
const { isMobile } = useDevice()
const router = useRouter()
const config = useRuntimeConfig()
const categories = ref([])
const search_text = ref('')
const blog_search_text = ref('')
const props = defineProps({
  loading: {
    type: Boolean,
    default: true
  },
  data: Array,
  dataCategory: {
    type: Array,
    default: []
  }
})

const currentPage = ref(1);
const totalPage = ref(1)

const buildPagination = (array, page_size, page_number) => {
  totalPage.value = Math.ceil(array.length / page_size);
  return array.slice((page_number - 1) * page_size, page_number * page_size);
}
const previousCat = ref('All')
const catList = computed(() => {
  let tabfilterData = []
  if (previousCat.value != selectedCategory.value) {
    currentPage.value = 1
    previousCat.value = selectedCategory.value
  }
  if (Array.isArray(props.data)) {
    if (selectedCategory.value == "All") {
      tabfilterData = props.data.filter((e) => (e.title.toLowerCase().includes(blog_search_text.value.toLowerCase()) || e.type.toLowerCase().includes(blog_search_text.value.toLowerCase())))
    } else if (selectedCategory.value) {
      tabfilterData = props.data.filter((e) => e.display == selectedCategory.value)
      tabfilterData = tabfilterData.filter((e) => (e.title.toLowerCase().includes(blog_search_text.value.toLowerCase()) || e.type.toLowerCase().includes(blog_search_text.value.toLowerCase())))
    }
  }
  return buildPagination(tabfilterData, 9, currentPage.value)
})

const paginate = (e) => {
  currentPage.value = e;
}

const searchVisible = ref(false);

const showsearch = () => {
  searchVisible.value = !searchVisible.value;
};

const selectedCategory = ref("All");

const selectCategory = (index) => {
  selectedCategory.value = categories.value[index];
};

watch(() => props.data, () => {
  let category = [];
  const uniqueTypes = new Set();
  
  if (props.dataCategory.length == 0) {
    for (let i = 0; i < props.data?.length || 0; i++) {
      const type = props.data[i].type;
      
      if (!uniqueTypes.has(type)) {
        category.push(type); 
        uniqueTypes.add(type); 
      }
    }
  } else {
    category = props.dataCategory
  }

  const all = 'All'
  if (!category.includes(all)) category.unshift(all)
  categories.value = category
}, {
  immediate:true
})

const onBack = () => {
  if (!window.history.state.back) {
    router.replace(localePath('/'))
  } else {
    router.back()
  }
}
</script>