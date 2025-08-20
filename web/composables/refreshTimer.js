export const useRefreshTimer = ({seconds, storageKey}) => {
    const secondsLeft = ref(seconds)
    const ready = ref(false)
    const canStart = ref(true)
    onMounted(() => {
        secondsLeft.value = seconds
        let shouldContinue = false
        try {
            let lastCountdownTimeStamp = parseInt(window.localStorage.getItem(`_cd_${storageKey}`))
            if (!isNaN(lastCountdownTimeStamp)) {
                const now = Date.now()
                const secondsDifferenceFromLastCountdown = Math.floor((now - lastCountdownTimeStamp) / 1000)
                if (secondsDifferenceFromLastCountdown < seconds) {
                    secondsLeft.value = seconds - secondsDifferenceFromLastCountdown
                    shouldContinue = true
                }
            }
        }
        catch(err) {
            console.log(err)
        }
        finally{
            if (shouldContinue) {
                startTimer(true)
            }
            ready.value = true
        }
    })
    const otpTimeDisplay = computed(() => {
        if (!ready.value) return '-- : --'
        // convert otpTime to mm:ss
        let minutes = Math.floor(secondsLeft.value/ 60);
        if (minutes < 10) minutes = `0${minutes}`;
        let seconds = secondsLeft.value % 60;
        if (seconds < 10) seconds = `0${seconds}`;
        return `${minutes}:${seconds}`;
    })

    let timer = null

    /**
     * 
     * @param {Boolean} isContinue - set to true if previous countdown has not finish
     * @returns 
     */
    const startTimer = (isContinue) => {
        if (!canStart.value) return false
        clearInterval(timer)
        canStart.value = false
        timer = setInterval(() => {
            if (secondsLeft.value == 0) {
                clearTimer()
                return
            }
            secondsLeft.value--
        }, 1000)
        if (isContinue || !window.localStorage) return true
        try {
            window.localStorage.setItem(`_cd_${storageKey}`, Date.now())
        }
        catch(err) {
            console.log(err)
        }
        finally {
            return true
        }
    }

    const clearTimer = () => {
        clearInterval(timer)
        canStart.value = true
        secondsLeft.value = seconds
        timer = null
        window.localStorage.removeItem(`_cd_${storageKey}`)
    }

    onBeforeUnmount(() => {
        if (timer) {
            clearInterval(timer)
            timer = null
        }
    })

    return {canStart, otpTimeDisplay, startTimer, clearTimer}
}