export interface WeddingGuest {
  /** Nilai setelah `to=` pada URL, contoh: "mohamad-denis-juliansyah" -> /wedding-azka-yuditia/to=mohamad-denis-juliansyah */
  slug: string;
  /** Alias slug opsional agar URL panjang/pendek sama-sama valid */
  aliases?: string[];
  /** Nama lengkap yang ditampilkan pada kartu "Kepada Yth." */
  displayName: string;
  /** Batas maksimal jumlah orang untuk RSVP (default: 2) */
  maxGuests?: number;
}

/**
 * Daftar tamu undangan yang diizinkan mengakses /wedding-azka-yuditia/to={slug}.
 * Nama yang tidak ada di daftar ini akan diarahkan ke halaman 404.
 */
export const GUEST_LIST: WeddingGuest[] = [
  { slug: "mohamad-denis-juliansyah", displayName: "Mohamad Denis Juliansyah" }, // JM
  { slug: "alben-ricardo-hutabarat", displayName: "Alben Ricardo Hutabarat" }, // JM
  { slug: "pandu-wicaksono", displayName: "Pandu Wicaksono" }, // JM
  { slug: "hendra-yuriswanto", displayName: "Hendra Yuriswanto" }, // MANAGER MII
  { slug: "yuli-nurhayati", displayName: "Yuli Nurhayati" }, // JM
  { slug: "dara-rahmadani", displayName: "Dara Rahmadani" }, // JM
  { slug: "tasya-khaerani", displayName: "Tasya Khaerani" },
  { slug: "novita-indah-pitaloka", displayName: "Novita Indah Pitaloka" },
  { slug: "novi-fitri", displayName: "Novi Fitri" },
  { slug: "nanang-aditya", displayName: "Nanang Aditya" },
  { slug: "dimas-ramadhan", displayName: "Dimas Ramadhan" },
  { slug: "rosalina", displayName: "Rosalina" },
  { slug: "romatua", displayName: "Romatua" },
  { slug: "sri-rezeki-anita", displayName: "Sri Rezeki Anita" },
  {
    slug: "m-farras-aditya-perdana-antoro",
    displayName: "M. Farras Aditya Perdana Antoro",
  },
  { slug: "afiatari-larasati", displayName: "Afiatari Larasati" },
  { slug: "ryan-hidayat", displayName: "Ryan Hidayat" },
  { slug: "umar-faiz-ubaidilah", displayName: "Umar Faiz Ubaidilah" },
  { slug: "irgi-abdul-muqsit", displayName: "Irgi Abdul Muqsit" },
  { slug: "rohmat", displayName: "Rohmat" },
  { slug: "triandini-nurislamiaty", displayName: "Triandini Nurislamiaty" },
  { slug: "radifan-nur-arfan", displayName: "Radifan Nur Arfan" },
  { slug: "m-rifki-ananda", displayName: "M. Rifki Ananda" },
  { slug: "jihan-nabilah", displayName: "Jihan Nabilah" },
  { slug: "fadira-akmal", displayName: "Fadira Akmal" },
  { slug: "riandy-candra-winahyu", displayName: "Riandy Candra Winahyu" },
  { slug: "rizky-fauzi-latif", displayName: "Rizky Fauzi Latif" },
  { slug: "gamal-abdul-aziz", displayName: "Gamal Abdul Aziz" },
  { slug: "wahyu-fajar-wicaksono", displayName: "Wahyu Fajar Wicaksono" },
  { slug: "dwi-ponco-utomo", displayName: "Dwi Ponco Utomo" },
  { slug: "muhammad-julian-saputra", displayName: "Muhammad Julian Saputra" },
  { slug: "salwa-ghaliyah", displayName: "Salwa Ghaliyah" },
  { slug: "febryan-hernanda", displayName: "Febryan Hernanda" },
  { slug: "ibnu-qaribtullah", displayName: "Ibnu Qaribtullah" },
  { slug: "hansa-gassani", displayName: "Hansa Gassani" },
  { slug: "davi-addin", displayName: "Davi Addin" },
  { slug: "kiki-adriani", displayName: "Kiki Adriani" },
  {
    slug: "meilian-dan-suami",
    aliases: ["meilani"],
    displayName: "Meilian dan Suami",
  },
  { slug: "shinjiriki", displayName: "Shinjiriki" },
  { slug: "hawa-amalia", displayName: "Hawa Amalia" },
  { slug: "anita-tri-cahyani", displayName: "Anita Tri Cahyani" },
  { slug: "recka-ananda", displayName: "Recka Ananda" },
  { slug: "muhammad-enzo", displayName: "dr. Muhammad Enzo" },
  { slug: "floretta-novianty", displayName: "Floretta Novianty" },
  { slug: "kurnia-hakiki", displayName: "Kurnia Hakiki" },
  { slug: "asih-rahma-dianti", displayName: "Asih Rahma Dianti" },
  { slug: "panji-haryadi", displayName: "Panji Haryadi" },
  { slug: "miya-yulia", displayName: "Miya Yulia" },
  { slug: "fajar-lubis", displayName: "Fajar Lubis" },
  { slug: "martandy-chen", displayName: "Martandy Chen" },
  { slug: "hendra-gunawan", displayName: "Hendra Gunawan" },
  { slug: "chintya-chandra", displayName: "Chintya Chandra" },
  { slug: "arfan-dwi-sukmajaya", displayName: "Arfan Dwi Sukmajaya" },
  { slug: "ahmad-shafwansyah", displayName: "Ahmad (Shafwan) Shafwansyah" },
  { slug: "hayati-qurotun-uyun", displayName: "Hayati Qurotun Uyun" },
  { slug: "finna-yenny-harfayola", displayName: "Finna Yenny Harfayola" },
  { slug: "fathimah-ummu-thoyyibah", displayName: "Fathimah Ummu Thoyyibah" },
  { slug: "dian-anugerah", displayName: "Dian Anugerah" },
  { slug: "aqsha-iqranadya", displayName: "Aqsha Iqranadya" },
  { slug: "uswah-fajriani", displayName: "Uswah Fajriani" },
  { slug: "mochammad-abdillah-zidan", displayName: "Mochammad Abdillah Zidan" },
  { slug: "danika-aprilia", displayName: "Danika Aprilia" },
  {
    slug: "team-design-planning-tjs",
    displayName: "Team Design & Planning TJS",
  },
  {
    slug: "rini-indrawati-sukasdewo",
    aliases: ["ar-ir-rini-indrawati-sukasdewo-iai-mba"],
    displayName: "AR.Ir Rini Indrawati Sukasdewo, IAI, MBA",
  },
  { slug: "vendor-jm", displayName: "Vendor JM" },
  { slug: "rizky-chandra-purnama", displayName: "Rizky Chandra Purnama" },
  {
    slug: "bayu-rismabuana",
    aliases: ["ar-bayu-rismabuana-st-iai"],
    displayName: "Ar. Bayu Rismabuana, ST IAI",
  },
  { slug: "rifan-athariq", displayName: "Rifan Athariq" },
  { slug: "achmad-riansyah", displayName: "achmad riansyah" },
  { slug: "fathimah-ummu-thoyyibah", displayName: "Fathimah Ummu Thoyyibah" },
  { slug: "aqsha-iqranadya", displayName: "Aqsha Iqranadya" },
  { slug: "uswah-fajriani", displayName: "Uswah Fajriani" },
  { slug: "mochammad-abdillah-zidan", displayName: "Mochammad Abdillah Zidan" },
  {
    slug: "keluarga-besar-alm-endang-mustopa",
    displayName: "Keluarga Besar Alm. Endang Mustopa",
  },
  {
    slug: "keluarga-besar-dede-syafrudin",
    displayName: "Keluarga Besar Dede Syafrudin",
  },
  {
    slug: "keluarga-besar-maman-supratman",
    displayName: "Keluarga Besar Maman Supratman",
  },
  {
    slug: "keluarga-besar-eddy-sigit",
    displayName: "Keluarga Besar Eddy Sigit",
  },
  {
    slug: "keluarga-besar-syarif-hidyat",
    aliases: ["keluarga-besar-syarif-hidayat"],
    displayName: "Keluarga Besar Syarif Hidyat",
  },
  {
    slug: "keluarga-besar-daddin-mahmudin",
    displayName: "Keluarga Besar Daddin Mahmudin",
  },
  { slug: "nelichan", displayName: "Nelichan" },
  { slug: "mt-nurul-jannah", displayName: "MT. Nurul Jannah" },
  {
    slug: "venny-elisawati",
    aliases: ["yenny-elisawati"],
    displayName: "Venny Elisawati",
  },
  {
    slug: "mamiz-santuyy",
    aliases: ["mami-z-santuyy", "mami-z-santuy"],
    displayName: "Mami'z Santuyy",
  },
  { slug: "mak-caemblaem", displayName: "Mak Caemblaem" },
  { slug: "kanjeng-purwati", displayName: "Kanjeng Purwati" },
  { slug: "chichi-riyanti", displayName: "Chichi Riyanti" },
  { slug: "ibu-chiny", displayName: "Ibu Chiny" },
  { slug: "ibu-muchny", displayName: "Ibu Muchny" },
  { slug: "ibu-agnes", displayName: "Ibu Agnes" },
  { slug: "ibu-tati", displayName: "Ibu Tati" },
  { slug: "ibu-susan", displayName: "Ibu Susan" },
  {
    slug: "ibu-inggrid",
    aliases: ["ibu-ingrid"],
    displayName: "Ibu Inggrid",
  },
  {
    slug: "ibu-syarifah-suami",
    aliases: ["ibu-syarifah"],
    displayName: "Ibu Syarifah & Suami",
  },
  {
    slug: "keluarga-besar-bi-hj-memey",
    displayName: "Keluarga Besar Bi Hj. Memey",
  },
  {
    slug: "keluarga-besar-uwa-okoy-cikalong",
    aliases: [
      "kel-besar-uwa-okoy-cikalong",
      "keluarga-besar-uwa-okoy-mg-aman-cikalong",
    ],
    displayName: "Keluarga Besar Uwa Okoy & Mg Aman (Alm) Cikalong",
  },
  {
    slug: "keluarga-besar-mimih-cibeureum",
    aliases: ["kel-besar-mimih-cibeureum"],
    displayName: "Keluarga Besar Mimih Cibeureum",
  },
  {
    slug: "keluarga-besar-mg-enung-murba-cianjur",
    aliases: ["kel-besar-mg-enung-murba-cianjur"],
    displayName: "Keluarga Besar Mg Enung Murba Cianjur",
  },
  {
    slug: "keluarga-besar-apih-dody",
    aliases: ["kel-besar-apih-dody"],
    displayName: "Keluarga Besar Apih Dody",
  },
  {
    slug: "keluarga-besar-teh-dedah-ciputat",
    aliases: ["kel-besar-teh-dedah-ciputat"],
    displayName: "Keluarga Besar Teh Dedah Ciputat",
  },
  {
    slug: "keluarga-besar-teh-ai-warung-kondang",
    aliases: ["kel-besar-teh-ai-warung-kondang"],
    displayName: "Keluarga Besar Teh Ai Warung Kondang",
  },
  { slug: "keluarga-sanusi", displayName: "Keluarga Sanusi" },
  { slug: "apih-tatan", displayName: "Apih Tatan" },
  { slug: "zulkariski-mauladi", displayName: "Zulkariski Mauladi" },
  { slug: "yassir-nurpatiaguna", displayName: "Yassir Nurpatiaguna" },
  { slug: "risma-faoziya", displayName: "Risma Faoziya" },
  { slug: "bapak-choirul", displayName: "Bapak Choirul" },
  { slug: "bi-hj-memey", displayName: "Bi Hj. Memey" },
  {
    slug: "tim-seat-management-laptop",
    displayName: "Tim Seat Management Laptop",
  },
  {
    slug: "tim-seat-management-printer",
    displayName: "Tim Seat Management Printer",
  },
  { slug: "tim-data", displayName: "Tim Data" },
  { slug: "tim-professional-service", displayName: "Tim Professional Service" },
  { slug: "nanang-saefulloh", displayName: "Nanang Saefulloh" },
  { slug: "ihsanudin-ramdhani", displayName: "Ihsanudin Ramdhani" },
  {
    slug: "firman-sudrajat",
    aliases: ["firman-sudrajat-st"],
    displayName: "Firman Sudrajat ST.",
  },
  { slug: "abu-bakar", displayName: "Abu Bakar" },
  {
    slug: "nana-subarna",
    aliases: ["nana-subarna-pakrw", "pak-rw-nana-subarna"],
    displayName: "Nana Subarna",
  }, // PakRW
  {
    slug: "choirul",
    aliases: ["choirul-tetangga"],
    displayName: "Choirul",
  }, // tetangga
  { slug: "yunia-aurora", displayName: "Yunia Aurora" },
  {
    slug: "sunoto",
    aliases: ["sunoto-st"],
    displayName: "Sunoto ST",
  },
  { slug: "ratno", displayName: "Ratno" },
  { slug: "ahmad-rohani", displayName: "Ahmad Rohani" },
  { slug: "amel", displayName: "Amel" },
  { slug: "yoanda", displayName: "Yoanda" },
  { slug: "esti", displayName: "Esti" },
  { slug: "muhammad-alfa", displayName: "Muhammad Alfa" },
  { slug: "keluarga-bu-nurul", displayName: "Keluarga Bu Nurul" },
  { slug: "listia-kusuma", displayName: "Listia Kusuma" },
  { slug: "hj-manta-tarya", displayName: "Hj. Manta Tarya" },
  {
    slug: "keluarga-besar-bapak-mahmud",
    displayName: "Keluarga Besar Bapak Mahmud",
  },
  {
    slug: "keluarga-besar-uwa-rukoyah-kang-mamat",
    displayName: "Keluarga Besar Uwa Rukoyah (Alm) Kang Mamat",
  },
  {
    slug: "keluarga-besar-mang-aman-mimih",
    displayName: "Keluarga Besar Mang Aman (Alm) Mimih",
  },
  {
    slug: "keluarga-besar-bi-jejeh-aldi",
    displayName: "Keluarga Besar Bi Jejeh (Alm) Aldi",
  },
  { slug: "makmun-ahmad", displayName: "Makmun Ahmad" },
  { slug: "ummy-elisawati", displayName: "Ummy Elisawati" },
  { slug: "ilham-muhammad", displayName: "Ilham Muhammad" },
  { slug: "ibu-ginny-roostiati", displayName: "Ibu Ginny Roostiati" },
  { slug: "ibu-mughni", displayName: "Ibu Mughni" },
  {
    slug: "ibu-ria-syarifah-suami",
    aliases: ["ibu-ria-syarifah"],
    displayName: "Ibu Ria Syarifah & Suami",
  },
  {
    slug: "floretta-novianty-partner",
    displayName: "Floretta Novianty & Partner",
  },
  {
    slug: "kurnia-hakiki-suami",
    displayName: "Kurnia Hakiki & Suami",
  },
  { slug: "alumni-smp-2-86", displayName: "Alumni SMP 2 86" },
  { slug: "ibu-nurul", displayName: "Ibu Nurul" },
  { slug: "john-ramadhan", displayName: "John Ramadhan" },
  {
    slug: "hardika-adhitama-firmansyah",
    displayName: "Hardika Adhitama Firmansyah",
  },
  { slug: "muhammad-mugni-hadi", displayName: "Muhammad Mugni Hadi" },
  { slug: "ali-miftah", displayName: "Ali Miftah" },
  { slug: "fifi", displayName: "Fifi" },
  { slug: "suciningsih", displayName: "Suciningsih" },
  { slug: "warto-pambudi", displayName: "Warto Pambudi" },
  { slug: "munjiah", displayName: "Munjiah" },
  { slug: "dewanto", displayName: "Dewanto" },
  { slug: "marhamah", displayName: "Marhamah" },
  { slug: "amin", displayName: "Amin" },
  {
    slug: "sudirah",
    aliases: ["bude-sudirah", "sudirah-bude"],
    displayName: "Bude Sudirah",
  },
  {
    slug: "anies-rasyid-baswedan",
    aliases: ["h-anies-rasyid-baswedan-se-mpp-phd"],
    displayName: "H. Anies Rasyid Baswedan, S.E., M.P.P., Ph.D.",
  },
  { slug: "yanggi-yulianto", displayName: "Yanggi Yulianto" },
  {
    slug: "hidayat-taufik-akbar",
    aliases: ["taufik-hidayat"],
    displayName: "Hidayat Taufik Akbar",
  },
  { slug: "agiel-gumilang", displayName: "Agiel Gumilang" },
  { slug: "muhammad-chaerul-hafiz", displayName: "Muhammad Chaerul Hafiz dan Istri" },
  { slug: "azman-agung-nugraha", displayName: "Azman Agung Nugraha dan Istri" },
  { slug: "dhimas-bagus-putranto", displayName: "Dhimas Bagus Putranto" },
  {
    slug: "ibnu-paqih",
    aliases: ["ibnu-paqih-sh-mh", "bapak-ibnu-paqih-sh-mh"],
    displayName: "Ibnu Pa'qih, S.H., M.H.",
  },
  { slug: "aviandra-nurdea-putri", displayName: "Aviandra Nurdea Putri" },
  {
    slug: "bapak-kusmery",
    aliases: ["kusmery"],
    displayName: "Bapak Kusmery",
  },
  {
    slug: "ka-aydrus-keluarga",
    aliases: ["ka-aydrus", "aydrus"],
    displayName: "Ka Aydrus & Keluarga",
  },
  {
    slug: "dezzine",
    displayName: "Dezzine dan para partnernya",
  },
  {
    slug: "grup-orang2-senang",
    displayName: "Orang2 senang dan para partnernya",
  },
  {
    slug: "lele-nabi-sudoku",
    displayName: "Lele nabi sudoku dan para partnernya",
  },
  { slug: "testing-user", displayName: "Testing User" },
];

function normalizeKey(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[.&,\s]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function findGuestByPathSegment(rawSegment: string): WeddingGuest | null {
  let decoded = rawSegment;
  try {
    decoded = decodeURIComponent(rawSegment);
  } catch {
    return null;
  }

  const match = /^to=(.+)$/i.exec(decoded.trim());
  if (!match) return null;

  const target = normalizeKey(match[1]);
  if (!target) return null;

  return (
    GUEST_LIST.find(
      (guest) =>
        normalizeKey(guest.slug) === target ||
        guest.aliases?.some((alias) => normalizeKey(alias) === target)
    ) ?? null
  );
}
