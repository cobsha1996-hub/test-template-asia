import os from 'os';

const countryToTimeZone = {
    'AF': 'Asia/Kabul',
    'AL': 'Europe/Tirane',
    'DZ': 'Africa/Algiers',
    'AD': 'Europe/Andorra',
    'AO': 'Africa/Luanda',
    'AR': 'America/Argentina/Buenos_Aires',
    'AM': 'Asia/Yerevan',
    'AU': 'Australia/Sydney', // Australia has multiple time zones
    'AT': 'Europe/Vienna',
    'AZ': 'Asia/Baku',
    'BH': 'Asia/Bahrain',
    'BD': 'Asia/Dhaka',
    'BY': 'Europe/Minsk',
    'BE': 'Europe/Brussels',
    'BZ': 'America/Belize',
    'BJ': 'Africa/Porto-Novo',
    'BT': 'Asia/Thimphu',
    'BO': 'America/La_Paz',
    'BA': 'Europe/Sarajevo',
    'BW': 'Africa/Gaborone',
    'BR': 'America/Sao_Paulo', // Brazil has multiple time zones
    'BN': 'Asia/Brunei',
    'BG': 'Europe/Sofia',
    'BF': 'Africa/Ouagadougou',
    'BI': 'Africa/Bujumbura',
    'KH': 'Asia/Phnom_Penh',
    'CM': 'Africa/Douala',
    'CA': 'America/Toronto', // Canada has multiple time zones
    'CV': 'Atlantic/Cape_Verde',
    'CF': 'Africa/Bangui',
    'TD': 'Africa/Ndjamena',
    'CL': 'America/Santiago',
    'CN': 'Asia/Shanghai', // China has one official time zone
    'CO': 'America/Bogota',
    'CR': 'America/Costa_Rica',
    'HR': 'Europe/Zagreb',
    'CU': 'America/Havana',
    'CY': 'Asia/Nicosia',
    'CZ': 'Europe/Prague',
    'CD': 'Africa/Kinshasa', // DR Congo has multiple time zones
    'DK': 'Europe/Copenhagen',
    'DJ': 'Africa/Djibouti',
    'DO': 'America/Santo_Domingo',
    'EC': 'America/Guayaquil', // Galapagos uses a different time zone
    'EG': 'Africa/Cairo',
    'SV': 'America/El_Salvador',
    'EE': 'Europe/Tallinn',
    'ET': 'Africa/Addis_Ababa',
    'FI': 'Europe/Helsinki',
    'FR': 'Europe/Paris',
    'DE': 'Europe/Berlin',
    'GH': 'Africa/Accra',
    'GR': 'Europe/Athens',
    'GT': 'America/Guatemala',
    'HT': 'America/Port-au-Prince',
    'HN': 'America/Tegucigalpa',
    'HU': 'Europe/Budapest',
    'IS': 'Atlantic/Reykjavik',
    'IN': 'Asia/Kolkata',
    'ID': 'Asia/Jakarta', // Indonesia has multiple time zones
    'IR': 'Asia/Tehran',
    'IQ': 'Asia/Baghdad',
    'IE': 'Europe/Dublin',
    'IL': 'Asia/Jerusalem',
    'IT': 'Europe/Rome',
    'JM': 'America/Jamaica',
    'JP': 'Asia/Tokyo',
    'JO': 'Asia/Amman',
    'KZ': 'Asia/Almaty', // Kazakhstan has multiple time zones
    'KE': 'Africa/Nairobi',
    'KR': 'Asia/Seoul',
    'KW': 'Asia/Kuwait',
    'LA': 'Asia/Vientiane',
    'LV': 'Europe/Riga',
    'LB': 'Asia/Beirut',
    'LY': 'Africa/Tripoli',
    'LT': 'Europe/Vilnius',
    'LU': 'Europe/Luxembourg',
    'MG': 'Indian/Antananarivo',
    'MY': 'Asia/Kuala_Lumpur',
    'MX': 'America/Mexico_City', // Mexico has multiple time zones
    'MA': 'Africa/Casablanca',
    'MM': 'Asia/Yangon',
    'NP': 'Asia/Kathmandu',
    'NL': 'Europe/Amsterdam',
    'NZ': 'Pacific/Auckland',
    'NI': 'America/Managua',
    'NE': 'Africa/Niamey',
    'NG': 'Africa/Lagos',
    'NO': 'Europe/Oslo',
    'OM': 'Asia/Muscat',
    'PK': 'Asia/Karachi',
    'PA': 'America/Panama',
    'PG': 'Pacific/Port_Moresby',
    'PY': 'America/Asuncion',
    'PE': 'America/Lima',
    'PH': 'Asia/Manila',
    'PL': 'Europe/Warsaw',
    'PT': 'Europe/Lisbon',
    'QA': 'Asia/Qatar',
    'RO': 'Europe/Bucharest',
    'RU': 'Europe/Moscow', // Russia has multiple time zones
    'RW': 'Africa/Kigali',
    'SA': 'Asia/Riyadh',
    'SN': 'Africa/Dakar',
    'RS': 'Europe/Belgrade',
    'SG': 'Asia/Singapore',
    'SK': 'Europe/Bratislava',
    'SI': 'Europe/Ljubljana',
    'SO': 'Africa/Mogadishu',
    'ZA': 'Africa/Johannesburg',
    'ES': 'Europe/Madrid', // Canary Islands use a different time zone
    'LK': 'Asia/Colombo',
    'SE': 'Europe/Stockholm',
    'CH': 'Europe/Zurich',
    'SY': 'Asia/Damascus',
    'TH': 'Asia/Bangkok',
    'TN': 'Africa/Tunis',
    'TR': 'Europe/Istanbul',
    'UG': 'Africa/Kampala',
    'UA': 'Europe/Kyiv',
    'AE': 'Asia/Dubai',
    'GB': 'Europe/London',
    'US': 'America/New_York', // USA has multiple time zones
    'UY': 'America/Montevideo',
    'UZ': 'Asia/Tashkent',
    'VE': 'America/Caracas',
    'VN': 'Asia/Ho_Chi_Minh',
    'YE': 'Asia/Aden',
    'ZM': 'Africa/Lusaka',
    'ZW': 'Africa/Harare'
};

export default defineEventHandler(async (event) => {
    const params = getQuery(event)
    if (params?.debug && params['debug'] == '13579') {
        const headers = getHeaders(event);
        
        const memoryUsage = process.memoryUsage();
        const loadAverage = os.loadavg();
        
        const config = useRuntimeConfig()
        
        const countryCode = headers['cf-ipcountry'];
        const timeZone = countryToTimeZone[countryCode] || 'UTC';
        
        const output = {
            status: 'running',
            project: config.public.MERCHANT,
            version: new Date(config.public.VERSION).toLocaleString('en-US', { timeZone }),
            totalMemoryMB: (os.totalmem() / 1024 / 1024).toFixed(2),
            freeMemoryMB: (os.freemem() / 1024 / 1024).toFixed(2),
            processMemoryMB: {
                rss: (process.memoryUsage().rss / 1024 / 1024).toFixed(2),
                heapTotal: (process.memoryUsage().heapTotal / 1024 / 1024).toFixed(2),
                heapUsed: (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2),
                external: (process.memoryUsage().external / 1024 / 1024).toFixed(2),
            },
            cpuUsage: process.cpuUsage(),
            loadAverage: os.loadavg(),
            systemUptime: os.uptime(),
            processUptime: process.uptime(),
        }
        
        event.node.res.end(JSON.stringify(output, undefined, 4));
    } else {
        event.node.res.statusCode = 403
        event.node.res.end('Forbidden.')
    }
});