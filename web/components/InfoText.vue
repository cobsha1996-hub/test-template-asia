<template>
    <div>
		<div class="html-content-wrapper" :class="isMobile ? 'pt-5 mobile' : ''">
			<div v-if="loaded">
				<div ref="htmlContent" :class="textClass ? `${textClass}_infotext` : ''" v-html="text"></div>
			</div>
			<div v-else>
				<div class="skeleton h-6 rounded mb-4"></div>
				<div class="skeleton h-6 rounded mb-4"></div>
				<div class="skeleton h-6 rounded mb-4"></div>
				<div class="skeleton h-6 rounded mb-4"></div>
			</div>
		</div>
	</div>
</template>


<script setup>
import { getText } from '~/assets/js/cache';
const { isMobile } = useDevice();

const props = defineProps({
    cacheKey: {
        type: String,
        required: true
    },
    textUrl: {
        type: String,
        required: true
    },
	textClass: {
		type: String,
	}
})

const emit = defineEmits(['textHandler'])
const loaded = useState(`${props.cacheKey}Loaded`, () => false)
const text = useState(props.cacheKey, '')
const {$getData} = useNuxtApp()

const htmlContent = ref()

const htmlContentComputed = computed(() => {
	return htmlContent.value
})

watch(htmlContentComputed, (newVal) => {
	if (newVal) {
		const table = document.querySelectorAll('table');
		table.forEach((el) => {
			if (el && el.parentElement) {
				el.parentElement.style.width = '100%';
				el.parentElement.style.overflowX = 'auto';
			}
		})
	}
})

onServerPrefetch(async () => {
	const data = await $getData(props.textUrl, props.cacheKey)
	if (data) {
		text.value = data
		loaded.value = true
	}
})

const fetchText = async () => {
	try {
		const res = await getText(props.textUrl, props.cacheKey)
		if (!res.status) {
			emit('textHandler');
			return
		}
		if (res.status) {
			text.value = res.data
			loaded.value = true
			if (!text.value) {
				emit('textHandler');
			}
		}
	}
	catch(err) {
		console.log(err)
	}
}

onMounted(async () => {
	if (!text.value) {
		fetchText()
		return
	}
})
</script>

<style scoped>
.html-content-wrapper :deep(h1) {
	@apply text-xl md:text-2xl mb-4;
}

.html-content-wrapper :deep(h2) {
	@apply mt-4 md:mt-6 md:text-lg mb-2;
}

.html-content-wrapper :deep(h3) {
	@apply mt-3 md:mt-4 mb-2
}

.html-content-wrapper :deep(p), .html-content-wrapper :deep(li) {
	@apply text-xs md:text-sm mb-2;
}

.html-content-wrapper :deep(ol), .html-content-wrapper :deep(ul) {
	padding-left: 1.5rem;
}

.html-content-wrapper :deep(ul) {
    list-style: disc;
}
.html-content-wrapper :deep(ol) {
    list-style: decimal;
}

.html-content-wrapper :deep(ol li), .html-content-wrapper :deep(ul li) {
	padding-left: 0.5rem;
}

* .html-content-wrapper :deep(table)  {
    border-width: 0;
    border-style: solid;
    border-color: inherit;
}

* .html-content-wrapper :deep(tbody),
* .html-content-wrapper :deep(tr),
* .html-content-wrapper :deep(td) {
    border-width: 1px;
    border-style: solid;
    border-color: inherit;
}
</style>