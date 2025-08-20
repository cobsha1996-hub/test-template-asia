<template>
    <div>
        <div v-if="isMobile" class="px-3 py-2 deposit-topbar">
            <div class="mt-1 z-10" @click="onBack">
                <Icon class="icon-back"></Icon>
            </div>
            <div class="absolute left-1/2 transform -translate-x-1/2">
                <span class="quick_nav_title uppercase">{{ $t('deposit') }}</span>
            </div>
        </div>
        <div class="text-xl hidden md:block uppercase quick_select_text">
            {{ $t('deposit') }}
        </div>
        <div :class="isMobile ? 'pt-6' : ''" class="md:grid xl:grid-cols-5 md:grid-cols-1 gap-6">
                <div v-if="!needAddBank" class="xl:col-span-3 relative px-[15px] md:px-0 w-full" :class="isMobile ? 'mb-20' : ''">
                <div class="flex justify-between items-center">
                    <div class="upload_slip_text py-2 hidden md:block">
                        {{ depositManualStep && depositManualStep == 3 && !isQrDeposit ? $t('upload_slip') : '' }}
                    </div>
                    <div class="upload_slip_text py-2 block md:hidden mt-6 md:mt-0">
                        {{ depositManualStep && depositManualStep == 3 ? $t('upload_slip') : '' }}
                    </div>
                </div>
                <template v-if="depositStep == 1">
                    <img class="w-full mb-12" :src="$pub('/img/deposit/deposit-ack.png')" alt="deposit_ack">
                    <div class="w-full flex justify-center">
                        <button type="button"
                            class="deposit_ok_btn rounded-full text-sm md:text-base font-medium px-5 py-3 w-full md:w-[70%]"
                            @click="depositAckAction">{{ $t('acknowledge') }}</button>
                    </div>
                </template>
                <template v-if="depositStep == 20">
                    <div v-if="!showBankTransferInfo && depositManualStep != 3"
                        class="py-1 md:py-2 deposit_channel_text">
                        {{ $t('deposit_method') }}
                    </div>
                    <div v-else class="md:py-2 p-0">

                    </div>
                    <!-- Methods List -->
                    <div v-if="rendering" class="xl:col-span-2">
                        <div v-if="(!showBankTransferInfo && depositManualStep != 3)" class="flex flex-col gap-2">
                            <!-- Deposit Methods -->
                            <div class="flex gap-2 overflow-x-auto no-scrollbar py-2" ref="depositMethodList">
                                <div v-for="(m, i) in methods" :key="i"
                                    class="deposit-method-button rounded-md relative cursor-pointer transition-all duration-200"
                                    :class="`${selectedMethodIndex == i ? 'selected-deposit-method-border' : 'deposit-border'} ${isMobile ? '' : 'min-w-[185px] h-[96px]'}`"
                                    @click="selectMethod(i)">
                                    <!-- Checkmark -->
                                    <div v-if="selectedMethodIndex === i"
                                        class="absolute top-0 right-0 w-[18px] h-[18px] bg-[var(--primary)] checkmark-bg  rounded-bl-[14px] rounded-tr-[4px] flex items-center justify-center pl-1 pb-1">
                                        <svg class="w-[10px] h-[10px] text-white" fill="none" stroke="currentColor"
                                            stroke-width="3" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <!-- Method Image -->
                                    <div class=" flex justify-center items-center rounded-t-[5px] overflow-hidden"
                                        :class="isMobile ? 'h-[44px] w-[110px]' : 'h-[63px]'">
                                        <img class="object-contain w-full" draggable="false"
                                            :src="`${config.public.COMMON_BUCKET}bank_image3/${m.method_img}?v=${config.public.VERSION}`" />
                                    </div>
                                    <!-- Min-Max Deposit -->
                                    <div class="text-white font-semibold text-center channel-amount-bg rounded-b-[5px] flex justify-center items-center gap-[2px]"
                                        :class="isMobile ? 'text-[12px]' : 'py-[3px] !deposit-preset-btn-text'">
                                        <span>{{ $fn(m.min_deposit) }}</span>
                                        <span>-</span>
                                        <span v-if="m.max_deposit >= 999999999">
                                            <svg class="w-4 h-4 fill-white infinite-svg inline-block"
                                                xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2703.214 1272.608">
                                                <path
                                                    d="M72.373,651.52C62.109,212.429,541.276-95.972,961.842,145.033c138.551,79.397,256.167,196.988,382.632,325.418    c5.749,5.839,8.404,5.236,13.785-0.188c197.808-199.402,484.222-503.454,885.399-385.157    c168.833,49.784,286.15,159.321,346.255,324.377c201.16,552.413-375.869,1009.769-870.693,706.588    c-124.801-76.466-232.581-181.978-359.98-311.726c-6.801-6.927-9.868-5.946-16.086,0.324    c-144.739,145.956-300.538,304.607-492.977,371.024C458.575,1310.846,83.17,1077.492,72.373,651.52z M317.418,643.008    c12.485,253.639,207.59,371.88,415.468,326.918c179.653-38.857,330.36-196.86,458.721-328.811c4.325-4.446,1.9-6.251-1.072-9.025    c-111.488-104.066-220.365-231.184-357.581-296.6C567.01,208.705,316.523,394.639,317.418,643.008z M2385.265,632.288    c-7.903-245.124-201.289-378.703-424.132-326.433c-175.334,41.126-325.161,198.381-449.641,326.279    c-4.318,4.437-2.66,6.509,0.879,9.811c155.637,145.245,339.3,374.567,587.443,332.772    C2265.103,946.877,2385.634,802.91,2385.265,632.288z" />
                                            </svg>
                                        </span>
                                        <span v-else>{{ $fn(m.max_deposit) }}</span>
                                    </div>
                                </div>
                            </div>
                            <div class="pb-2 pt-1">
                                <div class="w-full border-[0.5px] border-[#5F5F5F80]"></div>
                            </div>

                            <!-- Channels List for Selected Method -->
                            <div v-if="methods[selectedMethodIndex]?.channels?.length > 1">
                                <span class="deposit_channel_text">{{ $t('deposit_channel') }}</span>
                                <div class="flex gap-2 overflow-x-auto no-scrollbar mt-[6px]" ref="depositChannelList">
                                    <div v-for="(ch, i) in methods[selectedMethodIndex].channels" :key="i"
                                        class="rounded-md relative cursor-pointer transition-all duration-200 "
                                        :class="[
                                            selectedChannelIndex === i ? 'selected-deposit-method-border' : 'deposit-border',
                                            isMobile ? 'min-w-[110px] h-[48px]' : 'min-w-[190px] h-[80px]'
                                        ]" @click="selectChannel(i)">
                                        <!-- Checkmark -->
                                        <div v-if="selectedChannelIndex === i"
                                            :class="isMobile ? 'w-[14px] h-[14px]' : 'w-[20px] h-[20px]'"
                                            class="absolute top-0 right-0  bg-[var(--primary)] checkmark-bg rounded-bl-[10px] rounded-tr-[4px] flex items-center justify-center">
                                            <svg class="w-[10px] h-[10px] text-white" fill="none" stroke="currentColor"
                                                stroke-width="3" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round"
                                                    d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <div class="w-full h-[60%] flex justify-center items-center rounded-t-[5px] channel-bg text-white font-medium text-sm"
                                            :class="isMobile ? '' : 'h-[30px] '">
                                            <div
                                                class="flex flex-col items-center justify-center md:space-y-[6px] space-y-[4px]">
                                                <span
                                                    class="channel-text text-[12px] md:text-[16px] leading-none">Channel
                                                    {{ i + 1 }}</span>
                                                <span class="payment_type_text leading-none text-ellipsis overflow-hidden whitespace-nowrap max-w-[100px]">
                                                    {{ ch.display_name }}
                                                </span>
                                            </div>
                                        </div>
                                        <div class="text-white text-center h-[40%] channel-amount-bg rounded-b-[5px] flex justify-center items-center channel-amount-text"
                                            :class="isMobile ? 'text-[11px]' : 'h-[29px]'">
                                            <span class="font-semibold ">{{ $fn((ch.pg_min_deposit || ch.min_deposit),
                                                0) }}</span>
                                            <span class="font-semibold"> - </span>
                                            <span>
                                                <span v-if="(ch.pg_max_deposit || ch.max_deposit) >= 999999999"> <svg
                                                        class="w-4 h-4 fill-white inline-block infinite-svg"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        viewBox="0 0 2703.214 1272.608">
                                                        <path
                                                            d="M72.373,651.52C62.109,212.429,541.276-95.972,961.842,145.033c138.551,79.397,256.167,196.988,382.632,325.418    c5.749,5.839,8.404,5.236,13.785-0.188c197.808-199.402,484.222-503.454,885.399-385.157    c168.833,49.784,286.15,159.321,346.255,324.377c201.16,552.413-375.869,1009.769-870.693,706.588    c-124.801-76.466-232.581-181.978-359.98-311.726c-6.801-6.927-9.868-5.946-16.086,0.324    c-144.739,145.956-300.538,304.607-492.977,371.024C458.575,1310.846,83.17,1077.492,72.373,651.52z M317.418,643.008    c12.485,253.639,207.59,371.88,415.468,326.918c179.653-38.857,330.36-196.86,458.721-328.811c4.325-4.446,1.9-6.251-1.072-9.025    c-111.488-104.066-220.365-231.184-357.581-296.6C567.01,208.705,316.523,394.639,317.418,643.008z M2385.265,632.288    c-7.903-245.124-201.289-378.703-424.132-326.433c-175.334,41.126-325.161,198.381-449.641,326.279    c-4.318,4.437-2.66,6.509,0.879,9.811c155.637,145.245,339.3,374.567,587.443,332.772    C2265.103,946.877,2385.634,802.91,2385.265,632.288z" />
                                                    </svg></span>
                                                <span class="font-semibold" v-else>{{ $fn((ch.pg_max_deposit ||
                                                    ch.max_deposit), 0) }}</span>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div v-else class="flex gap-4">
                        <div v-if="!isMobile" v-for="i in 4" :key="i"
                            class="skeleton w-[125px] h-[75px] rounded-md [box-shadow:none!important]">
                        </div>
                        <div v-else v-for="k in 3" :key="k"
                            class="skeleton w-[125px] h-[75px] rounded-md [box-shadow:none!important]">
                        </div>
                    </div>
                    <template v-if="showManualForm">
                        <div v-if="depositManualStep == 3" class="flex flex-col" :class="isMobile ? '' : ''">
                            <span v-if="!isMobile" class="upload_slip_text">{{ $t('upload_slip') }}</span>

                            <div class="rounded-[5px] border-[1px] border-[#5F5F5F] overflow-hidden mt-0 md:mt-3"
                                :class="receipts.length > 0 ? '' : 'py-[5rem]'">
                                <div class="flex-grow">
                                    <div class="flex flex-col justify-center gap-2 py-6">
                                        <UploadSlipStaging ref="uploadSlip" @change="handleReceipts" :max-size="'5MB'"
                                            :reuploadTrigger="reuploadTrigger" :clearTrigger="clearTrigger" />
                                        <div v-if="receipts.length" class="flex justify-center gap-4 mt-4 w-full">
                                            <button type="button"
                                                class="btn_deposit rounded-[5px] text-[14px] flex items-center gap-2 font-medium px-5 py-3 "
                                                @click="triggerReupload">
                                                <Icon iconClass="icon-upload text-[14px]"></Icon>
                                                <div class="uppercase">{{ $t('reupload') }}</div>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div class="flex gap-2 mt-2">
                                    <div class="flex flex-col">
                                        <p class="text-[12px]">{{ $t('important') }}</p>
                                        <p class="text-[12px]">{{ $t('chatbot_1') }}</p>
                                        <p class="text-[12px]">{{ $t('do_not_use_screenshots') }}</p>
                                    </div>
                                </div>
                                <div class="flex justify-between">
                                    <div class="w-full flex justify-center gap-4 mt-6">
                                        <template v-if="!requesting">
                                            <button v-if="!requesting" type="button"
                                                class="back-btn rounded-full px-5 py-3 w-full" @click="previousStep()">
                                                <p class="text-center uppercase">
                                                    {{ $t('back') }}
                                                </p>
                                            </button>
                                            <button v-if="isRapidAuto && receipts.length" type="button"
                                                class="btn_deposit rounded-full px-5 py-3 w-full uppercase"
                                                @click="requestRapidDeposit">{{ $t('confirm') }}</button>
                                            <button v-else-if="receipts.length" type="button"
                                                class="btn_deposit rounded-full px-5 py-3 w-full uppercase"
                                                @click="depositConfirmAction" :disabled="amountError">{{
                                                    $t('confirm') }}</button>
                                        </template>
                                        <Spinner v-else />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div v-else class="relative">
                            <div>
                                <div class="mt-4">
                                    <div class="deposit_channel_text">{{ $t("enter_deposit_amount") }}</div>
                                    <div class="mt-[5px] o-input-wrapper left">
                                        <div class="o-icon left !text-text-base !left-7 currency-text">
                                            {{ dashboardStore.data?.currency }}</div>
                                        <input type="number"
                                            class="o-input !pl-[45px] md:!pl-[50px] !text-[12px] md:!text-[16px] !py-3 o-number deposit_input2"
                                            :class="`${isIos || isSafari ? '' : 'not-ios'}`" ref="depAmtNum"
                                            v-model="depositAmount" @keydown="$filterAmountInput" step="1"
                                            inputmode="numeric" :placeholder="'0'">
                                    </div>
                                </div>
                                <div class="flex items-center gap-2 mt-2">
                                    <div class="processing_fees_text">{{ $t('processing_fees') }}</div>
                                    <div class="text-[12px] deposit-receivable-amount"> {{
                                        dashboardStore.data?.currency }} {{ displayFee }}
                                    </div>
                                </div>
                                <div class="flex items-center mt-2 gap-2">
                                    <div class="processing_fees_text">{{ $t('receivable_amount') }} <span
                                            v-if="currency == 'IDR'">({{
                                                $t('scale') }} 1:1000)</span></div>
                                    <div class="md:text-left deposit-receivable-amount text-xs ">
                                        {{ dashboardStore.data?.currency }}
                                        {{ currency }}&nbsp;{{
                                            $fn(finalAmount, 2, 0) }} </div>
                                </div>
                                <div v-if="presetAmountsAPI" class="mt-4">
                                    <span class="quick_select_text">{{ $t('quick_select') }}</span>
                                    <div class="flex-grow grid grid-cols-4 md:grid-cols-5  gap-2 mt-2">
                                        <button v-for="p in presetAmountsAPI" :key="'preset_amount_' + p"
                                            class="bg-deposit-preset-box rounded-[5px] px-2 py-3 transition text-base"
                                            :class="{
                                                'active border-2': depositAmount === p,
                                                'my-[1px]': depositAmount !== p
                                            }" @click="selectPresetAmount(p)">
                                            <div class="deposit_amount_circle">
                                                <div class="deposit_amount_circle_inner"></div>
                                            </div>
                                            <div class="deposit-preset-btn-text">{{ $fn(p) }}</div>
                                        </button>
                                    </div>
                                </div>

                                <div class="w-full flex justify-center gap-4 mt-4 mb-1"
                                    :class="{ 'fixed bottom-0 left-0 right-0 px-[1rem] flex-col': isMobile }">
                                    <template v-if="!requesting">
                                        <button v-if="isRapidAuto" type="button"
                                            class="btn_deposits uppercase font-semibold rounded-md" :class="{
                                                'w-full': isMobile,
                                                'opacity-70 cursor-not-allowed': isDepositDisabled
                                            }" @click="depositManualStep2" :disabled="isDepositDisabled">
                                            {{ $t('deposit') }}
                                        </button>

                                        <button v-else-if="depositManualStep == 1" type="button"
                                            class="btn_deposits uppercase font-semibold rounded-md" :class="{
                                                'w-full': isMobile,
                                                'opacity-70 cursor-not-allowed': isDepositDisabled
                                            }" @click="depositManualStep2" :disabled="isDepositDisabled">
                                            {{ $t('deposit') }}
                                        </button>

                                        <button v-else type="button"
                                            class="btn_deposits uppercase font-semibold rounded-md" :class="{
                                                'w-full items-center justify-center': isMobile,
                                                'opacity-70 cursor-not-allowed': isDepositDisabled
                                            }" @click="depositConfirmAction" :disabled="isDepositDisabled">
                                            {{ $t('deposit') }}
                                        </button>


                                    </template>
                                    <Spinner class="mt-1" v-else />
                                </div>
                            </div>
                        </div>
                    </template>
                    <template v-if="showBankTransferInfo">
                        <div :class="`${isMobile ? '' : ''}`">
                            <div class="flex items-center justify-center">
                                <div class="flex items-start gap-1">
                                    <p class="text-[#FAF7F7] text-[12px] text-left font-light my-account-text whitespace-nowrap">
                                        {{ $t('my_account') }}:
                                    </p>
                                    <div class="flex flex-col gap-1 ml-2">
                                        <div v-if="userbank.length">
                                            <div v-for="(bank, index) in userbank" :key="index"
                                                class="flex items-center gap-1"
                                                :class="userbank.length > 1 && index !== userbank.length - 1 ? 'mb-2' : ''">
                                                <img :src="`${config.public.COMMON_BUCKET}bank_image3/${bank.img}?v=${config.public.VERSION}`"
                                                    class="h-4" :alt="`Bank image ${index + 1}`">
                                                <p class="text-[12px] font-semibold">{{ bank.account_number }}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div v-if="selectedMethod.automanual != 'Auto'"
                                class="flex items-center justify-center p-2 mt-4 ">
                                <div
                                    class="border-[1px] border-[#5f5f5f] w-[300px] h-[50px] rounded-md flex items-center justify-center gap-2 deposit-amount-bg">
                                    <p class="text-[21px] font-bold">{{ depositAmount }}</p>
                                    <p>{{ dashboardStore.data?.currency }}</p>
                                </div>
                            </div>
                            <div class="flex items-center justify-center p-2 ">
                                <span class="transfer_to_text">{{ $t('transfer_too') }}:</span>
                            </div>
                            <div class="flex justify-between items-center mt-2">
                                <div class="">
                                    <span class="transfer_to_text">{{ $t('deposit_information') }}</span>
                                </div>
                            </div>
                            <div
                                class="border border-[#5F5F5F] rounded-[5px] gap-2 flex flex-col w-full px-4 md:px-6 pb-3 mt-3 mb-2 bank-info-bg">
                                <div v-if="selectedMethod.automanual == 'Manual'" class="flex justify-between">
                                    <div class="flex mb-2 items-center gap-2 justify-center">
                                        <Icon iconClass="icon-start-soon text-[#D81A1E]"></Icon>
                                        <p class="text-[14px]">{{ timer }}</p>
                                    </div>
                                    <div
                                        class="border border-[#AD0609] flex gap-2 self-center justify-center items-center p-2 bg-[#AD06091A] rounded-[5px] mt-4">
                                        <Icon iconClass="icon-tooltip text-[#AD0609]"></Icon>
                                        <p class="text-[12px]">{{ $t('important_dont_save') }}</p>
                                    </div>
                                </div>
                                <div>
                                    <div class="flex items-end justify-end">
                                        <div
                                            class="border deposit-tooltip tooltip border-[#AD0609] flex gap-2 self-center justify-center items-center p-2 bg-[#AD06091A] rounded-[5px] mt-4">
                                            <Icon v-if="config.public.TMPL_TYPE == 1" iconClass="icon-tooltip"></Icon>
                                            <Icon v-if="config.public.TMPL_TYPE == 0" iconClass="icon-alert"></Icon>
                                            <p class="important_dont_save_text">{{ $t('important_dont_save') }}</p>
                                        </div>
                                    </div>
                                </div>
                                <div class="mt-[10px] flex justify-between">
                                    <div class="flex flex-col">
                                        <div class="deposit_information_content_labels">{{ $t("bank_name") }}:</div>
                                        <div class="flex gap-2 mt-2">
                                            <img v-if="selectedChannel.bank_image"
                                                :src="`${config.public.COMMON_BUCKET}bank_image3/${selectedChannel.bank_image}?v=${config.public.VERSION}`"
                                                class="h-6 w-6  md:mt-1" />
                                            <div class="text md:mt-1 text-[16px] font-bold">{{ selectedChannel.bank_name
                                            }}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="mt-[10px] !min-w-full justify-between flex items-center">
                                    <div class="flex flex-col deposit-information-box">
                                        <div class="deposit_information_content_labels">{{ $t("account_name") }}:</div>
                                        <div class="mt-1 text-[16px] font-bold">{{
                                            selectedChannel.account_holder_name }}
                                        </div>
                                    </div>
                                    <div class="copy mt-3 deposit-information-copy-box">
                                        <CopyButtonDeposit :copyText="selectedChannel.account_holder_name" />
                                    </div>
                                </div>
                                <div class="mt-[10px] flex justify-between">
                                    <div class="flex flex-col deposit-information-box">
                                        <div class="deposit_information_content_labels">{{ $t("account_number") }}:
                                        </div>
                                        <div class="text mt-1 text-[16px] font-bold">{{ selectedChannel.account_number
                                        }}</div>
                                    </div>
                                    <div class="copy mt-3 deposit-information-copy-box">
                                        <CopyButtonDeposit :copyText="selectedChannel.account_number" />
                                    </div>
                                </div>
                                <div v-if="refId" class="mt-[10px] flex justify-between">
                                    <div class="flex flex-col deposit-information-box">
                                        <div class="deposit_information_content_labels">{{ $t("reference_number") }}:
                                        </div>
                                        <div class="text mt-1 text-[16px] font-bold">{{ refId }}
                                        </div>
                                    </div>
                                    <div class="copy mt-3 deposit-information-copy-box">
                                        <CopyButtonDeposit :copyText="refId" />
                                    </div>
                                </div>
                                <div v-if="selectedChannel.qr_img"
                                    class="flex items-center justify-center pt-3 pb-2 md:pt-6 md:pb-1">
                                    <div class="deposit-qr-bg">
                                        <img :src="`${config.public.PUBLIC_FE_BUCKET}${selectedChannel.qr_img}`"
                                            class="mx-auto w-[130px] md:w-[160px]" />
                                    </div>
                                </div>
                            </div>
                            <div v-if="showExpress || isManualExpress" :class="[
                                'flex flex-col items-center flex-1',
                                isMobile ? 'fixed bottom-0 left-0 right-0  bg-[#222121] px-4 py-2' : ''
                            ]">
                                <div class="transfer-info__caret-double-down--B2 mb-1"
                                    :class="isMobile ? 'absolute -top-6' : ''">
                                    <Icon iconClass="icon-dropdown" />
                                </div>
                                <button type="button"
                                    class="w-full h-auto rounded-md btn-after-tranfer uppercase font-semibold"
                                    @click="depositExpress">
                                    {{ $t('after_transfer_click_here') }}
                                </button>
                            </div>

                            <div v-if="showManualSlipUpload && !isQrDeposit" class="flex flex-col"
                                :class="isMobile ? '' : ''">
                                <div class="py-2">
                                    <span class="upload_slip_text">{{ $t('upload_slip') }}</span>
                                </div>
                                <div class="rounded-[5px] border-[1px] border-[#5F5F5F] overflow-hidde py-[2rem] mt-1 bank-info-border"
                                    :class="receipts.length > 0 ? '' : 'py-[5rem]'">
                                    <div class="flex flex-col items-center w-full mt-4">
                                        <div v-if="!receipts.length" class="transfer-info__caret-double-down--B2 mb-2">
                                            <Icon iconClass="icon-dropdown" />
                                        </div>
                                        <UploadSlipStaging ref="uploadSlip" @change="handleReceipts" :max-size="'5MB'"
                                            :reuploadTrigger="reuploadTrigger" :clearTrigger="clearTrigger" />

                                        <div v-if="receipts.length" class="flex justify-center gap-4 mt-4 w-full">
                                            <button type="button"
                                                class="btn_deposit rounded-[5px] text-[14px] font-medium px-5 py-3 flex items-center gap-2"
                                                @click="triggerReupload">
                                                <Icon iconClass="icon-upload text-[14px]" />
                                                <div class="uppercase">{{ $t('reupload') }}</div>
                                            </button>
                                        </div>
                                    </div>

                                </div>
                                <div class="">
                                    <div class="flex gap-2 mt-2">
                                        <div class="flex flex-col">
                                            <p class="text-[12px]">{{ $t('important') }}</p>
                                            <p class="text-[12px]">{{ $t('chatbot_1') }}</p>
                                            <p class="text-[12px]">{{ $t('do_not_use_screenshots') }}</p>
                                        </div>
                                    </div>
                                </div>
                                <div v-if="!requesting">
                                    <div class="flex w-full gap-2 items-end" v-if="!isMobile">
                                        <button type="button" class="back-btn rounded-full px-5 py-3 h-[44px]"
                                            :class="receipts.length ? 'w-[35%]' : 'w-full mt-6'" @click="back">
                                            <p class="text-center uppercase">{{ $t('back') }}</p>
                                        </button>
                                        <div v-if="receipts.length" class="flex flex-col items-center flex-1"
                                            :class="receipts.length ? '' : 'mt-6'">
                                            <div v-if="receipts.length"
                                                class="transfer-info__caret-double-down--B2 mb-2">
                                                <Icon iconClass="icon-dropdown" />
                                            </div>
                                            <button type="button"
                                                class="rounded-sm btn-after-tranfer text-sm md:text-base font-medium p-2 w-full h-[44px]"
                                                @click="depositConfirmAction">
                                                <p class="text-xs uppercase font-semibold">{{
                                                    $t('after_transfer_click_here') }}</p>
                                            </button>
                                        </div>
                                    </div>
                                    <div v-if="isMobile">
                                        <div
                                            class="flex flex-col items-center flex-1 fixed bottom-0 left-0 right-0  bg-[#222121] bg-after-transfer px-4 py-2">
                                            <div v-if="receipts.length"
                                                class="transfer-info__caret-double-down--B2 mb-1"
                                                :class="isMobile ? 'absolute -top-6' : ''">
                                                <Icon iconClass="icon-dropdown" />
                                            </div>
                                            <button type="button"
                                                class="w-full h-auto rounded-md btn-after-tranfer uppercase font-semibold"
                                                @click="depositConfirmAction">{{ $t('after_transfer_click_here') }}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <Spinner class="mt-6" v-else />
                            </div>

                            <div v-if="isQrDeposit">
                                <div v-if="!requesting">
                                    <div class="flex w-full gap-2 items-end" v-if="!isMobile">
                                        <button type="button" class="back-btn rounded-full w-[35%] px-5 py-3 h-[44px]"
                                            @click="back()">
                                            <p class="text-center uppercase">{{ $t('back') }}</p>
                                        </button>
                                        <div class="flex flex-col items-center flex-1">
                                            <div class="transfer-info__caret-double-down--B2 mb-1">
                                                <Icon iconClass="icon-dropdown" />
                                            </div>
                                            <button type="button"
                                                class="rounded-sm btn-after-tranfer text-sm md:text-base font-medium p-2 w-full h-[44px]"
                                                @click="depositqr">
                                                <p class="text-xs uppercase font-semibold">{{
                                                    $t('after_transfer_click_here') }}</p>
                                            </button>
                                        </div>
                                    </div>
                                    <div v-else>
                                        <div
                                            class="flex flex-col items-center flex-1 fixed bottom-0 left-0 right-0  bg-[#222121] px-4 py-2">
                                            <div class="transfer-info__caret-double-down--B2 mb-1"
                                                :class="isMobile ? 'absolute -top-6' : ''">
                                                <Icon iconClass="icon-dropdown" />
                                            </div>
                                            <button type="button"
                                                class="w-full h-auto rounded-md btn-after-tranfer uppercase font-semibold"
                                                @click="depositqr">{{
                                                    $t('after_transfer_click_here') }}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <Spinner class="mt-1" v-else />
                            </div>


                            <div v-if="selectedMethod.automanual == 'Manual'">
                                <div class="flex items-end gap-6 w-full px-5 mt-2">
                                    <div class="flex flex-col items-center w-full">
                                        <button type="button"
                                            class="rounded-sm back-btn text-sm md:text-base font-medium px-5 py-3 w-full"
                                            @click="goBack()">
                                            <p class="uppercase">{{ $t('back') }}</p>
                                        </button>
                                    </div>

                                    <div class="flex flex-col items-center w-full">
                                        <div class="transfer-info__caret-double-down--B2 mb-2">
                                            <Icon iconClass="icon-dropdown" />
                                        </div>
                                        <button type="button"
                                            class="rounded-sm btn_transfer text-sm md:text-base font-medium p-2 w-full"
                                            @click="depositManualStep3">
                                            <p class="text-xs uppercase font-semibold">
                                                {{ $t('after_transfer_click_here') }}
                                            </p>
                                        </button>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </template>
                    <template v-if="showIframePayment">
                        <div class="grid place-content-center !bg-transparent">
                            <p class="text-[#FAF7F7] text-[12px] text-left font-light">{{ $t('my_account') }}:</p>
                            <div v-for="(e, i) in userbank" :key="i" class="flex items-center justify-start gap-1 mt-3">
                                <div class="flex items-center gap-1">
                                    <img :src="`${config.public.COMMON_BUCKET}bank_image3/${e.img}?v=${config.public.VERSION}`"
                                        class="h-4">
                                    <p class="text-[12px] font-semibold">{{ e.account_number }}</p>
                                </div>
                            </div>
                        </div>
                        <div class="rounded-[5px] gap-2 flex flex-col w-full px-4 py-3 mb-2">
                            <div>
                                <div class="flex justify-center mb-2 items-center gap-2">
                                    <Icon iconClass="icon-start-soon text-[#D81A1E]"></Icon>
                                    <p class="text-[14px]">{{ timer }}</p>
                                </div>
                                <div
                                    class="flex bg-[#2A2931] rounded-[5px] p-2 justify-center gap-2 items-center text-[#FAF7F7]">
                                    <p class="text-[21px] font-bold">{{ depositAmount }}</p>
                                    <p>{{ dashboardStore.data?.currency }}</p>
                                </div>
                            </div>
                            <div class="flex justify-center font-semibold mt-2">{{ $t('please_dont_refresh') }}</div>
                        </div>
                        <iframe v-if="paymentURL" class="h-[70vh] min-h-[500px]"
                            :class="`${isMobile ? 'w-[330px]' : 'w-full'}`"
                            sandbox="allow-forms allow-scripts allow-same-origin" :src="paymentURL" frameborder="0">
                        </iframe>
                        <div
                            class="border border-[#AD0609] flex gap-2 self-center justify-center items-center p-2 bg-[#AD06091A] rounded-[5px] mt-6">
                            <Icon iconClass="icon-tooltip text-[#AD0609]"></Icon>
                            <p class="text-[12px]">{{ $t('scan_to_pay') }}</p>
                        </div>
                    </template>


                </template>

            </div>
               <div v-else class="xl:col-span-3   relative px-[15px] md:px-0 w-full">
                <AddUserBank/>
            </div>
            <div v-if="!isMobile" class="xl:col-span-2">
                <PromotionList />
            </div>
        </div>
        <Modal :show="showTutorialModal" @close="showTutorialModal = false">
            <div class="flex justify-end">
                <button @click="showTutorialModal = false"><img src="~/assets/img/icons/close.svg" alt="close"
                        width="18"></button>
            </div>
            <div class="rounded-md w-full p-2 mx-auto">
                <ul class="space-y-3 text-sm leading-5 ">
                    <li>1. {{ $t('choose_bank') }}</li>
                    <li>2. {{ $t('fill_deposit') }}</li>
                    <li>3. {{ $t('wallet_credit') }}</li>
                    <li>4. {{ $t('contact_support') }}
                    </li>
                </ul>
                <button @click="showTutorialModal = false" class="mt-6 w-full py-2 font-bold rounded-md btn_deposit">
                    <span>{{ $t('okay') }}</span>
                </button>
            </div>
        </Modal>

        <Modal :show="showDepositSuccessModal" @close="showDepositSuccessModal = false">
            <div class="flex justify-end">
                <button @click="gotoHome()"><img src="~/assets/img/icons/close.svg" alt="close" width="18"></button>
            </div>

            <div class="rounded-md w-full p-2 mx-auto">
                <div class="flex items-center justify-center p-2 flex-col gap-4">
                    <div class="bg-[#0BB212] rounded-full w-[60px] h-[60px] items-center justify-center flex">
                        <Icon iconClass="icon-tick" class="text-3xl text-white"></Icon>
                    </div>
                    <span>{{ $t('submit_successfully') }}</span>
                </div>
                <button @click="gotoHome()" class="mt-6 w-full py-2 font-bold rounded-md btn_deposit">
                    <span>{{ $t('okay') }}</span>
                </button>
            </div>
        </Modal>

        <Modal v-if="methods[selectedMethodIndex]?.channels[selectedChannelIndex]?.iframe" :show="showIframe" @close="closeIframeModal" clickClose :containerClass="'border border-primary'" :maxWidth="450">
            <div class="relative flex justify-center items-center mb-2">
                <div class="text-base md:text-lg font-medium text-center">{{ $t('deposit_money') }}</div>
                <button type="button" class="absolute right-2 btn-size-32" @click="showIframe=false">
                    <Icon iconClass="icon-close"></Icon>
                </button>
            </div>
            <div class="flex justify-center pt-[20px]" :class="`${ isMobile ? '' : 'px-5'}`">
            <iframe v-if="iframeUrl" class="h-[70vh] min-h-[500px] w-full" :class="`${ isMobile ? 'min-w-[330px]' : ''}`"
                sandbox="allow-forms allow-scripts allow-same-origin" :src="iframeUrl"
                frameborder="0">
            </iframe>
            </div>
        </Modal>

        <Modal :show="showQRModal" @close="showQRModal = false">
            <div class="w-full h-full p-4">
                <div class="flex items-center justify-center px-4 py-2 text-sm md:text-base">
                    {{ $t('deposit_qr_code_scan') }}
                </div>
                <button type="button" class="absolute top-0 right-0 p-4" @click="showQRModal = false">
                    <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close"/>
                </button>
                <div v-if="qrcodeContent && !requesting" class="w-[55%] mx-auto bg-white p-2 rounded-md mt-4">
                    <QRCode id="depositQR" :size="200" :content="qrcodeContent" ref="qrCode" />
                </div>
                <div class="mt-6 text-primary font-semibold text-center text-sm">{{ $t('scan_qr_warning') }}</div>
            </div>
        </Modal>
    </div>
