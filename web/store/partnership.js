import { defineStore } from "pinia";

export const usePartnershipStore = defineStore("partnership", {
    state: () => {
        return {
            data: {},
            settings: {},
            ready: false
        }
    },
    actions: {
        setPartners(payload) {
            Object.entries(payload.settings).forEach(([key, value]) => {
                this.settings[key] = {
                    display_sidemenu: null,
                    display_sidebarmenu: null,
                };

                value.forEach((item) => {
                    if (item.name === 'display_partnership_in_member_site_menu') {
                        this.settings[key].display_sidemenu = item.value === 1 ? true : false;
                    }
                    if (item.name === 'display_partnership_in_side_bar') {
                        this.settings[key].display_sidebarmenu = item.value === 1 ? true : false;
                    }
                })
            });
            Object.entries(payload.items).forEach(([key, value]) => {
                if (!this.data[key]) {
                    this.data[key] = {};
                }
                this.data[key] = {...value};
            });
            this.ready = true;
        },
    }
});