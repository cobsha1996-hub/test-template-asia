<template>
	<div>
		<div class="relative px-[10px] py-5 mobile_footer_bg">
			<div class="grid grid-cols-3 gap-3">
				<div class="col-span-1">
					<div class="text-xs mobile_footer_text_color font-normal">{{$t("gaming_license")}}</div>
					<div class="flex flex-col items-start">
						<img v-if="['goat77'].includes(config.public.MERCHANT)" class="h-[25px] my-2" :src="$pub('/img/license/goat77_gc.svg')" alt="gc">
						<img v-else class="w-[70px] my-2" :src="$pub('/img/license/gc.png')" alt="gc">
					</div>
				</div>
				<div v-if="config.public.MERCHANT == 'pesobet' || config.public.MERCHANT == 'peso88'" class="col-span-2">
					<div class="text-xs mobile_footer_text_color font-normal">{{$t("read_what_our_partners_say", {merchant: config.public.TITLE})}}</div>
					<div class="flex flex-wrap items-start gap-4 mt-3">
						<a href="https://philippinescasinos.ph/" target="_blank">
							<img class="block max-w-[80px]" src="/img/phillipines-casinos.svg" alt="Phillipines Casinos"> 
						</a>
						<a href="https://testcasinos.com/ph/" target="_blank">
							<img class="block max-w-[80px]" src="/img/test-casinos.svg" alt="Test Casinos"> 
						</a>
						<a href="https://spins4win.com/ph/" target="_blank">
							<img class="block max-w-[80px]" :src="$pub('/img/license/spin-4-win.svg')" alt="spin 4 win">
						</a>
					</div>
				</div>
				<div class="col-span-2">
					<div class="text-xs mobile_footer_text_color font-normal">{{$t("certification")}}</div>
					<div class="flex flex-wrap items-center gap-2">
						<img class="w-[30px]" :src="$pub('/img/license/bmm_mobile.png')" alt="bmm">
						<img class="w-[70px]" :src="$pub('/img/license/godaddy_mobile.png')" alt="godaddy">
						<img class="w-[30px]" :src="$pub('/img/license/itech_mobile.png')" alt="itech">
						<img class="w-[30px]" :src="$pub('/img/license/tst_mobile.png')" alt="tst">
						<img class="w-[70px]" :src="$pub('/img/license/cf_mobile.png')" alt="cf">
						<img class="w-[50px]" :src="$pub('/img/license/lgms_mobile.png')" alt="lgms">
						<img class="w-[30px]" :src="$pub('/img/license/gl_mobile.png')" alt="gl">
						<a v-if="config.public.MERCHANT == 'jolibet'" href="https://testcasinos.com/ph/" target="_blank">
							<img class="w-[60px]" :src="$pub('/img/license/test_logo.png')" alt="test_logo">
						</a>
						<a v-if="config.public.MERCHANT == 'jolibet'" href="https://spins4win.com/casinos/philippines/" target="_blank">
							<img class="h-[25px]" :src="$pub('/img/license/Spins4Win.svg')" alt="spin 4 win">
						</a>
						<a v-if="config.public.MERCHANT == 'jolibet'" href="https://sabonginternational.in" target="_blank" >
							<img class="h-[25px]" :src="$pub(`/img/license/sabonginternational.png?v=${config.public.VERSION}`)" alt="sabonginternational">
						</a>
					</div>
				</div>
			</div>
			<FooterSEO />
			<div class="w-full mt-2">
				<div class="mobile_footer_text_color text-xs font-normal">{{$t("footer_copy_right", {n: new Date().getFullYear(), companyname: config.public.TITLE})}}</div>
			</div>
		</div>
	</div>
</template>

<script setup>
const config = useRuntimeConfig();
const { $pub } = useNuxtApp();
</script>