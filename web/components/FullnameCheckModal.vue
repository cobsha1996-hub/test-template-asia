<template>
    <Modal :show="show">
        <div class="py-4">
            <DForm @submit="submitHandler" novalidate>
                <div class="text-center text-sm md:text-base">
                    {{ $t('enter_your_fullname') }}
                </div>
                <div class="text-xs md:text-sm text-center py-6">{{ $t('add_fullname_first') }}</div>
                <input type="text" class="o-input fullname-input-box" :placeholder="$t('fullname')" v-model="fullname" autocapitalize="off">
                <DError class="mt-1" v-model="fullname" required maxlength="128" minlength="3" />

                <div v-if="!updating" class="mt-4 md:mt-6 flex items-center gap-3">
                    <button type="button" class="btn cancel grow text-center" @click="backHandler">{{ $t('cancel') }}</button>
                    <button type="submit" class="btn primary grow" >{{ $t('submit') }}</button>
                </div>
                <div v-else class="mt-4 md:mt-6">
                    <Spinner />
                </div>
            </DForm>
        </div>
    </Modal>
</template>

<script setup>
const dashboardStore = useDashboardStore()
const config = useRuntimeConfig();
const { $api, $toast } = useNuxtApp()
const {t} = useI18n()
const mainStore = useMainStore()

const localePath = useLocalePath()
const router = useRouter()
const backHandler = () => {
    if(mainStore.noScrollCount > 1)
    mainStore.noScrollCount--;

    if (config.public?.IS_LITE_MODE) {
        router.replace(localePath('/'))
    } else {
        if (!window.history.state.back) {
            router.replace(localePath('/'))
        } else {
            router.back()
        }
    }
}

const emit = defineEmits(['status'])

const fullname = ref('')
const updating = ref(false)

const submitHandler = async (e) => {
    if (!e.isValid || updating.value) return
    updating.value = true
    const res = await $api('user/update-fullname', { fullname: fullname.value })
    if (!res.status) {
        updating.value = false
        $toast(false, res.msg)
        return
    }
    $toast(true, t('profile_changed_successfully'))
    emit('status')
    dashboardStore.init(true)
    updating.value = false
}

const show = computed(() => {
    if (!dashboardStore.ready) {
    return false
    }
    if (!['66thb'].includes(config.public.MERCHANT) && dashboardStore.data.is_login && !dashboardStore.data.profile.first_name) {
        if(config.public.MERCHANT == 'aw8' && dashboardStore?.data?.currency == 'THB'){
            return false
        }
        mainStore.noScrollCount = 1
        return true
    }
    return false
})
</script>