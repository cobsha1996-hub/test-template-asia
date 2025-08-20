<template>
    <div class="relative">
        <canvas :class="circleClass" ref="progressCircle"></canvas>
        <div style="top: 50%; transform: translateY(-50%);" class="absolute left-0 right-0 text-center mx-auto" :class="percentClass">{{ percent }} <span class="text-sm md:text-lg" :class="symbolsClass">%</span></div>
    </div>
</template>

<script setup>
    const props = defineProps({
        id: {
            type: String,
            default: 'circle'
        },
        percentage: {
            type: Number,
            default: 0
        },
        circleClass: {
            type: String,
        },
        percentClass: {
            type: String,
        },
        symbolsClass: {
            type: String,
        }
    })
    const ctx = ref()
    const width = 600
    const height = 600
    const radius = 250
    const deg0 = Math.PI * 1.5
    const percent = ref(0)
    const progressCircle = ref(0)

    watch(() => props.percentage, () => {
        animate()
    })

    const animate = (start = 0) => {
        setTimeout(() => {
            let endAngle = start * 2 * Math.PI / 100
            ctx.value.beginPath()
            ctx.value.arc(width/2,height/2,radius+1,-Math.PI/2, -Math.PI/2+endAngle)
            ctx.value.stroke()
            start++
            if (start <= props.percentage) {
                animate(start)
                percent.value = start
            } 
        }, 5)
    }

    const drawCircle = () => {
        const style = getComputedStyle(document.body)
        const progressStrokeStyle = style.getPropertyValue('--progress-stroke-style');
        const progressFillStyle = style.getPropertyValue('--progress-fill-style');

        ctx.value.beginPath()
        ctx.value.arc(width/2,height/2,radius,2*Math.PI,false)
        ctx.value.fillStyle = progressFillStyle;
        ctx.value.fill()
        ctx.value.lineWidth = 85
        ctx.value.strokeStyle = progressStrokeStyle;
        ctx.value.stroke()
    }

    const drawArc = () => {
        //create gradient
        const style = getComputedStyle(document.body)
        const color1 = style.getPropertyValue('--color-stop-1')
        const color2 = style.getPropertyValue('--color-stop-2')
        const gradient = ctx.value.createLinearGradient(0,600,0, 0)
        gradient.addColorStop(0, color2)
        gradient.addColorStop(1, color1)

        ctx.value.beginPath()
        ctx.value.arc(width/2,height/2,radius+3,deg0,deg0)
        ctx.value.strokeStyle = gradient
        ctx.value.lineWidth = 35
        ctx.value.lineCap = 'round'
        ctx.value.stroke()
    }

    onMounted(() => {
        const canvas = progressCircle.value
        ctx.value = canvas.getContext('2d')
        canvas.width = width
        canvas.height = height
        drawCircle()
        drawArc()
        animate()
    })
</script>