</template>

<script setup>

const dashboardStore = useDashboardStore()
const config = useRuntimeConfig()
const { isMobile, isIos, isSafari } = useDevice();
const promotionId = ref()
const promotionDataToADD = ref()
const { $api, $upload, $fn, $pub, $toast, $trackEvent } = useNuxtApp()
const localePath = useLocalePath()
const mainStore = useMainStore()
const { locale, locales } = useI18n()
const { canStart, otpTimeDisplay, startTimer, clearTimer } = useRefreshTimer({ seconds: 900, storageKey: 'deposit' })
const refreshKey = ref(1);
const depositStep = ref(20)
const depositManualStep = ref(0)
const showReupload = ref(false)
const uploadSlip = ref(null)
const reuploadTrigger = ref(false)
const clearTrigger = ref(false)
const depositTimer = ref()
const receipts = ref([])
const presetAmountsAPI = ref([])
const showManualForm = ref(false)
const showBankTransferInfo = ref(false)
const showIframePayment = ref(false)
const router = useRouter()
const showTutorialModal = ref(false)
const showDepositSuccessModal = ref(false)
const selectedMethodIndex = ref(0)
const showQRModal = ref(false)
const qrcodeContent = ref('')
const iframeUrl = ref('')
const showIframe = ref(false)
const isManual = ref(false)
const selectedExpandedChannel = ref(false)
const selectedChannelMaximumDeposit = ref()
const selectedChannelIndex = ref(null);

