<template>
	<div>
		<div v-if="['siam66'].includes(config.public.MERCHANT)" class="container pagcor-mobile-container pt-3">
			<div>
				<div class="pagcor-mobile-choice">{{ $t('your_better_choice') }}</div>
				<p class="text-center text-sm">{{ $t('merchant_footer_pacgor_text', { merchant: config.public.TITLE }) }}
				</p>
			</div>
			<div class="mt-5">
				<div class="flex justify-center items-center">
					<img class="w-[120px]" :src="$pub('/img/footer/pacgor_time.png')" alt="24time" />
				</div>
				<div class="pagcor-info-card-container none-scrollbar">
					<div class="pagcor-info-card">
						<div
							class="w-[100px] h-[100px] pagcor-icon bg-main text-6xl rounded-lg flex justify-center items-center">
							<Icon iconClass="icon-deposit" />
						</div>
						<div class="flex flex-col justify-start">
							<h3 class="font-semibold">{{ $t('deposit') }}</h3>
							<p>{{ $t('average_time') }}</p>
							<div class="relative overflow-hidden mt-1 md:mt-3 w-full h-2 rounded-md average-time-content-container">
								<div class="absolute w-[60%] h-full top-0 left-0 bg-primary rounded-md"></div>
							</div>
						</div>
						<div
							class="text-primary w-[100px] h-[100px] pagcor-countdown-txt inline-flex flex-col justify-center items-center">
							<h1 class="font-bold text-left w-full">15</h1>
							<p class="text-left w-full pl-1">{{ $t('seconds') }}</p>
						</div>
					</div>
					<div class="pagcor-info-card">
						<div
							class="w-[100px] h-[100px] pagcor-icon bg-main text-6xl rounded-lg flex justify-center items-center">
							<Icon iconClass="icon-withdrawal" />
						</div>
						<div class="flex flex-col justify-start">
							<h3 class="font-semibold">{{ $t('withdrawal') }}</h3>
							<p>{{ $t('average_time') }}</p>
							<div class="relative overflow-hidden mt-1 md:mt-3 w-full h-2 rounded-md average-time-content-container">
								<div class="absolute w-[60%] h-full top-0 left-0 bg-primary rounded-md"></div>
							</div>
						</div>
						<div
							class="text-primary w-[100px] h-[100px] pagcor-countdown-txt inline-flex flex-col justify-center items-center">
							<h1 class="font-bold text-left w-full">2</h1>
							<span class="text-left w-full pl-1">{{ $t('minutes') }}</span>
						</div>
					</div>
				</div>
				<div class="average_time_desc my-3 text-center">
					{{ $t('average_time_desc') }}
				</div>
				<div class="pagcor-info-card-container none-scrollbar">
					<div class="pagcor-info-card">
						<div
							class="w-[100px] h-[100px] pagcor-icon bg-main text-6xl rounded-lg flex justify-center items-center">
							<Icon iconClass="icon-profile" />
						</div>
						<div class="flex flex-col justify-start">
							<h3 class="font-semibold">{{ $t('safe_n_guard') }}</h3>
							<p>
								{{ $t('safe_n_guard_desc') }}
							</p>
						</div>
					</div>
					<div class="pagcor-info-card">
						<div
							class="w-[100px] h-[100px] pagcor-icon bg-main text-6xl rounded-lg flex justify-center items-center">
							<Icon iconClass="icon-card" />
						</div>
						<div class="flex flex-col justify-start">
							<h3 class="font-semibold">{{ $t('refined_selection') }}</h3>
							<p>
								{{ $t('refined_selection_desc') }}
							</p>
						</div>
					</div>
					<div class="pagcor-info-card">
						<div
							class="w-[100px] h-[100px] pagcor-icon bg-main text-6xl rounded-lg flex justify-center items-center">
							<Icon iconClass="icon-hm-promotion" />
						</div>
						<div class="flex flex-col justify-start">
							<h3 class="font-semibold">{{ $t('exclusive_bonuses') }}</h3>
							<p>
								{{ $t('exclusive_bonuses_desc') }}
							</p>
						</div>
					</div>
				</div>
				<div class="mt-3">
					<div class="accredited_by_txt">{{ $t('accredited_by') }} :</div>
					<div class="my-5 flex justify-center items-center">
						<img class="w-[80px]" :src="$pub('/img/footer/pacgor_accredit.png')" alt="pagcor" />
					</div>
				</div>
			</div>
		</div>
		<div class="flex flex-wrap relative px-[10px] py-5 mobile_footer_bg">
			<div class="w-1/3">
				<div class="text-xs mobile_footer_text_color font-normal">{{ $t("gaming_license") }}</div>
				<div class="flex flex-col items-start">
					<a v-if="['majubaji'].includes(config.public.MERCHANT)"
						href="https://www.validate-dlaglobal.com/"    target="_blank" rel="noopener noreferrer" >
						<img v-if="['majubaji'].includes(config.public.MERCHANT)" class="h-[35px] my-2" :src="$pub('/img/license/lc.png')" alt="lc">
					</a>
					<img v-else class="w-[70px] my-2" :src="$pub('/img/license/gc.png')" alt="gc">
				</div>
			</div>
			<div class="w-2/3">
				<div class="text-xs mobile_footer_text_color font-normal">{{ $t("certification") }}</div>
				<div class="flex flex-wrap items-center">
					<img class="w-[30px] m-2" :src="$pub('/img/license/bmm_mobile.png')" alt="bmm">
					<img class="w-[70px] m-2" :src="$pub('/img/license/godaddy_mobile.png')" alt="godaddy">
					<img class="w-[30px] m-2" :src="$pub('/img/license/itech_mobile.png')" alt="itech">
					<img class="w-[30px] m-2" :src="$pub('/img/license/tst_mobile.png')" alt="tst">
					<img class="w-[70px] m-2" :src="$pub('/img/license/cf_mobile.png')" alt="cf">
					<img class="w-[50px] m-2" :src="$pub('/img/license/lgms_mobile.png')" alt="lgms">
					<img class="w-[30px] m-2" :src="$pub('/img/license/gl_mobile.png')" alt="gl">
				</div>
			</div>
			<FooterSEO />
			<div class="w-full mt-2">
				<div class="mobile_footer_text_color text-xs font-normal">{{ $t("footer_copy_right", {
					n: new
						Date().getFullYear(), companyname: config.public.TITLE
				})}}</div>
			</div>
		</div>
	</div>
</template>

<script setup>
const config = useRuntimeConfig();
const { $pub } = useNuxtApp();
</script>