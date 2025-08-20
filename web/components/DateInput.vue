<template>
	<div class="o-input-wrapper right">
		<div class="mobile-big o-input dateinput" :class="[selectClass,{focus: isFocused, 'disabled': disabled}]" style="display: inline-flex;" ref="oInput" @click="handleClick">
			<input
				type="tel"
				pattern="[0-9]*"
				inputmode="numeric"
				class="date-year-input o-number"
				placeholder="YYYY"
				ref="yearInput"
				id="yearId"
				v-model="year"
				:min="yearMin"
				:max="yearMax"
				autocomplete="off"
				@input="yearHandler"
				@blur="blurHandler"
				@focus="focusHandler"
				:disabled="disabled"
			/>
			<div class="date-slash">/</div>
			<input
				type="tel"
				pattern="[0-9]*"
				inputmode="numeric"
				class="date-day-input o-number"
				placeholder="MM"
				ref="monthInput"
				id="monthId"
				v-model="month"
				min="1"
				max="12"
				autocomplete="off"
				@input="monthHandler"
				@blur="blurHandler"
				@focus="focusHandler"
				@keydown="(e) => handleKeyDown(e, 'month')"
				:disabled="disabled"
			/>
			<div class="date-slash">/</div>
			<input
				type="tel"
				pattern="[0-9]*"
				inputmode="numeric"
				class="date-day-input o-number"
				placeholder="DD"
				ref="dayInput"
				id="dayId"
				v-model="day"
				min="1"
				max="31"
				autocomplete="off"
				@input="dayHandler"
				@blur="blurHandler"
				@focus="focusHandler"
				@keydown="(e) => handleKeyDown(e, 'day')"
				:disabled="disabled"
			/>
		</div>
		<div v-if="icon" class="o-icon right !right-6 pointer-events-none">
			<Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-calendar w-[17px] md:w-[20px]"></Icon>
			<svg v-else class="w-[17px] md:w-[20px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 27.429">
				<path d="M8.143,3.429h7.714V1.286a1.286,1.286,0,1,1,2.571,0V3.429h2.143A3.43,3.43,0,0,1,24,6.857V24a3.432,3.432,0,0,1-3.429,3.429H3.429A3.43,3.43,0,0,1,0,24V6.857A3.428,3.428,0,0,1,3.429,3.429H5.571V1.286a1.286,1.286,0,0,1,2.571,0ZM2.571,24a.858.858,0,0,0,.857.857H20.571A.86.86,0,0,0,21.429,24V10.286H2.571Z" fill="#2a2a2a"/>
			</svg>
		</div>
	</div>
</template>

<script setup>
const config = useRuntimeConfig()
const props = defineProps({
	modelValue: {
		type: String,
		required: true
	},
	disabled: Boolean,
	selectClass: String,
	icon: {
		type: Boolean,
		default: true
	}
})
const yearMin = ref(1890)
const yearMax = ref(3000)
onMounted(() => {
	const thisYear = new Date().getFullYear()
	yearMax.value = thisYear
})

const blinkRed = (el) => {
	if (!el) return
	el.style.color = 'var(--danger)'
	setTimeout(() => {
		el.style.color = 'var(--o-text)'
	}, 350)
}
const yearInput = ref(null)
const year = ref('')
const yearHandler = (e) => {
	let val = e.target.value
	if (val.length < 4) return
	if (val.length > 4) {
		val = val.slice(-4)
	}
	let yearVal = parseInt(val)
	if (yearVal < yearMin.value) {
		yearVal = yearMin.value
		blinkRed(yearInput.value)
	}
	else if (yearVal > yearMax.value) {
		yearVal = yearMax.value
		blinkRed(yearInput.value)
	}
	year.value = yearVal
	if (val.length == 4) monthInput.value.focus();

	nextTick(() => {
		if (year.value && month.value) {
			if (parseInt(day.value) > parseInt(lastDay.value)) {
				blinkRed(dayInput.value)
				day.value = lastDay.value;
			}
		}
	})
}