const clearReceipt = () => {
    clearTrigger.value = true
    nextTick(() => {
        receipts.value = []
        clearTrigger.value = false
        reuploadTrigger.value = false
    })
}

const selectMethod = (i) => {
    selectedMethodIndex.value = i;
    selectedChannelIndex.value = null;
    isManual.value = false;
    depositManualStep.value = 0;
    showManualForm.value = false;
    showBankTransferInfo.value = false;
    showIframePayment.value = false;
    selectChannel(0)
};


let timerInterval = null
const closeModal = () => {
    depositManualStep.value = 0
    mainStore.depositModal = false
    isManual.value = false
    selectedExpandedChannel.value = false
    selectedChannelIndex.value = null
    setTimeout(() => {
        depositStep.value = 20
        selectedMethod.value = []
        depositAmount.value = null
        nextTick(() => {
            amountError.value = null
        })
    }, 1000)
    clearReceipt();
    reuploadTrigger.value = false
    clearTrigger.value = false
    nextTick(() => {
        navigateTo((localePath('/')))
    })
}


const needAddBank = ref(false);
const getDashboard = computed(() => {
  return !dashboardStore.getting && dashboardStore.ready && dashboardStore.data;
});

watch(getDashboard, (ready) => {
  if (ready) {
    needAddBank.value = dashboardStore.data.bank_required == '1';
  }
}, { immediate: true });


