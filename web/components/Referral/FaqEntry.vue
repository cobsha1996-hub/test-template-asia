<template>
    <div>
        <div v-if="!loaded && !failed" class="px-4 py-3 faq-entry rounded-md">
            <div class="skeleton h-5"></div>
        </div>
        <div v-if="loaded && !failed">
            <Collapse>
                <template #head="{opened}">
                    <div class="flex gap-4 px-4 py-3 items-center text-sm faq-entry cursor-pointer transition-all duration-300 rounded-md"
                        :class="{'rounded-b-none': opened}"
                    >
                        <svg class="transition-all duration-300" :class="{'rotate-180': opened}" xmlns="http://www.w3.org/2000/svg" width="12" viewBox="0 0 14 18">
                            <path d="M-5970,13V8.5l7,5,7-5V13l-7,5Zm0-8.5V0l7,5,7-5V4.5l-7,5Z" transform="translate(-5956 18) rotate(180)" fill="currentColor"/>
                        </svg>
                        <span>{{title}}</span>
                    </div>
                </template>
                <template #body>
                    <div class="p-4 pl-11 text-xs md:text-sm faq-entry-content rounded-b-md" v-html="text"></div>
                </template>
            </Collapse>
        </div>
    </div>
</template>

<script setup>
import { getText } from '~/assets/js/cache';

const props = defineProps({
    title: {
        type: String,
        required: true
    },
    cacheKey: {
        type: String,
        required: true
    },
    textUrl: {
        type: String,
        required: true
    }
})

const loaded = useState(`${props.cacheKey}Loaded`, () => false)
const text = useState(props.cacheKey, '')
const {$getData} = useNuxtApp()

const failed = useState(`${props.cacheKey}Failed`, () => false)
onServerPrefetch(async () => {
	const data = await $getData(props.textUrl, props.cacheKey)
	if (data) {
		text.value = data
		loaded.value = true
	}
    else {
        failed.value = true
    }
})

const fetchText = async () => {
	try {
		const res = await getText(props.textUrl, props.cacheKey)
		if (res.status) {
			text.value = res.data
			loaded.value = true
            return
		}
        loaded.value = true
        failed.value = true
	}
	catch(err) {
		console.log(err)
        loaded.value = true
        failed.value = true
	}
}

onMounted(async () => {
	if (!text.value) {
		fetchText()
		return
	}
})
</script>