export const playlists = {
  vehicle: {
    tractor: "PLJYgDaDVEvWDIfLQZ-omdju5I9lGY1DVG",
    truck: "PLgObA3pAqvOh87Z03QG8Z4xE-uqlAWSBy",
    bus: "PL0umg_TNpoZTTdZVIi5tfX69pRmoMFGna",
    car: "PL2n9PsUx_VHcVgOATXGVFFP9IXjYO6wMY",
    bike: "PL5cJqRMj5Zx5G2RVtJ9g2L0G7gUuIVTAz",
    jcb: "PLq-bT4s33RYADNkcClDkLPovaKJx0HTDM",
  },

  romantic: {
    loveSongs: "PLEGmrLqbpWRuwnQ5Eqt2rrdBrGfI21tu1",
    heartbreak: "PL9bw4S5ePsEG1BSA7I5EtqskLWRaQojwR",
    lateNightRomance: "PLqscUjLduc3DTTmkJkzBTx8TAccz6Evkb",
    romance90s: "PLMRKdK25AuPVjHl9Kdb-gkBy0Cm7Zi2xo",
    marathiLoveSongs: "PLs9OWUC0914VHSiPET56FI67yRnqtLUJP",
    crushVibes: "PLRwnPnMS-xWsb4eZh-q7W9wuALJR-gdfp",
  },

  dj: {
    marathiDJ: "PLupLVM4UvuzJ2MvBQZSawFmgNnXcnTN2w",
    bollywoodDJ: "PL9bw4S5ePsEHj8Q5zGeAD2pKUj0d3nJYN",
    bassBoosted: "PLHjB2Eidq6EHgapteB72o1Q3VmTeQRhM0",
    edm: "PLVrjISGsj84NDByMHaXQ-d-qzzNNSN76h",
    punjabiDJ: "PLChOO_ZAB22VyXWOWYjvRALc-1bTvduCJ",
    phonk: "PLT7-N9uBlU2k2ewy7OFqFSWsStFJmVCgm",
  },

  mood: {
    lofi: "PLi-epCWqWTgKjhTGZVkmN3OLBRQG2mt2W",
    gym: "PLWd4gmX2j6dOUpWveHdipQ-vqlPX1A0f1",
    motivation: "PLmgutjZvzLyryoakC3VAlDptXy4ChQGC3",
    devotional: "PLpjbqr-x3QIoy0GZi6MKAU2T7pro5_zMm",
    relaxSleep: "PLgzTt0k8mXzH2uOsdGcdS6o_051t_e5B4",
    studyCoding: "PLBGdAjPuC6fTe8aR5jTHZ9ntRdVJXm-wn",
  },
};

const MODE_KEY_MAP = {
  "vehicle/tractor": playlists.vehicle.tractor,
  "vehicle/truck": playlists.vehicle.truck,
  "vehicle/bus": playlists.vehicle.bus,
  "vehicle/car": playlists.vehicle.car,
  "vehicle/bike": playlists.vehicle.bike,
  "vehicle/jcb": playlists.vehicle.jcb,

  "romantic/love-songs": playlists.romantic.loveSongs,
  "romantic/heartbreak": playlists.romantic.heartbreak,
  "romantic/late-night-romance": playlists.romantic.lateNightRomance,
  "romantic/90s-romance": playlists.romantic.romance90s,
  "romantic/marathi-love-songs": playlists.romantic.marathiLoveSongs,
  "romantic/crush-vibes": playlists.romantic.crushVibes,

  "dj/marathi-dj": playlists.dj.marathiDJ,
  "dj/bollywood-dj": playlists.dj.bollywoodDJ,
  "dj/bass-boosted": playlists.dj.bassBoosted,
  "dj/edm": playlists.dj.edm,
  "dj/punjabi-dj": playlists.dj.punjabiDJ,
  "dj/phonk": playlists.dj.phonk,

  "mood/lofi": playlists.mood.lofi,
  "mood/gym": playlists.mood.gym,
  "mood/motivation": playlists.mood.motivation,
  "mood/devotional": playlists.mood.devotional,
  "mood/relax-sleep": playlists.mood.relaxSleep,
  "mood/study-coding": playlists.mood.studyCoding,
};

export function getPlaylistIdForMode(categoryId, modeId) {
  return MODE_KEY_MAP[`${categoryId}/${modeId}`] || null;
}

export default playlists;