// STEP 1
const depositAckAction = async () => {
    await getMethods()
    const route = useRoute()
    if ((route.query) || route.query.channel) {
        if (route.query.channel) {
            selectChannel(route.query.channel)
            depositStep.value = 30;
        }
    } else {
        depositStep.value = 20
    }
}

// STEP 2
const getDepositLog = async () => {
    const res = await $api('deposit/get-express-deposit-log')
    if (!res.status) {
        $toast(res.status, res.msg, 3000, t('deposit'))
        return
    }
}

const paymentURL = ref('')
const requesting = ref(false)
const userbank = ref({})
const depositConfirmAction = async () => {
    if (requesting.value) return
    amountError.value = amountErrorCheck()
    if (amountError.value) return
    var params = {
        amount: depositAmount.value,
    }
    let selectedMethodObj = selectedMethod.value.channels[selectedChannelIndex.value]
    if (isManual.value == true) {
        if(!isManualExpress.value){
            receiptError.value = receiptErrorCheck()
            if (receiptError.value) return
        }
        requesting.value = true
        const uploads = await Promise.all(receipts.value.map(r => $upload(r)))
        let hasUploadError = false
        uploads.forEach(u => {
            if (!u.status) hasUploadError = true
        })
        if (hasUploadError) {
            requesting.value = false
            $toast(false, t('upload_failed'))
            return
        }
        // compile receipt params
        let receiptToSend = null
        receiptToSend = uploads.map(u => u.data.key).join(',') // seems weird, but following lucky dragon, is sending string instead of array...
        if (receiptToSend) {
            params.receipt = receiptToSend;
        }
    } else {
        requesting.value = true
    }
    if (isManual.value == true) {
        params.currency = dashboardStore.data.currency
        params.bank_id = selectedMethodObj.id;
        params.payment_method = selectedMethodObj.payment_type;
        params.pay_t = selectedMethodObj.payment_type;
        params.payment_type = selectedMethodObj.payment_type;
        params.payment_code = selectedMethodObj.payment_code;
        params.method = selectedMethod.value.method_type,
            params.ref_number = refId.value
    } else {
        params.currency = dashboardStore.data.currency
        params.bank_id = selectedMethodObj.id;
        params.payment_method = selectedMethodObj.bank_type;
        params.pay_t = selectedMethodObj.payment_type;
        params.payment_type = selectedMethodObj.payment_type;
        params.payment_code = selectedMethodObj.payment_code;
        params.method = selectedMethod.value.method_type,
            params.ref_number = refId.value
    }

    const res = await $api('deposit/add-deposit', params)

    if (!res.status) {
        requesting.value = false
        $toast(res.status, res.msg)
        return
    } else {
        requesting.value = false
        if (isManual.value == true) {
            closeModal()
            $toast(res.status, res.msg)
            $trackEvent('deposit', ({
                currency: params?.currency || dashboardStore.data.currency,
                value: params.amount
            }))
            getReferenceId(true)
        } else {
            if (res.data?.url) {
                if(methods.value[selectedMethodIndex.value]?.channels[selectedChannelIndex.value]?.iframe){
                    showIframe.value = true
                    iframeUrl.value = res.data.url;
                    requesting.value = false
                    return
                }else{
                    try {
                        redirect_locale.value = locale.value;
                    }
                    catch (err) {}
                    window.location.href = res.data.url
                }
            } else if (res.data?.data?.data?.qrcode) {
                showQRModal.value = true
                qrcodeContent.value = res.data?.data?.data?.qrcode
                requesting.value = false
            }
            depositTimer.value = 600
            if (timerInterval) {
                clearInterval(timerInterval)
            }
            timerInterval = setInterval(() => {
                tick()
            }, 1000)
            nextTick(() => {
                paymentURL.value = res.data.url;
                getReferenceId(true)
            })
        }
    }
}

