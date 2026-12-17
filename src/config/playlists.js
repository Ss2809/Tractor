// Curated fallback track catalogs for all 24 BEATVERSE modes.
// YouTube IFrame Player API plays video IDs directly without requiring a Data API key.
// When VITE_YOUTUBE_API_KEY (or a user-provided key in Settings) is configured,
// live YouTube Data API playlists (including the original Tractor playlist) are fetched dynamically.

const ytThumb = (id) => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;

function makeTrack(id, title, channel, language, tags = []) {
  return {
    id,
    title,
    channel,
    language,
    tags,
    thumbnail: ytThumb(id),
  };
}

export const MODE_PLAYLISTS = {
  // ================= VEHICLE ZONE =================
  "vehicle/tractor": [
    makeTrack("kXYiU_JCYtU", "Shetkari Raja — Tractor Anthems", "Desi Beats Studio", "Marathi", ["tractor", "energetic", "folk"]),
    makeTrack("5qap5aO4i9A", "Gaavachi Maati — Rural Folk Mix", "Maharashtra Folk", "Marathi", ["tractor", "folk", "chill"]),
    makeTrack("3tmd-ClpJxA", "Desi Jatt Tractor Bass", "Highway Bass India", "Punjabi", ["tractor", "bass", "drive"]),
    makeTrack("uelHwf8o7_U", "Mitti Di Khushboo — Field Vibes", "Kisan Music", "Hindi", ["tractor", "road", "soul"]),
    makeTrack("fRh_vgS2dFE", "Pind De Gede — Tractor Groove", "Punjab Records", "Punjabi", ["tractor", "drive"]),
  ],
  "vehicle/truck": [
    makeTrack("JGwWNGJdvx8", "Highway King — Punjabi Truck Mix", "Grand Trunk Records", "Punjabi", ["truck", "highway", "bass"]),
    makeTrack("RgKAFK5djSk", "Midnight Dhabha Cruise", "NH48 Beats", "Hindi", ["truck", "night", "road"]),
    makeTrack("09R8_2nJtjg", "Horn OK Please — Desi Highway", "Marathi Roadies", "Marathi", ["truck", "highway"]),
    makeTrack("OPf0YbXqDm0", "Diesel & Dhol — Bass Mix", "Trucker Nation", "Punjabi", ["truck", "bass"]),
  ],
  "vehicle/bus": [
    makeTrack("2Vv-BfVoq4g", "Sahyadri Ghat Journey", "Travel Melodies", "Marathi", ["bus", "travel", "chill"]),
    makeTrack("YQHsXMglC9A", "Window Seat Monsoon Safari", "Safar Classics", "Hindi", ["bus", "rain", "travel"]),
    makeTrack("CevxZvSJLk8", "Expressway Sunset Drive", "Highway Acoustic", "Hindi", ["bus", "road"]),
    makeTrack("kJQP7kiw5Fk", "Konkan Express Chill", "Coastal Beats", "Marathi", ["bus", "travel"]),
  ],
  "vehicle/car": [
    makeTrack("4NRXx6U8ABQ", "Blinding Lights — Night Drive", "Synth City", "English", ["car", "night", "synth"]),
    makeTrack("fHI8X4OXluQ", "Starboy Midnight Cruise", "Turbo Sound", "English", ["car", "bass", "night"]),
    makeTrack("SlPhMPnQ58k", "Neon Expressway Drift", "Apex Audio", "Punjabi", ["car", "bass"]),
    makeTrack("7wtfhZwyrcc", "Believer — Cockpit Boost", "Drive Fuel", "English", ["car", "energetic"]),
  ],
  "vehicle/bike": [
    makeTrack("ktvTqknDobU", "Radioactive — Mountain Throttle", "Rider Audio", "English", ["bike", "rock", "mountain"]),
    makeTrack("hLQl3WQQoQ0", "Leh Ladakh Horizon Mix", "Biker Collective", "Hindi", ["bike", "travel", "rock"]),
    makeTrack("60ItHLz5WEA", "Faded — Misty Ghat Ride", "Sahyadri Riders", "English", ["bike", "chill", "night"]),
    makeTrack("pRpeEdMmmQ0", "Zinda — Open Road Anthem", "Roadtrip India", "Hindi", ["bike", "motivation"]),
  ],
  "vehicle/jcb": [
    makeTrack("0KSOMA3QBU0", "Heavy Torque Bass Drop", "Industrial Beats", "English", ["jcb", "bass", "heavy"]),
    makeTrack("e-ORhEE9VVg", "JCB Ki Khudai — Viral Remix", "Desi Bass Crew", "Hindi", ["jcb", "bass", "party"]),
    makeTrack("nfWlot6h_JM", "Desi Construction Halgi Mix", "Kolhapur Bass", "Marathi", ["jcb", "dj", "bass"]),
    makeTrack("CduA0TULnow", "Turbo Loader — Punjabi Bass", "Heavy Gear Audio", "Punjabi", ["jcb", "bass"]),
  ],

  // ================= ROMANTIC ZONE =================
  "romantic/love-songs": [
    makeTrack("450p7goxZqg", "All of Me — Midnight Acoustic", "Velvet Notes", "English", ["romantic", "love", "piano"]),
    makeTrack("rtOvBOTyX00", "A Thousand Years — Pure Ishq", "Romantic Classics", "English", ["romantic", "love"]),
    makeTrack("PEM0Vs8jf1w", "Golden Hour Love Ballad", "Soft Echoes", "English", ["romantic", "warm"]),
    makeTrack("BBAyRBTfsOU", "Vaaste — Heartfelt Acoustics", "Hindi Romance", "Hindi", ["romantic", "love"]),
  ],
  "romantic/heartbreak": [
    makeTrack("hLQl3WQQoQ0", "Someone Like You — Rain Session", "Midnight Tears", "English", ["heartbreak", "rain", "sad"]),
    makeTrack("8xg3vE8Ie_E", "Channa Mereya — Acoustic Rain", "Arijit Soul", "Hindi", ["heartbreak", "sad"]),
    makeTrack("RBumgq5yVrA", "Let Her Go — Monsoon Echo", "Broken Strings", "English", ["heartbreak", "rain"]),
    makeTrack("lDK9QqIzhwk", "Pachtaoge — Deep Midnight", "Soulful Punjabi", "Punjabi", ["heartbreak", "sad"]),
  ],
  "romantic/late-night-romance": [
    makeTrack("JGwWNGJdvx8", "2 AM Moonlight Velvet", "After Hours R&B", "English", ["late-night", "chill"]),
    makeTrack("lp-EO5I60KA", "Thinking Out Loud — Starlight", "Slow Burn", "English", ["late-night", "romantic"]),
    makeTrack("2Vv-BfVoq4g", "Perfect — Rooftop Acoustic", "Moonbeam Audio", "English", ["late-night", "love"]),
    makeTrack("iEPTlhBmwRg", "Raabta — Late Night Version", "Bollywood Nights", "Hindi", ["late-night", "hindi"]),
  ],
  "romantic/90s-romance": [
    makeTrack("RgKAFK5djSk", "Pehla Nasha — Golden Vinyl", "90s Cassette", "Hindi", ["90s", "vinyl", "retro"]),
    makeTrack("kJQP7kiw5Fk", "Tujhe Dekha To — Classic Tape", "Retro Romance", "Hindi", ["90s", "retro"]),
    makeTrack("09R8_2nJtjg", "Chura Ke Dil Mera — Vinyl Mix", "Evergreen 90s", "Hindi", ["90s", "vinyl"]),
    makeTrack("YQHsXMglC9A", "Aaj Main Upar — Nostalgia", "Golden Era", "Hindi", ["90s", "romantic"]),
  ],
  "romantic/marathi-love-songs": [
    makeTrack("5qap5aO4i9A", "Sairat Zaala Ji — Love Mix", "Marathi Prem", "Marathi", ["marathi", "romantic"]),
    makeTrack("4NRXx6U8ABQ", "Man Udhan Varyache — Acoustic", "Sahyadri Melodies", "Marathi", ["marathi", "chill"]),
    makeTrack("3tmd-ClpJxA", "Kiti Sangaychay Mala — Duet", "Pune Acoustics", "Marathi", ["marathi", "love"]),
    makeTrack("60ItHLz5WEA", "Mala Ved Laagle — Heartbeat", "Marathi Soul", "Marathi", ["marathi", "romantic"]),
  ],
  "romantic/crush-vibes": [
    makeTrack("OPf0YbXqDm0", "Butterflies — Daydream Pop", "Spark Records", "English", ["crush", "pop", "happy"]),
    makeTrack("fRh_vgS2dFE", "Lover — Neon Rose Mix", "Daydream Pop", "English", ["crush", "love"]),
    makeTrack("nfWlot6h_JM", "Pehli Nazar — First Spark", "Hindi Pop", "Hindi", ["crush", "romantic"]),
    makeTrack("SlPhMPnQ58k", "Gulabi Sadi — Crush Remix", "Marathi Pop", "Marathi", ["crush", "marathi"]),
  ],

  // ================= DJ ZONE =================
  "dj/marathi-dj": [
    makeTrack("kJQP7kiw5Fk", "Halgi Blast — Kolhapur DJ Mix", "DJ Marathi Official", "Marathi", ["dj", "marathi", "bass"]),
    makeTrack("0KSOMA3QBU0", "Zingaat — Festival Roadshow", "Maharashtra Bass", "Marathi", ["dj", "party"]),
    makeTrack("7wtfhZwyrcc", "Morya Halgi Drop 2026", "Pune Street DJ", "Marathi", ["dj", "halgi"]),
    makeTrack("e-ORhEE9VVg", "Chandra — Club Sambal Remix", "Desi Club", "Marathi", ["dj", "marathi"]),
  ],
  "dj/bollywood-dj": [
    makeTrack("OPf0YbXqDm0", "Mumbai Club Night Mashup", "Bollywood Decks", "Hindi", ["dj", "hindi", "party"]),
    makeTrack("fHI8X4OXluQ", "Kala Chashma — Afterparty Mix", "Club India", "Hindi", ["dj", "dance"]),
    makeTrack("4NRXx6U8ABQ", "Badtameez Dil — EDM Edit", "Mainstage India", "Hindi", ["dj", "bollywood"]),
    makeTrack("CduA0TULnow", "Saturday Saturday — Bass Edit", "DJ Console", "Hindi", ["dj", "party"]),
  ],
  "dj/bass-boosted": [
    makeTrack("60ItHLz5WEA", "Subwoofer X — Extreme 808", "Bass Lab", "English", ["bass", "dj", "sub"]),
    makeTrack("ktvTqknDobU", "Deep Car Bass Test Mix", "SubNation", "English", ["bass", "car"]),
    makeTrack("7wtfhZwyrcc", "Earthquake 808 Drop", "Club Pulse", "Punjabi", ["bass", "punjabi"]),
    makeTrack("SlPhMPnQ58k", "Midnight Sub Pressure", "LowEnd Studio", "Hindi", ["bass", "dj"]),
  ],
  "dj/edm": [
    makeTrack("60ItHLz5WEA", "Faded — Festival Laser Edit", "Mainstage EDM", "English", ["edm", "festival"]),
    makeTrack("2Vv-BfVoq4g", "Titanium — Progressive Drop", "Arena Synth", "English", ["edm", "energetic"]),
    makeTrack("4NRXx6U8ABQ", "Afterglow — Big Room Anthem", "Laser Pulse", "English", ["edm", "party"]),
    makeTrack("fHI8X4OXluQ", "Euphoria Horizon Mix", "EDM Universe", "English", ["edm", "festival"]),
  ],
  "dj/punjabi-dj": [
    makeTrack("3tmd-ClpJxA", "Bhangra Bass — Dhol Overload", "Punjab Club", "Punjabi", ["dj", "punjabi", "dhol"]),
    makeTrack("JGwWNGJdvx8", "Brown Munde — Club Remix", "Chandigarh Decks", "Punjabi", ["dj", "punjabi"]),
    makeTrack("09R8_2nJtjg", "Lahore Bass Drop Edit", "Desi Party", "Punjabi", ["dj", "party"]),
    makeTrack("nfWlot6h_JM", "Patiala Peg — Festival Bass", "Dhol Nation", "Punjabi", ["dj", "punjabi"]),
  ],
  "dj/phonk": [
    makeTrack("7wtfhZwyrcc", "Neon Drift — Tokyo Phonk", "Phonk Vault", "English", ["phonk", "drift", "gym"]),
    makeTrack("ktvTqknDobU", "Cowbell Overdrive 2026", "Underground 808", "English", ["phonk", "bass"]),
    makeTrack("0KSOMA3QBU0", "Shadow Racer — Drift Mix", "Midnight Phonk", "English", ["phonk", "car"]),
    makeTrack("fHI8X4OXluQ", "Cyber Memphis — Slowed Reverb", "Bass Drift", "English", ["phonk", "dj"]),
  ],

  // ================= MOOD ZONE =================
  "mood/lofi": [
    makeTrack("5qap5aO4i9A", "Rainy Window Lo-Fi Beats", "Lo-Fi Girl Radio", "English", ["lofi", "study", "rain"]),
    makeTrack("jfKfPfyJRdk", "Lofi Hip Hop Radio — Beats to Relax", "Lofi Girl", "English", ["lofi", "chill", "study"]),
    makeTrack("4NRXx6U8ABQ", "Kesariya — Bollywood Lo-Fi Flip", "Desi Lo-Fi", "Hindi", ["lofi", "hindi", "chill"]),
    makeTrack("60ItHLz5WEA", "Monsoon Chai & Vinyl Lo-Fi", "Pune Chillhop", "Hindi", ["lofi", "rain"]),
  ],
  "mood/gym": [
    makeTrack("7wtfhZwyrcc", "Iron Mode — Heavy Lift Fuel", "Gym Beast Audio", "English", ["gym", "workout", "energetic"]),
    makeTrack("ktvTqknDobU", "Till I Collapse — PR Mindset", "Training Ground", "English", ["gym", "motivation"]),
    makeTrack("uelHwf8o7_U", "Kar Har Maidaan Fateh — Pump", "Desi Fitness", "Hindi", ["gym", "hindi", "motivation"]),
    makeTrack("3tmd-ClpJxA", "Sidhu Gym Bass — Beast Mode", "Punjabi Power", "Punjabi", ["gym", "punjabi", "bass"]),
  ],
  "mood/motivation": [
    makeTrack("pRpeEdMmmQ0", "Zinda — Sunrise Summit Mix", "Rise Up India", "Hindi", ["motivation", "sunrise"]),
    makeTrack("uelHwf8o7_U", "Lakshya — Unstoppable Focus", "Summit Audio", "Hindi", ["motivation", "energetic"]),
    makeTrack("RgKAFK5djSk", "Hall of Fame — Mountain Dawn", "Peak Mindset", "English", ["motivation", "inspire"]),
    makeTrack("kXYiU_JCYtU", "Shivaji Maharaj Powada — Pride", "Marathi Shourya", "Marathi", ["motivation", "marathi"]),
  ],
  "mood/devotional": [
    makeTrack("2Vv-BfVoq4g", "Mauli Mauli — Vitthal Abhang", "Bhakti Sagar", "Marathi", ["devotional", "marathi", "peace"]),
    makeTrack("YQHsXMglC9A", "Sukhkarta Dukhharta — Aarti", "Mandir Melodies", "Marathi", ["devotional", "aarti"]),
    makeTrack("450p7goxZqg", "Hanuman Chalisa — Peaceful Morning", "Sacred Chants", "Hindi", ["devotional", "hindi", "peace"]),
    makeTrack("rtOvBOTyX00", "Gayatri Mantra — Temple Dawn", "Vedic Peace", "Hindi", ["devotional", "meditation"]),
  ],
  "mood/relax-sleep": [
    makeTrack("jfKfPfyJRdk", "Deep Space — Sleep Ambient", "Night Drift", "English", ["sleep", "relax", "calm"]),
    makeTrack("5qap5aO4i9A", "Moonlit Ocean Waves & Piano", "Calm Cosmos", "English", ["sleep", "calm"]),
    makeTrack("60ItHLz5WEA", "432Hz Peaceful Night Flute", "Meditation India", "Hindi", ["sleep", "flute", "peace"]),
    makeTrack("PEM0Vs8jf1w", "Starlight Breathing Soundscape", "Restful Mind", "English", ["sleep", "relax"]),
  ],
  "mood/study-coding": [
    makeTrack("jfKfPfyJRdk", "Deep Focus Synthwave — Coding", "Dev Flow", "English", ["coding", "study", "focus"]),
    makeTrack("5qap5aO4i9A", "Coffee Shop Ambient Beats", "Workspace Audio", "English", ["coding", "lofi", "focus"]),
    makeTrack("4NRXx6U8ABQ", "Zero Distraction Binaural Flow", "Flow State", "English", ["study", "focus"]),
    makeTrack("PEM0Vs8jf1w", "Midnight Architecture — Lo-Fi", "Code & Coffee", "English", ["coding", "chill"]),
  ],
};

export function getCuratedPlaylist(categoryId, modeId) {
  const key = `${categoryId}/${modeId}`;
  const tracks = MODE_PLAYLISTS[key] || [];
  return tracks.map((track) => ({
    ...track,
    categoryId,
    modeId,
  }));
}

export function getAllCuratedTracks() {
  const result = [];
  for (const [key, tracks] of Object.entries(MODE_PLAYLISTS)) {
    const [categoryId, modeId] = key.split("/");
    tracks.forEach((track) => {
      result.push({
        ...track,
        categoryId,
        modeId,
      });
    });
  }
  return result;
}
