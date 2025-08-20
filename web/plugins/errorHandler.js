let notifySpamTimer = null;
let ENV = null;
 
const notifySlack = async (text, route, preventSpam) => {
  const config = useRuntimeConfig();
  const requiredConfig = {
    "VERSION": config.public.VERSION,
    "VERION_CODE": config.public.VERION_CODE,
    "STATIC_ROOT": config.public.STATIC_ROOT,
    "MERCHANT": config.public.MERCHANT,
    "ENV": config.public.ENV,
    "PUBLIC_BUCKET_FE": config.public.PUBLIC_FE_BUCKET,
  }
  if (preventSpam) {
    if (notifySpamTimer) {
      return;
    }
    notifySpamTimer = setTimeout(() => {
      clearTimeout(notifySpamTimer);
      notifySpamTimer = null;
    }, 10000);
  }

  try {
    const rez = await $fetch('https://slack.com/api/chat.postMessage', {
      method: 'POST',
      body: JSON.stringify({
        channel: config?.public?.IBS_MS_CLI_SLACK_CHANNEL,
        attachments: [
          {
            fallback: text?.message,
            pretext: `*${config.public.ENV} - v${config.public.VERSION}*`,
            title: text?.message,
            title_link: config.API_DOMAIN,
            text: `${`\`\`\`ERROR\n${JSON.stringify(text, null, 2)}\n\`\`\``}\n${`\`\`\`ROUTE\n${route}\n\`\`\``}\n${`\`\`\`PUBLIC ENV\n${JSON.stringify(requiredConfig, null, 2)}\n\`\`\``}`,
            color: "#f22c3d"
          }
        ]
      })
    });
  } catch (err) {
  }
};

export default defineNuxtPlugin((nuxtApp) => {

  ENV = nuxtApp.payload.config?.public?.ENV_CHECKER;
  if (ENV == 'development') return;

  const handleError = async (error, info = '', hook = '') => {
    const route = nuxtApp.$router.currentRoute.value.fullPath;
    const errorDetails = {
      message: error.message,
      stack: error.stack, // This contains the line number and file information
      info,
      hook,
    };

    const formattedError = errorDetails;

    await notifySlack(formattedError, route, true);
  };

  nuxtApp.vueApp.config.errorHandler = async (error, vm, info) => {
    await handleError(error, info, 'Vue');
  };

  nuxtApp.hook('app:error', async (error) => {
    await handleError(error, '', 'Nuxt app');
  });

  nuxtApp.hook('render:errorMiddleware', async (error) => {
    await handleError(error, '', 'Render');
  });

  nuxtApp.hook('vue:error', async (error) => {
    await handleError(error, '', 'Vue hook');
  });
});
