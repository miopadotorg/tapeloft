// Your Supabase project, for collaboration. Leave both empty to run Tapeloft without it.
// Both values are meant to be public: the database rules in supabase/migrations decide who can see what.
// Find them in the Supabase dashboard under Project Settings, API. Never put a secret or service_role key here.
export const SUPABASE_URL = '';
export const SUPABASE_KEY = ''; // the publishable (or anon) key

// Finding devices on the same Wi-Fi. Browsers need somewhere to meet before they connect directly: these are
// free public services, run for testing, with no promise that they stay up. They see an encrypted hello and
// the internet address it comes from, never a song. Empty the first list to turn this off, or put your own
// MQTT broker (over secure WebSocket) and STUN server here.
export const NEARBY_MEETING_POINTS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
export const NEARBY_STUN = ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'];