const closeIframeModal = () => {
    iframeUrl.value = ''
    showIframe.value = false
}

const contactStore = useContactStore()
const userStore = useUserStore()
const contactList = computed(() => {
    if (!contactStore.ready) {
        return ""
    }
    if (userStore.loggedIn && dashboardStore.data && dashboardStore.data.live_chat) {
        if (contactStore.data[locale.value] && contactStore.data[locale.value][dashboardStore.data.live_chat]) {
            return contactStore.data[locale.value][dashboardStore.data.live_chat]
        }
    } else {
        if (contactStore.data[locale.value] && contactStore.data[locale.value].member_group_0) {
            return contactStore.data[locale.value].member_group_0
        }
    }
    return "";
})

const gotoHome = () => {
    router.push('/')
}

const depAmtNum = ref()
const gettingMethods = ref(true)
const methodsApiError = ref(false)
const currency = ref('')

const minDeposit = computed(() => {
    if (selectedMethod.value) {
        return selectedMethod.value.minimum_deposit
    }
    return 0
})

const maxDeposit = computed(() => {
    if (selectedMethod.value) {
        return selectedMethod.value.maximum_deposit
    }
    return 0
})
const methods = ref([])
const lastDeposit = ref()
const rendering = ref(false)
const getMethods = async () => {
    rendering.value = false // show skeleton
    gettingMethods.value = true
    const res = await $api('deposit/get-deposit-list')
    gettingMethods.value = false

    if (!res.status) {
        methodsApiError.value = true
        $toast(false, res.msg)
        return
    }

    methodsApiError.value = false
    presetAmountsAPI.value = res.data.preset_amount
    userbank.value = res?.data?.user_bank
    lastDeposit.value = res?.data?.recent_deposit?.data?.amount || 0
    methods.value = res.data.method || []
    rendering.value = true
}
const goBack = () => {
    showBankTransferInfo.value = false;
    showManualForm.value = true;
    depositManualStep.value = 1;
    clearInterval(timerInterval);
    // selectChannel(0)
};

