import { $fetch } from 'ofetch';
import fs from 'fs';
import path from 'path';

const s3Url = 'https://ibs-designer.s3.dualstack.ap-southeast-1.amazonaws.com/frontend/common_lang/lang/';
const localLangFolder = path.resolve('lang');

// Specify only the language codes, without the `.json` extension
const languageCodes = ['bn','bu','en-id','en','es','hi','id','km','kn','ko','ms','ne','pt','ru','ta','tc','te','th','tl','ur','vn', 'zh','ja','pg','hm','lo'];

async function fetchAndUpdateLang() {
  try {
    // Ensure the lang folder exists
    if (!fs.existsSync(localLangFolder)) {
      fs.mkdirSync(localLangFolder, { recursive: true });
    }

    const downloadPromises = languageCodes.map(async (langCode) => {
      const langFile = `${langCode}.json`;
      const langUrl = `${s3Url}${langFile}`;

      console.log(`Fetching language file for ${langCode} from AWS S3...`);

      try {
        const response = await $fetch(langUrl);

        // Ensure the response is a valid JSON
        if (typeof response !== 'object') {
          throw new Error(`Invalid format for ${langCode} language file. Expected JSON.`);
        }

        const langFilePath = path.join(localLangFolder, langFile);

        fs.writeFileSync(langFilePath, JSON.stringify(response, null, 2), 'utf-8');
        console.log(`Successfully saved ${langCode} language file to ${langFilePath}`);
      } catch (fetchError) {
        console.error(`Error fetching or parsing ${langCode} language file:`, fetchError.message);
      }
    });

    await Promise.all(downloadPromises);

    console.log('All specified language files updated successfully.');
  } catch (error) {
    console.error('Error occurred during the language files update process:', error.message);
  }
}

fetchAndUpdateLang();
