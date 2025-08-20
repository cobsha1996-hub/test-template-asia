<template>
    <div v-if="verify" class="user-status-pill" :class="[{'bg': isMobile}, verify]">
        <svg xmlns="http://www.w3.org/2000/svg" width="14.624" height="14" viewBox="0 0 14.624 14">
            <path d="M5.007,13.781,3.123,13.37a.646.646,0,0,1-.411-.266.634.634,0,0,1-.12-.471L2.781,10.7,1.5,9.226a.664.664,0,0,1,0-.89L2.781,6.863,2.592,4.928a.634.634,0,0,1,.12-.471.646.646,0,0,1,.411-.266L5.007,3.78,6,2.1a.636.636,0,0,1,.377-.291.767.767,0,0,1,.479.017l1.781.753,1.781-.753a.767.767,0,0,1,.479-.017.636.636,0,0,1,.377.291l.993,1.678,1.884.411a.646.646,0,0,1,.411.266.634.634,0,0,1,.12.471l-.188,1.935,1.284,1.473a.664.664,0,0,1,0,.89L14.494,10.7l.188,1.935a.634.634,0,0,1-.12.471.646.646,0,0,1-.411.266l-1.884.411-.993,1.678a.636.636,0,0,1-.377.291.767.767,0,0,1-.479-.017L8.637,14.98l-1.781.753a.767.767,0,0,1-.479.017A.636.636,0,0,1,6,15.459Zm2.432-3.048a.7.7,0,0,0,.959,0l2.911-2.911a.69.69,0,1,0-.976-.976L7.918,9.26l-.993-.976a.7.7,0,0,0-.959.017.7.7,0,0,0,0,.959Z" transform="translate(-1.325 -1.781)" fill="currentColor"/>
        </svg>
        <span class="ml-1 font-medium" style="font-size: 11px;">{{ $t(verify) }}</span>
    </div>
</template>

<script setup>
const { t } = useI18n()
const { isMobile } = useDevice()

//get verification
const dashboardStore = useDashboardStore()
const verify = computed(() => {
    if (dashboardStore.ready && dashboardStore.data.profile) {
        let vfy = dashboardStore.data.profile.verification
        if (vfy == '') {
            return 'pending'
        } else if (vfy == 'pending') {
            return 'in_process'
        } else if (vfy == 'approved') {
            return 'verified'
        } else if (vfy == 'rejected') {
            return 'rejected'
        }
    } 
})

</script>

<style scoped>
.user-status-pill {
    display: flex;
    border-radius: 4rem;
    align-items: center;
    border-width: 1px;
    border-style: solid;
    padding: 0.125rem 0.375rem;
}

.user-status-pill.verified {
    color: var(--status-green);
    border-color: var(--status-green);
}
.user-status-pill.pending {
    color: var(--status-yellow);
    border-color: var(--status-yellow);
}
.user-status-pill.rejected {
    color: var(--status-red);
    border-color: var(--status-red);
}
.user-status-pill.in_process {
    color: var(--status-blue);
    border-color: var(--status-blue);
}

.user-status-pill.verified.bg {
    background: var(--status-green-bg);
}
.user-status-pill.pending.bg {
    background: var(--status-yellow-bg);
}
.user-status-pill.rejected.bg {
    background: var(--status-red-bg);
}
.user-status-pill.in_process.bg {
    background: var(--status-blue-bg);
}
</style>