const previousStep = () => {
    depositManualStep.value = 2;
    showManualForm.value = false;
    showBankTransferInfo.value = true

    clearReceipt()
};
const effectiveMinDeposit = computed(() => {
    const channel = selectedChannel.value
    const pgMin = Number(channel?.pg_min_deposit)
    const minDep = Number(channel?.min_deposit)

    if (!isNaN(pgMin) && pgMin > 0) {
        return pgMin
    }
    if (!isNaN(minDep) && minDep > 0) {
        return minDep
    }

    return 0
})

const effectiveMaxDeposit = computed(() => {
    const channel = selectedChannel.value
    const pgMax = Number(channel?.pg_max_deposit)
    const maxDep = Number(channel?.max_deposit)
    if (!isNaN(pgMax) && pgMax > 0) {
        return pgMax
    }
    if (!isNaN(maxDep) && maxDep > 0) {
        return maxDep
    }
    return 0
})

const isDepositDisabled = computed(() => {
    const amount = Number(depositAmount.value)
    if (!amount || isNaN(amount)) return true
    if (effectiveMinDeposit.value && amount < effectiveMinDeposit.value) return true
    if (effectiveMaxDeposit.value && amount > effectiveMaxDeposit.value) return true
    return false
})


const back = () => {
    showBankTransferInfo.value = false;
    showManualForm.value = false;
    depositManualStep.value = 1;
    router.push('/deposit')
    selectChannel(0)
}

const selectedMethod = computed(() => methods.value[selectedMethodIndex.value]);

const isQrDeposit = computed(() => {
    if (methods.value[selectedMethodIndex.value] && methods.value[selectedMethodIndex.value].method_type && methods.value[selectedMethodIndex.value].method_type == 'qr_deposit') {
        return true;
    }
    return false;
})

const selectedChannel = computed(() => {
    const method = selectedMethod.value;
    return method?.channels?.[selectedChannelIndex.value] || null;
});

const selectChannel = (e) => {
    selectedChannelIndex.value = e;
    const selectedCh = selectedMethod.value.channels[e];
    if (selectedCh.bank_type === 'bank') {
        isManual.value = true;
        depositManualStep.value = 1;
    } else {
        depositManualStep.value = 0;
        isManual.value = false;
    }
    selectedChannelMaximumDeposit.value = selectedMethod.value.maximum_deposit;
    depositChannelConfirm();
};

const isManualExpress = computed(() => {
    if (selectedMethod.value?.method_type.includes('bank_express_manual')) {
        return true
    }
    return false
})

