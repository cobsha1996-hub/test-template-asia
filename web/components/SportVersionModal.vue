<template>
    <FullScreenOverlay :show="show" @close="handleClose" clickClose>
        <div class="px-4">
            <div class="bg-modal relative p-4 sm:p-5 rounded-[5px] w-full shadow-lg max-w-[500px]">
                <div class="flex justify-end mb-2">
                    <button @click="handleClose">
                        <img src="~/assets/img/icons/close.svg" class="w-4 h-4" alt="close"/>
                    </button>
                </div>
                <div class="text-xs md:text-sm">
                    <div>{{ $t('choose_game_version_text_1') }}</div>
                    <div class="mt-4">{{ $t('choose_game_version_text_2') }}</div>
                    <div class="mt-1">{{ $t('choose_game_version_text_3') }}</div>
                </div>
                <div class="mt-10 grid grid-cols-2 gap-4 text-sm mb-1">
                    <button class="desktop-version btn primary bg-main !py-3" @click="playGame('desktop')">{{$t('desktop_version')}}</button>
                    <button class="mobile-version btn primary bg-main !py-3" @click="playGame('mobile')">{{$t('mobile_version')}}</button>
                </div>
            </div>
        </div>
    </FullScreenOverlay>
</template>

<script setup>
const props = defineProps({
    show: Boolean,
    game: Object
})

const emit = defineEmits(['close'])
const handleClose = () => {
    emit('close')
}

const gamesStore = useGamesStore()
const playGame = (deviceVersion) => {
    if (typeof gamesStore.standbyGame != 'object') return
    let game = {...gamesStore.standbyGame}
    game.force_user_agent = deviceVersion
    gamesStore.playGame(game)
    gamesStore.showVersionModal = false
}


</script>