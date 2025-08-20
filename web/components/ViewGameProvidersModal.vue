<template>
  <Modal :show="show" @close="closeModal" clickClose containerClass="!bg-transparent !shadow-none md:!p-4 !p-0"
    :maxWidth="isMobile ? 300 : 800">
    <button v-if="!isMobile" type="button" class="modal_close_btn" @click="closeModal">
      <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close"/>
    </button>
    <div class="bg-[#242424]">
      <div v-if="!isMobile">
        <div class="bg-leaderboard-modal flex items-center gap-2 text-lg py-[10px] px-[20px] justify-start">
          <div class="cursor-pointer" @click="closeModal">
            <svg version="1.0" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 512 512"><path d="M362 1.7c-3.9 1.3-19.8 16.8-123.8 120.7C128.7 231.7 118.8 241.9 117 246.8c-2.5 6.7-2.5 11.7 0 18.4 1.8 4.9 11.7 15.1 121.2 124.4 114.1 114 119.5 119.3 124.7 120.9 21.4 6.9 40.8-14.7 31.5-35.2-1.1-2.5-37.7-39.8-109.3-111.5L177.5 256l107.6-107.7C355.2 78 393.3 39.2 394.4 36.8c6.1-13.5-.4-29.7-14-34.8C374-.3 368.3-.4 362 1.7z" fill="#fff"/></svg>
          </div>
          <div class="flex">
            <span>{{ $t("supported_game_provider") }}</span>
          </div>
        </div>
        <div v-if="list.length > 0" class="py-[5px] px-[20px] bg-[#1e1e1e]">
          <Marquee>
            <div class="flex gap-x-5">
              <div v-for="r in list" :key="r.ranking"
                class="text-[#fff] text-[13px] md:text-sm flex items-center flex-shrink-0 grow-0">
                <img class="w-[15px] mr-1" src="~/assets/img/leaderboard/time_icon.png" />
                <span>{{ r.completed_date }} {{ r.username }} {{ $t("deposit") }}
                  {{ $fn(r.total_amount, 2) }}</span>
              </div>
            </div>
          </Marquee>
        </div>
      </div>
      <div v-else>
        <div class="flex items-center justify-end">
          <button type="button" class="flex p-2 m-2" @click="closeModal">
            <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close"/>
          </button>
        </div>
        <div class="flex items-center justify-center py-2">
          <span class="text-primary text-lg font-bold">{{$t("supported_game_provider")}}</span>
        </div>
      </div>
      <div class=" overflow-y-auto">
        <div class="grid grid-cols-4 items-center justify-around gap-3 px-4">
          <div v-for="p in providers">
            <img class="w-20 mx-auto" :src="`${config.public.COMMON_BUCKET}game/provider${config.public.GAME_PROVIDER_LOGO}/${p}.png`" alt="" />
          </div>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script setup>
const { isMobile } = useDevice();

const config = useRuntimeConfig();
const props = defineProps({
  show: Boolean,
  list: Object,
  providers: Array
});

const emit = defineEmits(["close"]);
const closeModal = (e) => {
  emit("close");
};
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
