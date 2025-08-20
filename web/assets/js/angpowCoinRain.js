const LAYERS = [
    {
        brightness: 0.6,
        scale: 1,
        scaleMobile: 0.50,
        speedScale: 0.5,
        zIndex: 1011,
    }, {
        brightness: 0.75,
        scale: 1,
        scaleMobile: 0.50,
        speedScale: 0.65,
        zIndex: 1012,
    }, {
        brightness: 0.85,
        scale: 1,
        scaleMobile: 0.50,
        speedScale: 0.8,
        zIndex: 1013,
    }, {
        brightness: 1,
        scale: 1,
        scaleMobile: 0.50,
        speedScale: 1,
        zIndex: 1014,
    }
]
const SPEED = 6

const randomLayer = () => {
    return Math.floor(Math.random() * LAYERS.length)
}

let angpows = []
let animationTimer = null
let windowHeight = 500
const init = ({count, angPowImageURL, onClick}) => {
    window.angpowCoinRain = true
    const minAngpowX = 15
    const maxAngpowX = window.innerWidth - 200 // 200 = angpow size + 15 offset padding
    windowHeight = window.innerHeight
    for (let i = 0; i < count; i++) {
        const angpowLayer = randomLayer()
        const angpowElement = document.createElement('img')
        angpowElement.src = angPowImageURL[Math.floor(Math.random() * angPowImageURL.length)]
        angpowElement.style.filter = `brightness(${LAYERS[angpowLayer].brightness})`
        
        if (window.innerWidth < 768) {
            angpowElement.style.transform = `scale(${LAYERS[angpowLayer].scaleMobile})`
        } else {
            angpowElement.style.transform = `scale(${LAYERS[angpowLayer].scale})` 
        }
        
        angpowElement.style.position = 'fixed'
        angpowElement.style.zIndex = LAYERS[angpowLayer].zIndex 
        let startingY = -100 + Math.random() * 300
        angpowElement.style.top = `${startingY}px`
        
        if (window.innerWidth < 768) {
            angpowElement.style.left = `${-80 + Math.floor(Math.random() * (window.innerWidth - 50))}px`
        } else {
            angpowElement.style.left = `${minAngpowX + Math.floor(Math.random() * maxAngpowX)}px`
        }
        
        angpowElement.style.cursor = 'pointer'
        angpowElement.style.userSelect = 'none'
        angpowElement.draggable = false
        angpowElement.onmousedown = onClick
        document.body.appendChild(angpowElement)
        angpows[i] = {
            el: angpowElement,
            speedScale: LAYERS[angpowLayer].speedScale,
            top: startingY
        }
    }
    animationTimer = setInterval(fall, 20)
}

let frame = 0

const fall = () => {
    frame += 1
    for (let i = 0; i < angpows.length; i++) {
        const angpow = angpows[i]
        const speed = SPEED * angpow.speedScale

        angpow.top += speed
        if (angpow.top > windowHeight) {
            angpow.top = 0
        }

        const rotateY = (frame + i * 10) % 360

        const scale = window.innerWidth < 768
            ? LAYERS[i % LAYERS.length].scaleMobile
            : LAYERS[i % LAYERS.length].scale

        angpow.el.style.transform = `rotateY(${rotateY}deg) scale(${scale})`
        angpow.el.style.top = `${angpow.top}px`
    }
}

const destroy = () => {
    clearInterval(animationTimer)
    animationTimer = null
    for(let i = 0; i < angpows.length; i++) {
        angpows[i].el.remove()
    }
    window.angpowCoinRain = false
}

export default {
    init,
    destroy
}