const depositExpress = () => {
    if(isManualExpress.value) {
        depositConfirmAction()
    }else{
        showDepositSuccessModal.value = true
    }
}


const showExpress = computed(() => {
    return selectedMethod.value?.method_type?.includes('express') || false;
});

const depositChannelConfirm = () => {
    showManualForm.value = false;
    showBankTransferInfo.value = false;
    showIframePayment.value = false;

    const channel = selectedChannel.value;

    if (channel.bankbot === '1' && !isManualExpress.value) {
        showManualForm.value = true;
        getDepositLog();
    } else if (isRapidAuto.value) {
        showManualForm.value = true;
        depositManualStep.value = 2;
    } else {
        showManualForm.value = true;
    }
};



const depositAmount = ref()
const amountError = ref()

watch(depositAmount, () => {
    amountError.value = amountErrorCheck()
})
const { t } = useI18n()
const amountErrorCheck = () => {
    if (!depositAmount.value) {
        return t('error_required')
    }
    else if (depositAmount.value < parseFloat(minDeposit.value)) {
        return t('error_min', { n: $fn(minDeposit.value, 2, true) })
    }
    else if (depositAmount.value > parseFloat(maxDeposit.value)) {
        return t('error_max', { n: $fn(maxDeposit.value, 2, true) })
    }
    return null
}

const handleReceipts = (files) => {
    receipts.value = []
    if (receipts.value.length) {
        showReupload.value = true
    }
    files.forEach(receipt => {
        receipts.value.push(receipt.file)
    })
    receiptError.value = receiptErrorCheck()
}
const receiptError = ref('')
const receiptErrorCheck = () => {
    if (receipts.value.length == 0) {
        return t('error_required')
    }
    return null
}
const mobileTitle = computed(() => {
    return 'deposit'
})

const selectPresetAmount = (amount) => {
    depositAmount.value = amount
}


/* rapid auto */
const isRapidAuto = computed(() => {
    return selectedChannel.value.rapid_auto == '1'
})

const requestRapidDeposit = async () => {
    if (requesting.value) return

    // error checking
    receiptError.value = receiptErrorCheck()

    if (receiptError.value) return
    requesting.value = true

    // upload receipts
    const uploads = await Promise.all(receipts.value.map(r => $upload(r, 1, { bankId: methods.value[selectedChannelIndex.value].id })))
    let hasUploadError = false
    uploads.forEach(u => {
        if (!u.status) hasUploadError = true
    })
    if (hasUploadError) {
        requesting.value = false
        $toast(false, t('upload_failed'))
        return
    }

    requesting.value = true
    let selectedMethodObj = selectedMethod.value.channels[selectedChannelIndex.value]
    // compile receipt params
    let receiptToSend = null
    receiptToSend = uploads.map(u => u.data.key).join(',') // seems weird, but following lucky dragon, is sending string instead of array...
    const params = {
        // amount: depositAmount.value,
        payment_method: 'bank',
        // txid: transactionId.value,
        bank_id: selectedMethodObj.id,
        pay_t: '',
        payment_code: 'bank',
        payment_type: 'bank',
        currency: currency.value,
        receipt: receiptToSend,
        method: selectedMethodObj.bank_type,
        rapid_auto: '1'
    }

    const mainStore = useMainStore()
    const route = useRoute()
    const isApp = useCookie('isApp')

    params.language = mainStore.lang
    params.langCountry = `${mainStore.lang}-${mainStore.country}`

    const formData = new FormData()
    for (let p in params) {
        formData.append(p, params[p])
    }

    for (let r in receipts.value) {
        formData.append('receipt_file', receipts.value[r])
    }

    const res = await $fetch('/api/deposit/add-deposit', {
        method: 'POST',
        body: formData,
        headers: {
            page: route.path,
            domain: typeof window == 'object' ? window.location.host : '',
            device: isApp.value ? 'app' : isMobile ? 'mobile' : 'desktop',
        }
    })
    requesting.value = false

    if (!res.status) {
        $toast(false, res.msg)
        refreshKey.value++
        clearReceipt();
        return
    }
    if (res.status) {
        $toast(res.status, res.msg)
        refreshKey.value++
        clearReceipt();
        $trackEvent('deposit', {
            currency: currency.value,
            // value: depositAmount.value
        })
        nextTick(() => {
            showDepositSuccessModal.value = true
            getReferenceId(true)
        })
    }
}

const onBack = () => {
    if (depositManualStep.value == 0 || depositManualStep.value == 1 || (depositManualStep.value == 2 && isRapidAuto)) {
        navigateTo(localePath('/'))
    }
    if (depositManualStep.value == 2 && isRapidAuto && showBankTransferInfo.value == true) {
        navigateTo(localePath('/deposit'))
        selectChannel(0)
    }
    if (depositManualStep.value == 3 && isRapidAuto) {
        depositManualStep.value = 2;
        showManualForm.value = false;
        showBankTransferInfo.value = true
        clearReceipt()
    }
}


const depositManualStep2 = () => {
    showManualForm.value = false;
    showBankTransferInfo.value = true;
    depositTimer.value = 600;
    depositManualStep.value = 2;
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    timerInterval = setInterval(() => {
        tick();
    }, 1000);
};


const tick = () => {
    if (depositTimer.value > 0) {
        depositTimer.value--
    } else {
        depositTimer.value = 0
        clearInterval(timerInterval)
        timerInterval = null
    }
}

const timer = computed(() => {
    const minutes = Math.floor(depositTimer.value / 60);
    const seconds = depositTimer.value - minutes * 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
})

const displayFee = computed(() => {
    let display = ''
    if (selectedChannel.value?.processing_fee_percent) {
        if (parseFloat(selectedChannel.value?.processing_fee_percent)) {
            display += `${parseFloat(selectedChannel.value?.processing_fee_percent)}%`
        }

        if (parseFloat(selectedChannel.value.processing_fee_amount)) {
            if (display) {
                display += '+'
            }
            display += `${currency.value} ${$fn(parseFloat(selectedChannel.value.processing_fee_amount), 2, 0)}`
        }
    }
    if (display == '') {
        display = '0.00'
    }
    return display
})

const finalAmount = computed(() => {
    if (selectedChannel.value && depositAmount.value) {
        const depositAmountValue = parseFloat(depositAmount.value);
        const processingFeePercent = parseFloat(selectedChannel.value?.processing_fee_percent) || 0;
        const processingFeeAmount = parseFloat(selectedChannel.value?.processing_fee_amount) || 0;
        let finalAmount = depositAmountValue
        finalAmount -= ((depositAmountValue * (processingFeePercent / 100))/*  + (depositAmountValue * (depositFeePercent / 100)) */)
        finalAmount -= (processingFeeAmount /* + depositFeeAmount */)

        return finalAmount
    }
    return 0;
});



const depositManualStep3 = () => {
    depositManualStep.value = 3
    showManualForm.value = true
    showBankTransferInfo.value = false
}

const depositqr = () => {
    depositManualStep.value = 3
    showManualForm.value = true
    showBankTransferInfo.value = false
}

const triggerReupload = () => {
    if (receipts.value.length == 0) return

    reuploadTrigger.value = true

    setTimeout(() => {
        reuploadTrigger.value = false
    }, 100)
}

const showManualSlipUpload = computed(() => {
    return selectedMethod.value &&
        selectedMethod.value.method_type &&
        !selectedMethod.value.method_type.split('_').includes('express');
});

const refId = ref('')
const getReferenceId = async () => {
    const res = await $api('deposit/get-user-deposit-ref-number')
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    refId.value = res.data
}


onMounted(async () => {
    await depositAckAction()
    if (!selectedMethod.value?.id && methods.value.length > 0) {
        selectChannel(0)
    }
})

const getDashboardCurrency = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency) {
        return true;
    }
    return false
})

