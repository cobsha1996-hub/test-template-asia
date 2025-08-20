const LAYERS = [
    {
        brightness: 0.6,
        scale: 0.2,
        scaleMobile: 0.2,
        speedScale: 0.5,
        zIndex: 1,
    }, {
        brightness: 0.75,
        scale: 0.3,
        scaleMobile: 0.3,
        speedScale: 0.65,
        zIndex: 2
    }, {
        brightness: 0.85,
        scale: 0.5,
        scaleMobile: 0.4,
        speedScale: 0.8,
        zIndex: 3
    }, {
        brightness: 1,
        scale: 0.7,
        scaleMobile: 0.5,
        speedScale: 1,
        zIndex: 4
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
    const minAngpowX = 15
    const maxAngpowX = window.innerWidth - 200 // 200 = angpow size + 15 offset padding
    windowHeight = window.innerHeight
    for (let i = 0; i < count; i++) {
        const angpowLayer = randomLayer()
        const angpowElement = document.createElement('img')
        angpowElement.src = angPowImageURL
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

const fall = () => {
    for(let i = 0; i < angpows.length; i++) {
        let newTop = angpows[i].top + SPEED * angpows[i].speedScale
        angpows[i].el.style.top = `${newTop}px`
        angpows[i].top = newTop > windowHeight ? 0 : newTop
    }
}

const destroy = () => {
    clearInterval(animationTimer)
    animationTimer = null
    for(let i = 0; i < angpows.length; i++) {
        angpows[i].el.remove()
    }
}

export default {
    init,
    destroy
}