const monthInput = ref(null)
const month = ref('')
const monthHandler = (e) => {
	if (!e.target.value) return;
	if (e.target.value.length < 2) return;
	let val = e.target.value;
	if (val.length > 2) {
		val = val.slice(-2)
	}
	let monthVal = parseInt(val)
	if (monthVal < 1) {
		monthVal = '01'
		blinkRed(monthInput.value)
	}
	else if (monthVal > 12) {
		monthVal = '12'
		blinkRed(monthInput.value)
	}
	month.value = monthVal
	if (val.length == 2) dayInput.value.focus();
	
	nextTick(() => {
		if (parseInt(day.value) > parseInt(lastDay.value)) {
			blinkRed(dayInput.value)
			day.value = lastDay.value;
		}
	})
}

const lastDay = computed(() => {
	if (year.value && month.value) return new Date(parseInt(year.value), parseInt(month.value), 0).getDate();
	return 31;
})

const dayInput = ref(null)
const day = ref('')
const dayHandler = (e) => {
	if (!e.target.value) return;
	if (e.target.value.length < 2) return;
	let val = e.target.value
	if (val.length > 2) {
		val = val.slice(-2)
	}
	let dayVal = parseInt(val)
	if (dayVal < 1) {
		dayVal = '01'
		blinkRed(dayInput.value)
	}
	else if (dayVal > lastDay.value) {
		dayVal = `${lastDay.value}`
		blinkRed(dayInput.value)
	}
	day.value = dayVal
	if (val.length == 2) dayInput.value.blur();
}

const handleKeyDown = (e, input) => {
	if(['1','2','3','4','5','6','7','8','9','0', 'Backspace', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].indexOf(e.key) == -1) {
		e.preventDefault();
		return
	}

	if (e.code == 'Backspace' || e.key == 'Backspace') {
		if (e.target.value.length < 1 && input == 'day') {
			monthInput.value.focus()
			return
		}
		if (e.target.value.length < 1 && input == 'month') {
			yearInput.value.focus()
		}
	}
}

const emit = defineEmits(['update:modelValue'])

const isFocused = ref(false)
const blurHandler = (e) => {
    isFocused.value = false;

	if (month.value) month.value = String(month.value).padStart(2,0);
	if (day.value) day.value = String(day.value).padStart(2,0);
	
	if (e.relatedTarget?.id && ['yearId','monthId','dayId',].includes(e.relatedTarget.id)) {
		if (day.value && parseInt(day.value) > parseInt(lastDay.value)) {
			blinkRed(dayInput.value)
			day.value = lastDay.value;
		}
		return;
	}

	emit('update:modelValue', `${year.value}-${month.value}-${day.value}`);
}

const highlightInput = (targetInput) => {
	const endPos = targetInput.value.length
	targetInput.setSelectionRange(0, endPos)
}
const focusHandler = (e) => {
	highlightInput(e.target)
    isFocused.value = true
}

watch(() => props.modelValue, (n) => {
	if (typeof n != 'string') {
		year.value = ''
		month.value = ''
		day.value = ''
		return
	}
	const match = n.match(/^\d{4}\-(0[1-9]|1[012])\-(0[1-9]|[12][0-9]|3[01])$/)
	if (match) {
		const dateComp = n.split('-')
		year.value = dateComp[0]
		month.value = dateComp[1]
		day.value = dateComp[2]
	}
	else {
		year.value = ''
		month.value = ''
		day.value = ''
	}
}, {
	immediate: true
})

const oInput = ref()
const handleClick = (e) => {
	if (e.target != oInput.value) return
	if (day.value) {
		dayInput.value.focus()
	}
	else if (month.value) {
		monthInput.value.focus()
	}
	else {
		yearInput.value.focus()
	}
}
</script>

<style scoped>
.date-year-input {
	width: 3rem;
	transition: all 0.3s;
	outline: none;
	background-color: transparent;
}
.date-month-input {
	width: 2rem;
	transition: all 0.3s;
	outline: none;
	background-color: transparent;
}
.date-day-input {
	width: 2rem;
	transition: all 0.3s;
	outline: none;
	background-color: transparent;
}
.date-slash {
	margin: 0 0.5rem;
}

.date_input_right input {
	text-align: right;
}
</style>