watch(() => getDashboardCurrency.value, (isTrue) => {
    if (isTrue) {
        if (dashboardStore.data.currency == 'BDT') {
            getReferenceId()
        }
    }
}, {
    immediate: true
})

const depositMethodList = ref();
const depositChannelList = ref()
const pos = ref({ top: 0, left: 0, x: 0, y: 0 });
const mouseDownHandler = (e) => {
    depositMethodList.value.style.userSelect = 'none';
    pos.value = {
        // The current scroll
        left: depositMethodList.value.scrollLeft,
        top: depositMethodList.value.scrollTop,
        // Get the current mouse position
        x: e.clientX,
        y: e.clientY,
    };
    document.addEventListener('mousemove', mouseMoveHandler);
    document.addEventListener('mouseup', mouseUpHandler);
}
const mouseMoveHandler = (e) => {
    // How far the mouse has been moved
    const dx = e.clientX - pos.value.x;
    const dy = e.clientY - pos.value.y;

    // Scroll the element
    depositMethodList.value.scrollTop = pos.value.top - dy;
    depositMethodList.value.scrollLeft = pos.value.left - dx;
};
const mouseUpHandler = (e) => {
    depositMethodList.value.style.removeProperty('user-select');
    document.removeEventListener('mousemove', mouseMoveHandler);
    document.removeEventListener('mouseup', mouseUpHandler);
};
watch(depositMethodList, (el) => {
    if (el) {
        depositMethodList.value.addEventListener('mousedown', mouseDownHandler);
    }
})

const newmouseDownHandler = (e) => {
    depositChannelList.value.style.userSelect = 'none';
    pos.value = {
        // The current scroll
        left: depositChannelList.value.scrollLeft,
        top: depositChannelList.value.scrollTop,
        // Get the current mouse position
        x: e.clientX,
        y: e.clientY,
    };
    document.addEventListener('mousemove', newmouseMoveHandler);
    document.addEventListener('mouseup', newmouseUpHandler);
}
const newmouseMoveHandler = (e) => {
    // How far the mouse has been moved
    const dx = e.clientX - pos.value.x;
    const dy = e.clientY - pos.value.y;

    // Scroll the element
    depositChannelList.value.scrollTop = pos.value.top - dy;
    depositChannelList.value.scrollLeft = pos.value.left - dx;
};
const newmouseUpHandler = (e) => {
    depositChannelList.value.style.removeProperty('user-select');
    document.removeEventListener('mousemove', newmouseMoveHandler);
    document.removeEventListener('mouseup', newmouseUpHandler);
};
watch(depositChannelList, (el) => {
    if (el) {
        depositChannelList.value.addEventListener('mousedown', newmouseDownHandler);
    }
})

</script>

<style scoped>
.deposit_ok_btn {
    background: linear-gradient(to bottom, var(--primary), var(--secondary));
    color: #fff;
    opacity: 1;
    transition: all 0.3s;
}

.deposit_ok_btn:disabled {
    opacity: 0.5;
}

.deposit_back_btn {
    background: var(--content-lighter);
    color: #fff;
}

.deposit-amount-input-staging {
    text-align: center;
    color: var(--primary) !important;
}

.deposit-number-custom {
    border-radius: 8px !important;
    border: none !important;
    text-align: center;
    color: var(--primary) !important;
    padding-left: 25px !important;
    padding-right: 25px !important;
    font-size: 18px !important;
    padding-top: 15px !important;
    padding-bottom: 15px !important;
    font-weight: 600;
    position: relative;
}

.deposit-number-custom::placeholder {
    font-weight: 400;
    font-size: 16px;
}

.not-ios.deposit-number-custom::placeholder {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.deposit-preset-btn {
    background: linear-gradient(to bottom, #FFE1D1, #FFE1D1);
    color: var(--primary);
    border-radius: 30px;
    transition: all 0.3s;
}

.deposit-preset-btn.active {
    background: linear-gradient(to bottom, var(--primary), var(--secondary));
    color: #FAF7F7;
}

.deposit-bonus-btn {
    background: #1E1D24;
    color: #FAF7F7;
    border-radius: var(--primary-border-radius);
}

.deposit-bonus-btn.active {
    background: #552B1B;
    box-shadow: inset 0px 0px 0px 2px var(--primary);
}

.deposit-bonus-unapply-btn {
    background: #AD0609;
    width: 1rem;
    height: 1rem;
}

.deposit-bonus-unapply-btn>svg {
    width: 10px;
    height: 10px;
    padding: 2px;
}

.deposit-timer-icon {
    color: #1470ED;
}

.deposit-timer-number {
    color: #AD0609;
}

.deposit-bank-info {
    background: #FFE1D1;
    border-radius: var(--primary-border-radius);
}

.deposit-bank-copy-btn {
    background: var(--secondary);
    border-radius: 9999px;
    padding: 5px 10px;
}

.deposit-bank-copy-btn .text-copy,
.deposit-bank-copy-btn span {
    color: #FAF7F7;
}

.deposit-bank-info-1,
.deposit-bank-info-2 {
    color: #0D0C10;
}

.deposit-bank-info-3 {
    color: var(--secondary);
}

.deposit-instruction {
    color: #888693;
}

.deposit-bank-reminder {
    background: #15141A;
    border-radius: var(--primary-border-radius);
    border: 1px solid var(--primary);
    color: #FAF7F7;
}

.deposit-bank-minmax {
    color: #888693;
}

.deposit-transfer-reminder {
    color: #AD0609;
}

.deposit-final-arrow {
    color: #1470ED;
}

.cancel_deposit_btn_1 {
    background: var(--primary);
    border: 1px solid var(--primary);
    border-radius: var(--primary-border-radius);
    color: #FAF7F7;
}

.cancel_deposit_btn_2 {
    background: transparent;
    border: 1px solid var(--primary);
    border-radius: var(--primary-border-radius);
    color: var(--primary);
}

@keyframes caretBMoving {

    0%,
    40% {
        transform: translateY(-12px) scale(2);
        opacity: 0;
    }

    100% {
        transform: translateY(0) scale(2);
        opacity: 1;
    }
}


.transfer-info__caret-double-down--B2 {
    animation: caretBMoving 1s infinite;
    animation-duration: 1s;
    animation-timing-function: ease;
    animation-delay: 0s;
    animation-iteration-count: infinite;
    animation-direction: normal;
    animation-fill-mode: none;
    animation-play-state: running;
    animation-name: caretBMoving;
    animation-timeline: auto;
    animation-range-start: normal;
    animation-range-end: normal;
}

.no-scrollbar::-webkit-scrollbar {
    display: none;
}

.no-scrollbar {
    -ms-overflow-style: none;
    /* IE and Edge */
    scrollbar-width: none;
    /* Firefox */
}

.deposit-topbar {
    position: fixed;
    display: flex;
    justify-content: space-between;
    align-items: center;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    background-color: var(--header-bg);
    box-shadow: 0px 5px 5px 0px rgba(0,0,0,0.75);
	-webkit-box-shadow: 0px 5px 5px 0px rgba(0,0,0,0.75);
	-moz-box-shadow: 0px 5px 5px 0px rgba(0,0,0,0.75);
}

.icon-tick::before {
    color: white;
    fill: white;
}

.icon-back::before {
    color: white;
    fill: white;
}

.icon-live-chat::before {
    color: white;
    fill: white;
}

.deposit-information-box {
    width: calc(100% - 100px);
}

.deposit-information-copy-box {
    width: 100px;
    display: flex;
    justify-content: flex-end;
    align-items: center;
}

.upload_slip_text {
	font-size: 16px;
	font-weight: 600;
}

@media (max-width: 767px) {
	.upload_slip_text {
		font-size: 12px;
	}
}
</style>