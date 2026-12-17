// TEST REPOSITORY ONLY. Fill both values using the separate test project dashboard.
const URL = 'https://jggvbmlifpyksgxjhpcb.supabase.co';
const PUBLIC_KEY = 'sb_publishable_RCXR8mvRfuyVwYeZHcUWsQ_5Ai0hKpP';
export function stagingConfig(){
 if (!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(URL) || URL.includes('srzfbojjtrbmflhsgczt') || !/^sb_publishable_[A-Za-z0-9_-]+$/.test(PUBLIC_KEY)) throw new Error('Staging database is not configured. Use a separate test project and its publishable key.');
 return {url:URL,key:PUBLIC_KEY};
}
