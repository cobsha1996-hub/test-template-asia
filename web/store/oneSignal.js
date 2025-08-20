import { defineStore } from 'pinia'

export const useOneSignal = defineStore('oneSignal', {
    state: () => {
        return {
            oneSignalId: null,
            externalId: null,
            subscription: null
        }
    },
    actions: {
        async loadOneSignal() {
            const userStore = useUserStore()
            const { $api, $toast } = useNuxtApp()

            if (userStore.loggedIn) {
                const options = {
                    method: 'POST',
                    headers: {accept: 'application/json', 'content-type': 'application/json'},
                    body: JSON.stringify({
                        properties: {
                            country: 'PH',
                            language: 'en',
                        },
                        identity: {external_id: userStore.data.uid},
                    })
                  };

                    const res = await $fetch('https://api.onesignal.com/apps/e33f9108-b35d-40e3-9d15-e28fff7445c2/users', options)

                    this.externalId = res.identity.external_id,
                    this.oneSignalId = res.identity.onesignal_id

                    const param = {
                        uid: userStore.data.uid,
                        oneSignalId: res.identity.onesignal_id
                    }

                    const resOneSignal = await $api('user/crm-one-signal', param)
                    if (!resOneSignal.status) {
                        $toast(resOneSignal.status, resOneSignal.msg)
                        return
                    }

                    const resOneSignalToken = await $api('user/update-signal-token', param)
                    if (!resOneSignalToken.status) {
                        $toast(resOneSignalToken.status, resOneSignalToken.msg)
                        return
                    }
            }
        },
        async getUser() {
            const userStore = useUserStore()

            if (userStore.loggedIn) {
                const options = {
                    method: 'GET',
                    headers: {
                        accept: 'application/json', 
                        'content-type': 'application/json', 
                        'Authorization': 'Basic YTY2NWYxZTUtOGQxNi00OWQwLTk0OGMtOGQ2NTg5MTAzMzk1'
                    },
                };

                try {
                    const response = await fetch(`https://api.onesignal.com/apps/e33f9108-b35d-40e3-9d15-e28fff7445c2/users/by/external_id/${this.externalId}`, options)
                    const data = await response.json()
                    this.subscription = data

                } catch (error) {
                    console.log(error)
                }
            }
        },
        async createSub() {
            const userStore = useUserStore()

            if (userStore.loggedIn) {
                const options = {
                    method: 'POST',
                    headers: {
                        accept: 'application/json', 
                        'content-type': 'application/json'
                    },
                    body: JSON.stringify({
                        subscription: {
                            app_id: 'e33f9108-b35d-40e3-9d15-e28fff7445c2',
                            type: 'ChromePush',
                            token: 'pushToken',
                            enabled: true,
                            notification_types: 1,
                            session_time: 60,
                            session_count: 1,
                            app_version: '1.0.0',
                            device_model: '',
                            device_os: '',
                            test_type: 0,
                            sdk: '5.0.0',
                            rooted: false,
                            web_auth: 'string',
                            web_p256: 'string'
                        }
                    })
                };

                try {
                    const response = await fetch(`https://api.onesignal.com/apps/e33f9108-b35d-40e3-9d15-e28fff7445c2/users/by/external_id/${this.externalId}/subscriptions`, options)
                    const data = await response.json()
                    console.log(data)
                } catch (error) {
                    console.log(error)
                }
            }
        }
    }
})