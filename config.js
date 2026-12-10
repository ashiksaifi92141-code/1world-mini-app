// Public browser config only. Never expose service-role keys or provider secrets here.
window.ONEWORLD_CONFIG={
 SUPABASE_URL:"https://hvtpwzyfppwcaugaencr.supabase.co",
 SUPABASE_ANON_KEY:"sb_publishable_mGSxP-3IsMF57j70Sn5Z2g_9tLjJIop",
 LIVEKIT_URL:"",
 PLATFORM_NAME:"1WORLD"
};
if(window.supabase?.createClient){
 window.ONEWORLD_SUPABASE=window.supabase.createClient(
  window.ONEWORLD_CONFIG.SUPABASE_URL,
  window.ONEWORLD_CONFIG.SUPABASE_ANON_KEY
 );
}else{
 console.error("1WORLD: Supabase JS library did not load.");
}
