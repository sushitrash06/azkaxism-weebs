export interface GiftAccount {
  bank: string;
  accountNumber: string;
  accountName: string;
}

export const WEDDING_DATA = {
  volumeTitle: "VOL 1: WEDDING CEREMONY",
  tagline: "The Day Our Story Become Forever",
  jpTitle: "永遠の物語",
  coupleShort: "Azka & Yuditia",
  targetDateIso: "2026-12-27T08:00:00+07:00",
  dateDisplay: "Minggu, 27 Desember 2026",

  bismillahArabic: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ",
  bismillahMeaning:
    "Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang.",
  verseArabic:
    "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِقَوْمٍ يَتَفَكَّرُونَ",
  verseTranslation:
    "“Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.”",
  verseSource: "QS. Ar-Rum: 21",

  groom: {
    role: "THE GROOM",
    fullName: "Yuditia, S.Ars",
    shortName: "Yuditia",
    childOrder: "Putra kedua dari:",
    father: "Bapak H. Rustam Yusuf",
    mother: "Ibu Suryati",
  },
  bride: {
    role: "THE BRIDE",
    fullName: "Azka Andya Safira, S.Kom",
    shortName: "Azka",
    childOrder: "Putri pertama dari:",
    father: "Bapak Dedy Suherman, S.T.",
    mother: "Ibu Yati Mahyati",
  },

  events: [
    {
      title: "AKAD NIKAH",
      time: "08.00 – 09.00 WIB",
      note: "Prosesi Ijab Qabul",
    },
    {
      title: "RESEPSI",
      time: "11.00 – 13.00 WIB",
      note: "Ramah Tamah & Doa Restu",
    },
  ],
  sameDayNote: "Keduanya diselenggarakan pada hari dan tanggal yang sama.",

  venue: {
    name: "Gedung Ardya Loka",
    lat: -6.2651,
    lng: 106.8842,
    address:
      "Jl. Raya Protokol Halim Perdanakusuma No.4, RT.4/RW.10, Halim Perdanakusuma, Kec. Makasar, Kota Jakarta Timur, DKI Jakarta 13610",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Gedung+Ardya+Loka+Halim+Perdanakusuma+Jakarta+Timur",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Gedung%20Ardya%20Loka%20Halim%20Perdanakusuma%20Jakarta%20Timur&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },

  closingPrayers: [
    "“Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.”",
    "“Semoga Allah SWT senantiasa melimpahkan keberkahan, kasih sayang, dan kebahagiaan dalam kehidupan rumah tangga kami.”",
  ],
  salamClosing: "Wassalamu’alaikum Warahmatullahi Wabarakatuh.",
  families: [
    {
      label: "Keluarga Besar",
      names: "Dedy Suherman S.T & Yati Mahyati",
    },
    {
      label: "Keluarga Besar",
      names: "H. Rustam Yusuf & Suryati",
    },
  ],

  assets: {
    coverSakura: "/wedding/cover-sakura.jpg",
    chibiCouple: "/wedding/chibi-couple.jpg",
    chibiWalk: "/wedding/chibi-run.gif",
    heartFrame: "/wedding/heart-frame.jpg",
    standingCouple: "/wedding/standing-couple.jpg",
    hugHearts: "/wedding/hug-hearts.jpg",
    bgm: "/wedding/Official_Hige_Dandism_Official_dism_-_I_LOVE..._(mp3.pm).mp3",
    bgmTitle: "Official HIGE DANdism — I LOVE...",
  },

  bgmTracks: {
    azka: {
      src: "/wedding/Official_Hige_Dandism_Official_dism_-_I_LOVE..._(mp3.pm).mp3",
      title: "Official HIGE DANdism — I LOVE...",
      shortLabel: "I LOVE...",
    },
    yuditia: {
      // Ganti src, title, dan shortLabel dengan lagu pilihan Yuditia
      src: "/wedding/Official_Hige_Dandism_Official_dism_-_I_LOVE..._(mp3.pm).mp3",
      title: "Official HIGE DANdism — I LOVE...",
      shortLabel: "I LOVE...",
    },
  },

  // Amplop Digital
  giftAccounts: [
    {
      bank: "Bank BCA",
      accountNumber: "6871978261",
      accountName: "Azka Andya Safira",
    },
    {
      bank: "Bank Mandiri",
      accountNumber: "1660004868550",
      accountName: "Yuditia",
    },
  ] satisfies GiftAccount[],
};
