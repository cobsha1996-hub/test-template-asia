<template>
    <div class="mb-4">
        <div v-if="!userStore.loggedIn" class="mx-auto max-w-[600px]">
            <DForm @submit="login">
                <div class="my-3 ">
                    <input type="text" id="auto-login-username-inp" v-model="form.username" class="o-input" :placeholder="$t('username')" autocapitalize="off"/>
                    <DError v-model="form.username" required />
                </div>
                <div class="my-3 ">
                    <input type="password" v-model="form.password" id="auto-login-password-inp" class="o-input" :placeholder="$t('password')" />
                    <DError v-model="form.username" required />
                </div>
                <div class="flex justify-center">
                    <div class="relative mx-auto">
                        <button :disabled="loading" ref="autoLoginBtn" id="auto-login-btn" class="btn primary">{{ $t('login') }}</button>
                        <Spinner v-if="loading" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    </div>
                </div>
            </DForm>
        </div>
        <div v-else class="my-3 flex justify-between">
            <div class="text-text-light">{{ userStore.data?.username }}</div>
            <div class="relative">
                <button @click="logout" ref="autoLogoutBtn" :disabled="loading" id="auto-logout-btn" class="btn primary">{{ $t('logout') }}</button>
                <Spinner v-if="loading" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
        </div>
    </div>
</template>

<script setup>
const userStore = useUserStore();
const localePath = useLocalePath();
const loading = ref(false);
const autoLoginBtn = ref(null);
const props = defineProps({
    loginBtn: Boolean
})

const form = ref({
    username: '',
    password: ''
})

const pageHandler = () => {

}

provide('pageHandler', pageHandler)

const login = async (e) => {
    if (!e.isValid) return
    loading.value = true
    const res = await userStore.login(
        {
            username: form.value.username,
            password: form.value.password
        }
    )
    loading.value = false
    if (!res.status) {
        form.value.username = ''
        form.value.password = ''
    }
}

const logout = () => {
    loading.value = true
    userStore.logout(localePath('/auto-game?automation=1920'))
    loading.value = false
}

watch(() => props.loginBtn, (val) => {
    if (val) {
        autoLoginBtn.value.click()
    }
})
</script>