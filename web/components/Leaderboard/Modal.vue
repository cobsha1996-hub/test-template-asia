<template>
    <Modal :show="show" @close="closeModal" clickClose containerClass="!bg-transparent !shadow-none"
      :maxWidth="isMobile ? 300 : 1000">
      <button type="button" class="modal_close_btn" @click="closeModal">
        <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-close  w-4 h-4"></Icon>
		    <img v-else class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close"/>
      </button>
      <div class="relative rounded-[10px] overflow-hidden leaderboard-main-container">
        <LeaderboardMain v-if="isFirstShow" />
      </div>
    </Modal>
  </template>
  
  <script setup>
  const config = useRuntimeConfig()
  const {t} = useI18n()
  const { isMobile } = useDevice()
  const props = defineProps({
    show: Boolean,
  });
  const emit = defineEmits(["close"])
  const closeModal = (e) => {
    emit("close")
  }
  
  const isFirstShow = ref(false)
  watch(() => props.show, () => {
    if (!isFirstShow.value) {
      isFirstShow.value = true
    }
  })
  </script>
  
  <style scoped> 
  .modal_close_btn {
      position: absolute;
      background-color: #ffffff;
      border-radius: 100%;
      width: 30px;
      height: 30px;
      top: 5px;
      right: 5px;
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1;
  }
  </style>
  