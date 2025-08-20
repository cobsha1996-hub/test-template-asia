import { defineNuxtModule, addComponent, createResolver } from '@nuxt/kit'

// Module options TypeScript interface definition
export default defineNuxtModule({
  meta: {
    name: 'ibs-fe-template',
    configKey: 'feTemplate'
  },
  // Default configuration options of the Nuxt module
  setup (options, nuxt) {
    const resolver = createResolver(import.meta.url)

    // options coming from nuxt.config.js => feTemplate, which set from env js
    // Deposit
    addComponent({
      name: 'MerchantDepositMain', // name of the component to be used in vue templates
      filePath: resolver.resolve(`../merchant_components/Deposit/${options.deposit}/MerchantDepositMain.vue`)
    })

    addComponent({
      name: 'MerchantDepositBankTransfer',
      filePath: resolver.resolve(`../merchant_components/Deposit/${options.deposit}/MerchantDepositBankTransfer.vue`)
    })

    addComponent({
      name: 'MerchantDepositEWallet',
      filePath: resolver.resolve(`../merchant_components/Deposit/${options.deposit}/MerchantDepositEWallet.vue`)
    })

    addComponent({
      name: 'MerchantDepositOnlineBanking',
      filePath: resolver.resolve(`../merchant_components/Deposit/${options.deposit}/MerchantDepositOnlineBanking.vue`)
    })

    addComponent({
      name: 'MerchantDepositCrypto',
      filePath: resolver.resolve(`../merchant_components/Deposit/${options.deposit}/MerchantDepositCrypto.vue`)
    })

    /*temporary use - dow*/
    addComponent({
      name: 'MerchantDepositCryptoNew',
      filePath: resolver.resolve(`../merchant_components/Deposit/${options.deposit}/MerchantDepositCryptoNew.vue`)
    })

    addComponent({
      name: 'MerchantDepositBankExpress',
      filePath: resolver.resolve(`../merchant_components/Deposit/${options.deposit}/MerchantDepositBankExpress.vue`)
    })

    addComponent({
      name: 'MerchantDeposit',
      filePath: resolver.resolve(`../merchant_components/Deposit/${options.deposit}/MerchantDeposit.vue`)
    })

    addComponent({
      name: 'MerchantDepositGcashManual',
      filePath: resolver.resolve(`../merchant_components/Deposit/${options.deposit}/MerchantDepositGcashManual.vue`)
    })

    addComponent({
      name: 'MerchantDepositBonusModal',
      filePath: resolver.resolve(`../merchant_components/Deposit/${options.deposit}/MerchantDepositBonusModal.vue`)
    })

    addComponent({
      name: 'MerchantDepositBonusSelect',
      filePath: resolver.resolve(`../merchant_components/Deposit/${options.deposit}/MerchantDepositBonusSelect.vue`)
    })

    addComponent({
      name: 'MerchantDepositCreditCard',
      filePath: resolver.resolve(`../merchant_components/Deposit/${options.deposit}/MerchantDepositCreditCard.vue`)
    })

    /* Login Register */
    addComponent({
      name: 'MerchantAuthReg', 
      filePath: resolver.resolve(`../merchant_components/AuthReg/${options.authReg}/MerchantAuthReg.vue`)
    })

    if ([6].includes(options.authReg)) {
      addComponent({
        name: 'MerchantAuthRegCurrency1', 
        filePath: resolver.resolve(`../merchant_components/AuthReg/${options.authReg}/MerchantAuthRegCurrency1.vue`)
      })

      addComponent({
        name: 'MerchantAuthRegCurrency2', 
        filePath: resolver.resolve(`../merchant_components/AuthReg/${options.authReg}/MerchantAuthRegCurrency2.vue`)
      })
    }

    addComponent({
      name: 'MerchantReg', 
      filePath: resolver.resolve(`../merchant_components/Register/${options.register}/MerchantReg.vue`)
    })

    if ([13].includes(options.register)) {
      addComponent({
        name: 'MerchantFull', 
        filePath: resolver.resolve(`../merchant_components/Register/${options.register}/MerchantFull.vue`)
      })

      addComponent({
        name: 'MerchantQuick', 
        filePath: resolver.resolve(`../merchant_components/Register/${options.register}/MerchantQuick.vue`)
      })
    }

    if ([22, 23, 26,27,29,31].includes(options.register)) {
      addComponent({
        name: 'MerchantRegCurrency1', 
        filePath: resolver.resolve(`../merchant_components/Register/${options.register}/MerchantRegCurrency1.vue`)
      })

      addComponent({
        name: 'MerchantRegCurrency2', 
        filePath: resolver.resolve(`../merchant_components/Register/${options.register}/MerchantRegCurrency2.vue`)
      })
    }

    addComponent({
      name: 'MerchantLogin', 
      filePath: resolver.resolve(`../merchant_components/Login/${options.login}/MerchantLogin.vue`)
    })

    if ([13].includes(options.login)) {
      addComponent({
        name: 'MerchantLoginCurrency1', 
        filePath: resolver.resolve(`../merchant_components/Login/${options.login}/MerchantLoginCurrency1.vue`)
      })

      addComponent({
        name: 'MerchantLoginCurrency2', 
        filePath: resolver.resolve(`../merchant_components/Login/${options.login}/MerchantLoginCurrency2.vue`)
      })
    }

    /* Forgot Password */
    addComponent({
      name: 'MerchantForgotPasswordModal', 
      filePath: resolver.resolve(`../merchant_components/ForgotPasswordModal/${options.forgotPasswordModal}/MerchantForgotPasswordModal.vue`)
    })

    /* Home */
    addComponent({
      name: 'MerchantHome', 
      filePath: resolver.resolve(`../merchant_components/Home/${options.home}/MerchantHome.vue`)
    })

    addComponent({
      name: 'MerchantHomeGameSlider', 
      filePath: resolver.resolve(`../merchant_components/Home/${options.home}/MerchantHomeGameSlider.vue`)
    })

    addComponent({
      name: 'MerchantHomeAW8GameSlider', 
      filePath: resolver.resolve(`../merchant_components/Home/${options.home}/MerchantHomeAW8GameSlider.vue`)
    })

    addComponent({
      name: 'MerchantHomeMobile', 
      filePath: resolver.resolve(`../merchant_components/Home/${options.home}/MerchantHomeMobile.vue`)
    })

    addComponent({
      name: 'MerchantHomeGameContainer', 
      filePath: resolver.resolve(`../merchant_components/HomeGameContainer/${options.homeGameContainer}/MerchantHomeGameContainer.vue`)
    })

    addComponent({
      name: 'MerchantHomeGameContainerMobile', 
      filePath: resolver.resolve(`../merchant_components/HomeGameContainerMobile/${options.homeGameContainerMobile}/MerchantHomeGameContainerMobile.vue`)
    })

    /* TopBar */
    addComponent({
      name: 'MerchantTopBar', 
      filePath: resolver.resolve(`../merchant_components/TopBar/${options.topbar}/MerchantTopBar.vue`)
    })

    addComponent({
      name: 'MerchantTopBarBottom', 
      filePath: resolver.resolve(`../merchant_components/TopBar/${options.topbar}/MerchantTopBarBottom.vue`)
    })

    // Footer
    addComponent({
      name: 'MerchantFooter',
      filePath: resolver.resolve(`../merchant_components/Footer/${options.footer}/MerchantFooter.vue`)
    })

    // Footer Mobile
    addComponent({
      name: 'MerchantFooterMobile',
      filePath: resolver.resolve(`../merchant_components/FooterMobile/${options.footerMobile}/MerchantFooterMobile.vue`)
    })

    /* MenuNav */
    addComponent({
      name: 'MerchantMenuNav', 
      filePath: resolver.resolve(`../merchant_components/MenuNav/${options.menunav}/MerchantMenuNav.vue`)
    })

    /* MobileSideBar */
    addComponent({
      name: 'MobileSideBar', 
      filePath: resolver.resolve(`../merchant_components/MobileSideBar/${options.mobilesidebar}/MobileSideBar.vue`)
    })

    // Game Container Mobile
    addComponent({
      name: 'MerchantGameContainerMobile', 
      filePath: resolver.resolve(`../merchant_components/GameContainerMobile/${options.gameContainerMobile}/MerchantGameContainerMobile.vue`)
    })

    if ([3, 4].includes(options.gameContainerMobile)) {
      addComponent({
        name: 'MerchantGameContainerMobileDisplay1', 
        filePath: resolver.resolve(`../merchant_components/GameContainerMobile/${options.gameContainerMobile}/MerchantGameContainerMobileDisplay1.vue`)
      })
    }

    // Game Container
    addComponent({
      name: 'GameContainer',
      filePath: resolver.resolve(`../merchant_components/GameContainer/${options.gameContainer}/MerchantGameContainer.vue`)
    })

    // Promotion
    addComponent({
      name: 'PromotionMain',
      filePath: resolver.resolve(`../merchant_components/Promotion/${options.promotion}/PromotionMain.vue`)
    })

    // APP Page
    addComponent({
      name: 'MerchantAPP',
      filePath: resolver.resolve(`../merchant_components/App/${options.app}/MerchantApp.vue`)
    })

    // Promo page
    addComponent({
      name: 'MerchantPromoCenter',
      filePath: resolver.resolve(`../merchant_components/PromoCenter/${options.promoCenter}/MerchantPromoCenter.vue`)
    })

    // Agent Bonus Overview page
    addComponent({
      name: 'MerchantOverview',
      filePath: resolver.resolve(`../merchant_components/AgentBonus/${options.agentBonus}/MerchantOverview.vue`)
    })

    // Agent Bonus Turnover Report page
    addComponent({
      name: 'MerchantTurnoverReport',
      filePath: resolver.resolve(`../merchant_components/AgentBonus/${options.agentBonus}/MerchantTurnoverReport.vue`)
    })

    // Agent Bonus Winloss Report page
    addComponent({
      name: 'MerchantWinlossReport',
      filePath: resolver.resolve(`../merchant_components/AgentBonus/${options.agentBonus}/MerchantWinlossReport.vue`)
    })

    // Agent Bonus Agent Betting Report page
    addComponent({
      name: 'MerchantAgentBettingReport',
      filePath: resolver.resolve(`../merchant_components/AgentBonus/${options.agentBonus}/MerchantAgentBettingReport.vue`)
    })

    // Agent Bonus Rebate Report page
    addComponent({
      name: 'MerchantRebateReport',
      filePath: resolver.resolve(`../merchant_components/AgentBonus/${options.agentBonus}/MerchantRebateReport.vue`)
    })

    // Agent Bonus Downlines page
    addComponent({
      name: 'MerchantDownlines',
      filePath: resolver.resolve(`../merchant_components/AgentBonus/${options.agentBonus}/MerchantDownlines.vue`)
    })

    // Agent Betting Bonus page
    addComponent({
      name: 'MerchantAgentBettingBonus',
      filePath: resolver.resolve(`../merchant_components/AgentBonus/${options.agentBonus}/MerchantAgentBettingBonus.vue`)
    })

    // Agent Betting Bonus page
    addComponent({
      name: 'MerchantCompanyReport',
      filePath: resolver.resolve(`../merchant_components/AgentBonus/${options.agentBonus}/MerchantCompanyReport.vue`)
    })

    // Announcement Modal
    addComponent({
      name: 'MerchantAnnouncement',
      filePath: resolver.resolve(`../merchant_components/Announcement/${options.announcement}/MerchantAnnouncement.vue`)
    })

    if ([4].includes(options.announcement)) {
      addComponent({
        name: 'MerchantAnnouncementCurrency1', 
        filePath: resolver.resolve(`../merchant_components/Announcement/${options.announcement}/MerchantAnnouncementCurrency1.vue`)
      })

      addComponent({
        name: 'MerchantAnnouncementCurrency2', 
        filePath: resolver.resolve(`../merchant_components/Announcement/${options.announcement}/MerchantAnnouncementCurrency2.vue`)
      })
    }

    // Withdrawal
    addComponent({
      name: 'MerchantWithdrawal',
      filePath: resolver.resolve(`../merchant_components/Withdrawal/${options.withdrawal}/MerchantWithdrawal.vue`)
    })

    addComponent({
      name: 'MerchantWithdrawalAffiliateForm',
      filePath: resolver.resolve(`../merchant_components/Withdrawal/${options.withdrawal}/MerchantWithdrawalAffiliateForm.vue`)
    })

    addComponent({
      name: 'MerchantWithdrawalBankForm',
      filePath: resolver.resolve(`../merchant_components/Withdrawal/${options.withdrawal}/MerchantWithdrawalBankForm.vue`)
    })

    addComponent({
      name: 'MerchantWithdrawalCryptoForm',
      filePath: resolver.resolve(`../merchant_components/Withdrawal/${options.withdrawal}/MerchantWithdrawalCryptoForm.vue`)
    })
    
    addComponent({
      name: 'MerchantWithdrawalMethod',
      filePath: resolver.resolve(`../merchant_components/Withdrawal/${options.withdrawal}/MerchantWithdrawalMethod.vue`)
    })

    addComponent({
      name: 'MerchantWithdrawalMethodLite',
      filePath: resolver.resolve(`../merchant_components/Withdrawal/${options.withdrawal}/MerchantWithdrawalMethodLite.vue`)
    })

    addComponent({
      name: 'MerchantWithdrawalSummary',
      filePath: resolver.resolve(`../merchant_components/Withdrawal/${options.withdrawal}/MerchantWithdrawalSummary.vue`)
    })

    addComponent({
      name: 'MerchantWithdrawalSummaryLite',
      filePath: resolver.resolve(`../merchant_components/Withdrawal/${options.withdrawal}/MerchantWithdrawalSummaryLite.vue`)
    })
    
    addComponent({
      name: 'MerchantLuckySpin',
      filePath: resolver.resolve(`../merchant_components/LuckySpin/${options.luckySpin}/MerchantLuckySpin.vue`)
    })

    // Account
    addComponent({
      name: 'MerchantAccount',
      filePath: resolver.resolve(`../merchant_components/Account/${options.account}/MerchantAccount.vue`)
    })

    // Referral
    addComponent({
      name: 'MerchantReferral',
      filePath: resolver.resolve(`../merchant_components/Referral/${options.referral}/MerchantReferral.vue`)
    })

    // ReferralUser
    addComponent({
      name: 'MerchantReferralUser',
      filePath: resolver.resolve(`../merchant_components/ReferralUser/${options.referralUser}/MerchantReferralUser.vue`)
    })

    // Game Menu
    addComponent({
      name: 'MerchantGameMenu',
      filePath: resolver.resolve(`../merchant_components/GameMenu/${options.gameMenu}/MerchantGameMenu.vue`)
    })

    nuxt.hook('nitro:config', async (nitroConfig) => {
      nitroConfig.publicAssets ||= []
      nitroConfig.publicAssets.push({
        baseURL: options.extendPublicFolder,
        dir: resolver.resolve(`../merchant_public/${options.extendPublicFolder}`),
        maxAge: 60 * 60 * 24 // 1 day
      })
    })
  }
})
