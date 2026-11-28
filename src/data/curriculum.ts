import championMedalImg from '../assets/images/champion_medal_crest_1795809157081.jpg';
import gardenPetsImg from '../assets/images/chapter_garden_pets_1795809156558.jpg';
import villageSceneImg from '../assets/images/chapter_village_scene_1795809155455.jpg';
import mapBannerImg from '../assets/images/island_sunrise_map_1795809156275.jpg';
import mikoHeroImg from '../assets/images/miko_mascot_hero_1795809153106.jpg';

export type QuestionType = 'choice' | 'listen' | 'builder';

export interface ChoiceOption {
  label: string;
  icon: string;
  correct: boolean;
}

export interface CameraPair {
  correct: { label: string; icon: string };
  wrong: { label: string; icon: string };
}

export interface Question {
  id: string;
  type: QuestionType;
  visual: string;
  text: string;
  speak: string;
  options?: ChoiceOption[];
  words?: string[];
  answer?: string;
  camPair?: CameraPair;
  explain: string;
}

export interface VocabItem {
  en: string;
  id: string;
  icon: string;
}

export interface Chapter {
  id: number;
  title: string;
  enTitle: string;
  icon: string;
  bannerImage: string;
  accentHex: string;
  softBg: string;
  story: string;
  vocab: VocabItem[];
  questions: Question[];
}

export const ASSETS = {
  mikoHero: mikoHeroImg,
  mapBanner: mapBannerImg,
  villageScene: villageSceneImg,
  gardenPets: gardenPetsImg,
  championMedal: championMedalImg,
} as const;

export const CHAPTERS: Chapter[] = [
  {
    id: 0,
    title: 'Pulau Sapaan',
    enTitle: 'Greetings and Partings',
    icon: '🌅',
    bannerImage: ASSETS.mapBanner,
    accentHex: '#D97706',
    softBg: 'bg-amber-50',
    story:
      'Selamat datang di Pulau Sapaan! Miko bertemu teman-teman baru dari pagi sampai malam. Ayo bantu Miko menyapa dan berpamitan dengan sopan dalam Bahasa Inggris.',
    vocab: [
      { en: 'Good morning', id: 'Selamat pagi', icon: '🌅' },
      { en: 'Good afternoon', id: 'Selamat siang', icon: '☀️' },
      { en: 'Good evening', id: 'Selamat sore/malam', icon: '🌆' },
      { en: 'Good night', id: 'Selamat tidur', icon: '🌙' },
      { en: 'How are you?', id: 'Apa kabarmu?', icon: '😊' },
      { en: 'I am fine, thank you', id: 'Saya baik, terima kasih', icon: '👍' },
      { en: 'Goodbye', id: 'Selamat tinggal', icon: '👋' },
      { en: 'See you tomorrow', id: 'Sampai jumpa besok', icon: '🎒' },
    ],
    questions: [
      {
        id: 'c1-q1',
        type: 'choice',
        visual: '☀️🐓',
        text: 'Matahari baru terbit di pagi hari. Apa sapaan yang tepat?',
        speak: 'Good morning',
        options: [
          { label: 'Good morning', icon: '🌅', correct: true },
          { label: 'Good night', icon: '🌙', correct: false },
          { label: 'Goodbye', icon: '👋', correct: false },
          { label: 'Good afternoon', icon: '☀️', correct: false },
        ],
        explain: 'Good morning artinya Selamat Pagi!',
      },
      {
        id: 'c1-q2',
        type: 'choice',
        visual: '🛌💤',
        text: 'Sudah waktunya tidur malam. Sebelum tidur, Miko berkata kepada ibunya...',
        speak: 'Good night, Mom!',
        options: [
          { label: 'Good morning', icon: '🌅', correct: false },
          { label: 'Good night', icon: '🌙', correct: true },
          { label: 'How are you?', icon: '😊', correct: false },
          { label: 'Good afternoon', icon: '🕑', correct: false },
        ],
        explain: 'Good night diucapkan saat akan tidur atau berpisah di malam hari.',
      },
      {
        id: 'c1-q3',
        type: 'listen',
        visual: '🎧☀️',
        text: 'Dengarkan suaranya! Kalimat Bahasa Inggris apa yang baru diucapkan?',
        speak: 'Good afternoon',
        options: [
          { label: 'Good afternoon (Selamat siang)', icon: '☀️', correct: true },
          { label: 'Good morning (Selamat pagi)', icon: '🌅', correct: false },
          { label: 'Good night (Selamat tidur)', icon: '🌙', correct: false },
          { label: 'Goodbye (Selamat tinggal)', icon: '👋', correct: false },
        ],
        explain: 'Good afternoon diucapkan pada siang hingga sore hari (12.00 – 17.00).',
      },
      {
        id: 'c1-q4',
        type: 'choice',
        visual: '😊🤝',
        text: 'Temanmu bertanya: "How are you?" Bagaimana jawaban yang tepat?',
        speak: 'I am fine, thank you',
        options: [
          { label: 'I am fine, thank you', icon: '😄', correct: true },
          { label: 'See you tomorrow', icon: '👋', correct: false },
          { label: 'Good evening', icon: '🌆', correct: false },
          { label: 'My name is Miko', icon: '🐱', correct: false },
        ],
        explain: '"I am fine, thank you" artinya "Saya baik-baik saja, terima kasih".',
      },
      {
        id: 'c1-q5',
        type: 'choice',
        visual: '🌆🦉',
        text: 'Pukul 6 sore saat bertemu tetangga di depan rumah, kita menyapa...',
        speak: 'Good evening',
        options: [
          { label: 'Good evening', icon: '🌆', correct: true },
          { label: 'Good morning', icon: '🐓', correct: false },
          { label: 'Goodbye', icon: '👋', correct: false },
          { label: 'Good afternoon', icon: '🕛', correct: false },
        ],
        explain: 'Good evening digunakan untuk menyapa saat petang atau malam hari.',
      },
      {
        id: 'c1-q6',
        type: 'choice',
        visual: '👋🏫',
        text: 'Bel pulang sekolah berbunyi. Saat berpisah dengan teman, kita ucapkan...',
        speak: 'Goodbye, see you tomorrow!',
        options: [
          { label: 'Good morning', icon: '🌅', correct: false },
          { label: 'How are you?', icon: '🙋', correct: false },
          { label: 'Goodbye, see you!', icon: '👋', correct: true },
          { label: 'Good evening', icon: '🌆', correct: false },
        ],
        explain: 'Goodbye / See you artinya Selamat tinggal / Sampai jumpa!',
      },
      {
        id: 'c1-q7',
        type: 'choice',
        visual: '📅👋',
        text: 'Apa arti dari kalimat perpisahan "See you tomorrow"?',
        speak: 'See you tomorrow',
        options: [
          { label: 'Sampai jumpa besok', icon: '📅', correct: true },
          { label: 'Selamat pagi teman', icon: '🌅', correct: false },
          { label: 'Apa kabarmu hari ini?', icon: '❓', correct: false },
          { label: 'Selamat tidur nyenyak', icon: '🌙', correct: false },
        ],
        explain: '"See you tomorrow" artinya "Sampai jumpa besok"!',
      },
      {
        id: 'c1-q8',
        type: 'builder',
        visual: '👩‍🏫🌅',
        text: 'Susun kata ini menjadi sapaan pagi: "Selamat pagi, Bu Guru"',
        speak: 'Good morning, Teacher',
        words: ['Teacher', 'morning,', 'Good'],
        answer: 'Good morning, Teacher',
        camPair: {
          correct: { label: 'Good morning, Teacher', icon: '🌅' },
          wrong: { label: 'Good night, Teacher', icon: '🌙' },
        },
        explain: 'Good morning, Teacher artinya Selamat pagi, Guru!',
      },
    ],
  },
  {
    id: 1,
    title: 'Lembah Perkenalan',
    enTitle: 'Introduce Myself',
    icon: '🙋',
    bannerImage: ASSETS.villageScene,
    accentHex: '#0284C7',
    softBg: 'bg-sky-50',
    story:
      'Miko tiba di Lembah Perkenalan! Semua anak di sini belajar menyebutkan nama, umur, kelas, dan tempat tinggal mereka dalam Bahasa Inggris.',
    vocab: [
      { en: 'My name is Miko', id: 'Namaku Miko', icon: '🏷️' },
      { en: 'What is your name?', id: 'Siapa namamu?', icon: '❓' },
      { en: 'I am nine years old', id: 'Umurku 9 tahun', icon: '🎂' },
      { en: 'I live in Jakarta', id: 'Saya tinggal di Jakarta', icon: '🏠' },
      { en: 'I am a student', id: 'Saya seorang siswa', icon: '🎒' },
      { en: 'Third grade', id: 'Kelas tiga', icon: '3️⃣' },
      { en: 'Nice to meet you', id: 'Senang bertemu denganmu', icon: '🤝' },
    ],
    questions: [
      {
        id: 'c2-q1',
        type: 'choice',
        visual: '🏷️👧',
        text: 'Untuk mengatakan "Nama saya Rina" dalam Bahasa Inggris adalah...',
        speak: 'My name is Rina',
        options: [
          { label: 'My name is Rina', icon: '👧', correct: true },
          { label: 'I am fine', icon: '👍', correct: false },
          { label: 'I live in Rina', icon: '🏠', correct: false },
          { label: 'Good morning Rina', icon: '☀️', correct: false },
        ],
        explain: '"My name is..." digunakan untuk memperkenalkan nama kita.',
      },
      {
        id: 'c2-q2',
        type: 'choice',
        visual: '🎂9️⃣',
        text: 'Siti berumur 9 tahun. Bagaimana cara Siti mengatakannya?',
        speak: 'I am nine years old',
        options: [
          { label: 'I am nine years old', icon: '🎉', correct: true },
          { label: 'My name is nine', icon: '📛', correct: false },
          { label: 'I live in nine', icon: '🏡', correct: false },
          { label: 'See you later', icon: '👋', correct: false },
        ],
        explain: '"I am nine years old" artinya "Saya berumur 9 tahun".',
      },
      {
        id: 'c2-q3',
        type: 'listen',
        visual: '🎧🤝',
        text: 'Dengarkan suaranya! Apa arti kalimat Bahasa Inggris yang kamu dengar?',
        speak: 'Nice to meet you',
        options: [
          { label: 'Senang bertemu denganmu', icon: '😊', correct: true },
          { label: 'Siapa namamu?', icon: '❓', correct: false },
          { label: 'Saya tinggal di desa', icon: '🏠', correct: false },
          { label: 'Sampai jumpa lagi', icon: '👋', correct: false },
        ],
        explain: '"Nice to meet you" artinya "Senang bertemu denganmu".',
      },
      {
        id: 'c2-q4',
        type: 'choice',
        visual: '🏠📍',
        text: 'Andi tinggal di Bandung. Kalimat Bahasa Inggrisnya adalah...',
        speak: 'I live in Bandung',
        options: [
          { label: 'I live in Bandung', icon: '🏡', correct: true },
          { label: 'My name is Bandung', icon: '📛', correct: false },
          { label: 'I am Bandung years old', icon: '🎂', correct: false },
          { label: 'Goodbye Bandung', icon: '👋', correct: false },
        ],
        explain: '"I live in..." artinya "Saya tinggal di...".',
      },
      {
        id: 'c2-q5',
        type: 'choice',
        visual: '❓👦',
        text: 'Jika kamu ingin menanyakan nama teman baru, kamu bertanya...',
        speak: 'What is your name?',
        options: [
          { label: 'What is your name?', icon: '🗣️', correct: true },
          { label: 'How old are you?', icon: '🎂', correct: false },
          { label: 'Where do you live?', icon: '🏠', correct: false },
          { label: 'Good night!', icon: '🌙', correct: false },
        ],
        explain: '"What is your name?" artinya "Siapa namamu?".',
      },
      {
        id: 'c2-q6',
        type: 'choice',
        visual: '🎒3️⃣',
        text: 'Saya siswa kelas 3 SD. Dalam Bahasa Inggris disebut...',
        speak: 'I am a third grade student',
        options: [
          { label: 'I am a third grade student', icon: '🏫', correct: true },
          { label: 'I am a teacher', icon: '👩‍🏫', correct: false },
          { label: 'My hobby is student', icon: '📚', correct: false },
          { label: 'I live in third grade', icon: '🏠', correct: false },
        ],
        explain: 'Third grade student artinya siswa kelas tiga!',
      },
      {
        id: 'c2-q7',
        type: 'choice',
        visual: '🎂❓',
        text: 'Temanmu bertanya "How old are you?". Ia sedang menanyakan...',
        speak: 'How old are you?',
        options: [
          { label: 'Berapa umurmu?', icon: '🎂', correct: true },
          { label: 'Di mana rumahmu?', icon: '🏠', correct: false },
          { label: 'Siapa nama ayahmu?', icon: '👨', correct: false },
          { label: 'Apa hobimu?', icon: '🎨', correct: false },
        ],
        explain: '"How old are you?" artinya "Berapa umurmu?".',
      },
      {
        id: 'c2-q8',
        type: 'builder',
        visual: '🧩🗣️',
        text: 'Susun kata-kata ini menjadi kalimat: "Nama saya Budi"',
        speak: 'My name is Budi',
        words: ['is', 'My', 'Budi', 'name'],
        answer: 'My name is Budi',
        camPair: {
          correct: { label: 'My name is Budi', icon: '👦' },
          wrong: { label: 'My Budi is name', icon: '😵' },
        },
        explain: 'Urutan yang benar: My name is Budi.',
      },
    ],
  },
  {
    id: 2,
    title: 'Desa Keluarga',
    enTitle: 'My Family',
    icon: '👨‍👩‍👧‍👦',
    bannerImage: ASSETS.villageScene,
    accentHex: '#059669',
    softBg: 'bg-emerald-50',
    story:
      'Di Desa Keluarga, Miko melihat album foto keluarga besar yang hangat! Ayo kenali sebutan setiap anggota keluarga dalam Bahasa Inggris.',
    vocab: [
      { en: 'Father', id: 'Ayah', icon: '👨' },
      { en: 'Mother', id: 'Ibu', icon: '👩' },
      { en: 'Brother', id: 'Saudara laki-laki', icon: '👦' },
      { en: 'Sister', id: 'Saudara perempuan', icon: '👧' },
      { en: 'Grandfather', id: 'Kakek', icon: '👴' },
      { en: 'Grandmother', id: 'Nenek', icon: '👵' },
      { en: 'Uncle', id: 'Paman', icon: '🧔' },
      { en: 'Aunt', id: 'Bibi / Tante', icon: '👩‍🦱' },
    ],
    questions: [
      {
        id: 'c3-q1',
        type: 'choice',
        visual: '👩💐',
        text: 'Siapakah anggota keluarga yang disebut "Mother"?',
        speak: 'Mother',
        options: [
          { label: 'Ibu', icon: '👩', correct: true },
          { label: 'Ayah', icon: '👨', correct: false },
          { label: 'Nenek', icon: '👵', correct: false },
          { label: 'Kakak laki-laki', icon: '👦', correct: false },
        ],
        explain: 'Mother = Ibu, sedangkan Father = Ayah.',
      },
      {
        id: 'c3-q2',
        type: 'choice',
        visual: '👴👓',
        text: 'Ayah dari ayah atau ibumu disebut...',
        speak: 'Grandfather',
        options: [
          { label: 'Grandfather', icon: '👴', correct: true },
          { label: 'Father', icon: '👨', correct: false },
          { label: 'Brother', icon: '👦', correct: false },
          { label: 'Grandmother', icon: '👵', correct: false },
        ],
        explain: 'Grandfather artinya Kakek!',
      },
      {
        id: 'c3-q3',
        type: 'listen',
        visual: '🎧👧',
        text: 'Dengarkan suaranya! Anggota keluarga mana yang disebut?',
        speak: 'Sister',
        options: [
          { label: 'Saudara perempuan (Sister)', icon: '👧', correct: true },
          { label: 'Saudara laki-laki (Brother)', icon: '👦', correct: false },
          { label: 'Paman (Uncle)', icon: '🧔', correct: false },
          { label: 'Nenek (Grandmother)', icon: '👵', correct: false },
        ],
        explain: 'Sister artinya saudara perempuan (kakak atau adik perempuan).',
      },
      {
        id: 'c3-q4',
        type: 'choice',
        visual: '👵🧶',
        text: 'Ibunya ayah atau ibunya ibu kita (Nenek) disebut...',
        speak: 'Grandmother',
        options: [
          { label: 'Grandmother', icon: '👵', correct: true },
          { label: 'Mother', icon: '👩', correct: false },
          { label: 'Aunt', icon: '👩‍🦱', correct: false },
          { label: 'Sister', icon: '👧', correct: false },
        ],
        explain: 'Grandmother artinya Nenek!',
      },
      {
        id: 'c3-q5',
        type: 'choice',
        visual: '👦⚽',
        text: 'Budi adalah kakak laki-laki saya. Bahasa Inggris saudara laki-laki adalah...',
        speak: 'Brother',
        options: [
          { label: 'Brother', icon: '👦', correct: true },
          { label: 'Sister', icon: '👧', correct: false },
          { label: 'Grandfather', icon: '👴', correct: false },
          { label: 'Mother', icon: '👩', correct: false },
        ],
        explain: 'Brother artinya saudara laki-laki (kakak/adik laki-laki).',
      },
      {
        id: 'c3-q6',
        type: 'choice',
        visual: '🧔🎁',
        text: 'Saudara laki-laki dari ayah atau ibu kita (Paman) disebut...',
        speak: 'Uncle',
        options: [
          { label: 'Uncle', icon: '🧔', correct: true },
          { label: 'Aunt', icon: '👩‍🦱', correct: false },
          { label: 'Father', icon: '👨', correct: false },
          { label: 'Brother', icon: '👦', correct: false },
        ],
        explain: 'Uncle = Paman, sedangkan Aunt = Bibi/Tante!',
      },
      {
        id: 'c3-q7',
        type: 'choice',
        visual: '👩‍🦱🍰',
        text: 'Saudara perempuan dari ayah atau ibu kita (Bibi/Tante) disebut...',
        speak: 'Aunt',
        options: [
          { label: 'Aunt', icon: '👩‍🦱', correct: true },
          { label: 'Uncle', icon: '🧔', correct: false },
          { label: 'Grandfather', icon: '👴', correct: false },
          { label: 'Brother', icon: '👦', correct: false },
        ],
        explain: 'Aunt artinya Bibi atau Tante!',
      },
      {
        id: 'c3-q8',
        type: 'builder',
        visual: '❤️👨',
        text: 'Susun menjadi kalimat: "Dia adalah ayahku"',
        speak: 'He is my father',
        words: ['father', 'is', 'my', 'He'],
        answer: 'He is my father',
        camPair: {
          correct: { label: 'He is my father', icon: '👨' },
          wrong: { label: 'She is my father', icon: '👩' },
        },
        explain: 'He is my father = Dia (laki-laki) adalah ayahku.',
      },
    ],
  },
  {
    id: 3,
    title: 'Hutan Tubuh Sehat',
    enTitle: 'My Body',
    icon: '👀',
    bannerImage: ASSETS.mapBanner,
    accentHex: '#7C3AED',
    softBg: 'bg-violet-50',
    story:
      'Penjaga Hutan Tubuh Sehat menantang Miko menyebutkan nama bagian-bagian tubuh dan kegunaannya! Ayo gerak bersama sambil belajar.',
    vocab: [
      { en: 'Head', id: 'Kepala', icon: '🗣️' },
      { en: 'Hair', id: 'Rambut', icon: '💇' },
      { en: 'Eyes', id: 'Mata', icon: '👀' },
      { en: 'Nose', id: 'Hidung', icon: '👃' },
      { en: 'Ears', id: 'Telinga', icon: '👂' },
      { en: 'Mouth', id: 'Mulut', icon: '👄' },
      { en: 'Hands', id: 'Tangan', icon: '✋' },
      { en: 'Foot / Feet', id: 'Kaki', icon: '🦶' },
    ],
    questions: [
      {
        id: 'c4-q1',
        type: 'choice',
        visual: '👀🌈',
        text: 'I use my ____ to see a rainbow. (Aku memakai ____ untuk melihat pelangi)',
        speak: 'I use my eyes to see',
        options: [
          { label: 'Eyes', icon: '👀', correct: true },
          { label: 'Ears', icon: '👂', correct: false },
          { label: 'Nose', icon: '👃', correct: false },
          { label: 'Mouth', icon: '👄', correct: false },
        ],
        explain: 'Eyes artinya Mata, digunakan untuk melihat (to see).',
      },
      {
        id: 'c4-q2',
        type: 'choice',
        visual: '👂🎵',
        text: 'Kita mendengarkan lagu yang merdu menggunakan dua ____',
        speak: 'Two ears',
        options: [
          { label: 'Ears', icon: '👂', correct: true },
          { label: 'Hands', icon: '✋', correct: false },
          { label: 'Feet', icon: '🦶', correct: false },
          { label: 'Head', icon: '🗣️', correct: false },
        ],
        explain: 'Ears artinya Telinga!',
      },
      {
        id: 'c4-q3',
        type: 'listen',
        visual: '🎧🌸',
        text: 'Dengarkan suaranya! Bagian tubuh apa yang diucapkan?',
        speak: 'Nose',
        options: [
          { label: 'Nose (Hidung)', icon: '👃', correct: true },
          { label: 'Mouth (Mulut)', icon: '👄', correct: false },
          { label: 'Eyes (Mata)', icon: '👀', correct: false },
          { label: 'Head (Kepala)', icon: '🗣️', correct: false },
        ],
        explain: 'Nose artinya Hidung, dipakai untuk mencium bau wangi!',
      },
      {
        id: 'c4-q4',
        type: 'choice',
        visual: '⚽🦶',
        text: 'We kick the ball with our ____. (Kita menendang bola dengan ____)',
        speak: 'We kick the ball with our foot',
        options: [
          { label: 'Foot', icon: '🦶', correct: true },
          { label: 'Hair', icon: '💇', correct: false },
          { label: 'Ears', icon: '👂', correct: false },
          { label: 'Nose', icon: '👃', correct: false },
        ],
        explain: 'Foot (satu kaki) / Feet (dua kaki) dipakai untuk berjalan dan menendang.',
      },
      {
        id: 'c4-q5',
        type: 'choice',
        visual: '✋✏️',
        text: 'Kita menulis di buku dan melambaikan tangan menggunakan...',
        speak: 'Hands',
        options: [
          { label: 'Hands', icon: '✋', correct: true },
          { label: 'Nose', icon: '👃', correct: false },
          { label: 'Hair', icon: '💇', correct: false },
          { label: 'Ears', icon: '👂', correct: false },
        ],
        explain: 'Hands artinya Tangan!',
      },
      {
        id: 'c4-q6',
        type: 'choice',
        visual: '👄🍎',
        text: 'Kita berbicara dan makan buah apel manis menggunakan...',
        speak: 'Mouth',
        options: [
          { label: 'Mouth', icon: '👄', correct: true },
          { label: 'Eyes', icon: '👀', correct: false },
          { label: 'Foot', icon: '🦶', correct: false },
          { label: 'Hair', icon: '💇', correct: false },
        ],
        explain: 'Mouth artinya Mulut!',
      },
      {
        id: 'c4-q7',
        type: 'choice',
        visual: '🧢🗣️',
        text: 'Topi dipakai di atas kepala. Bahasa Inggrisnya kepala adalah...',
        speak: 'Head',
        options: [
          { label: 'Head', icon: '🗣️', correct: true },
          { label: 'Hands', icon: '✋', correct: false },
          { label: 'Feet', icon: '🦶', correct: false },
          { label: 'Nose', icon: '👃', correct: false },
        ],
        explain: 'Head artinya Kepala!',
      },
      {
        id: 'c4-q8',
        type: 'builder',
        visual: '👀2️⃣',
        text: 'Susun kalimat: "Saya punya dua mata"',
        speak: 'I have two eyes',
        words: ['eyes', 'have', 'two', 'I'],
        answer: 'I have two eyes',
        camPair: {
          correct: { label: 'I have two eyes', icon: '👀' },
          wrong: { label: 'I have ten eyes', icon: '👽' },
        },
        explain: 'I have two eyes = Saya punya dua mata.',
      },
    ],
  },
  {
    id: 4,
    title: 'Taman Hobi',
    enTitle: 'My Hobby',
    icon: '🎨',
    bannerImage: ASSETS.gardenPets,
    accentHex: '#E11D48',
    softBg: 'bg-rose-50',
    story:
      'Asyik sekali di Taman Hobi! Teman-teman Miko sedang berenang, membaca, menggambar, dan bermain bola. Ayo tebak semua hobi seru ini!',
    vocab: [
      { en: 'Reading', id: 'Membaca', icon: '📖' },
      { en: 'Swimming', id: 'Berenang', icon: '🏊' },
      { en: 'Drawing', id: 'Menggambar', icon: '🎨' },
      { en: 'Singing', id: 'Bernyanyi', icon: '🎤' },
      { en: 'Dancing', id: 'Menari', icon: '💃' },
      { en: 'Cycling', id: 'Bersepeda', icon: '🚲' },
      { en: 'Playing football', id: 'Main sepak bola', icon: '⚽' },
      { en: 'Cooking', id: 'Memasak', icon: '🍳' },
    ],
    questions: [
      {
        id: 'c5-q1',
        type: 'choice',
        visual: '🏊‍♂️💦',
        text: 'Lihat gambarnya! Anak itu bermain di kolam renang. Hobinya adalah...',
        speak: 'Swimming',
        options: [
          { label: 'Swimming', icon: '🏊', correct: true },
          { label: 'Reading', icon: '📖', correct: false },
          { label: 'Cooking', icon: '🍳', correct: false },
          { label: 'Dancing', icon: '💃', correct: false },
        ],
        explain: 'Swimming artinya Berenang!',
      },
      {
        id: 'c5-q2',
        type: 'choice',
        visual: '📚🤓',
        text: 'Lani suka membaca buku cerita di perpustakaan. Hobinya adalah...',
        speak: 'Reading',
        options: [
          { label: 'Reading', icon: '📖', correct: true },
          { label: 'Singing', icon: '🎤', correct: false },
          { label: 'Cycling', icon: '🚲', correct: false },
          { label: 'Drawing', icon: '🎨', correct: false },
        ],
        explain: 'Reading artinya Membaca!',
      },
      {
        id: 'c5-q3',
        type: 'listen',
        visual: '🎧🚲',
        text: 'Dengarkan suaranya! Hobi apa yang disebut dalam Bahasa Inggris?',
        speak: 'Cycling',
        options: [
          { label: 'Cycling (Bersepeda)', icon: '🚲', correct: true },
          { label: 'Swimming (Berenang)', icon: '🏊', correct: false },
          { label: 'Singing (Bernyanyi)', icon: '🎤', correct: false },
          { label: 'Cooking (Memasak)', icon: '🍳', correct: false },
        ],
        explain: 'Cycling artinya Bersepeda!',
      },
      {
        id: 'c5-q4',
        type: 'choice',
        visual: '⚽🥅',
        text: 'Riko menendang bola di lapangan bersama teman-teman. Hobinya adalah...',
        speak: 'Playing football',
        options: [
          { label: 'Playing football', icon: '⚽', correct: true },
          { label: 'Cooking', icon: '🍳', correct: false },
          { label: 'Reading', icon: '📚', correct: false },
          { label: 'Cycling', icon: '🚲', correct: false },
        ],
        explain: 'Playing football artinya bermain sepak bola!',
      },
      {
        id: 'c5-q5',
        type: 'choice',
        visual: '🎤🎶',
        text: 'Tania suka memegang mikrofon dan menyanyikan lagu ceria. Hobinya adalah...',
        speak: 'Singing',
        options: [
          { label: 'Singing', icon: '🎤', correct: true },
          { label: 'Swimming', icon: '🏊', correct: false },
          { label: 'Drawing', icon: '🎨', correct: false },
          { label: 'Reading', icon: '📖', correct: false },
        ],
        explain: 'Singing artinya Bernyanyi!',
      },
      {
        id: 'c5-q6',
        type: 'choice',
        visual: '💃🎵',
        text: 'Apa bahasa Inggris dari hobi "Menari"?',
        speak: 'Dancing',
        options: [
          { label: 'Dancing', icon: '💃', correct: true },
          { label: 'Cooking', icon: '🍳', correct: false },
          { label: 'Reading', icon: '📖', correct: false },
          { label: 'Cycling', icon: '🚲', correct: false },
        ],
        explain: 'Dancing artinya Menari!',
      },
      {
        id: 'c5-q7',
        type: 'choice',
        visual: '🍳🥗',
        text: 'Ibu dan Sinta suka membuat kue di dapur. Hobi memasak disebut...',
        speak: 'Cooking',
        options: [
          { label: 'Cooking', icon: '🍳', correct: true },
          { label: 'Swimming', icon: '🏊', correct: false },
          { label: 'Playing football', icon: '⚽', correct: false },
          { label: 'Dancing', icon: '💃', correct: false },
        ],
        explain: 'Cooking artinya Memasak!',
      },
      {
        id: 'c5-q8',
        type: 'builder',
        visual: '🎨🖌️',
        text: 'Susun kalimat: "Hobiku adalah menggambar"',
        speak: 'My hobby is drawing',
        words: ['drawing', 'My', 'is', 'hobby'],
        answer: 'My hobby is drawing',
        camPair: {
          correct: { label: 'My hobby is drawing', icon: '🎨' },
          wrong: { label: 'My hobby is sleeping', icon: '😴' },
        },
        explain: 'My hobby is drawing = Hobiku adalah menggambar.',
      },
    ],
  },
  {
    id: 5,
    title: 'Kerajaan Hewan Peliharaan',
    enTitle: 'My Pets',
    icon: '🐾',
    bannerImage: ASSETS.gardenPets,
    accentHex: '#EA580C',
    softBg: 'bg-orange-50',
    story:
      'Ini pulau terakhir! Di Kerajaan Hewan Peliharaan, Miko bertemu hewan-hewan menggemaskan. Selesaikan semua misi untuk meraih Sertifikat Juara!',
    vocab: [
      { en: 'Cat', id: 'Kucing', icon: '🐱' },
      { en: 'Dog', id: 'Anjing', icon: '🐶' },
      { en: 'Rabbit', id: 'Kelinci', icon: '🐰' },
      { en: 'Bird', id: 'Burung', icon: '🐦' },
      { en: 'Fish', id: 'Ikan', icon: '🐠' },
      { en: 'Turtle', id: 'Kura-kura', icon: '🐢' },
      { en: 'Hamster', id: 'Hamster', icon: '🐹' },
      { en: 'Duck', id: 'Bebek', icon: '🦆' },
    ],
    questions: [
      {
        id: 'c6-q1',
        type: 'choice',
        visual: '🥕🐇',
        text: 'Hewan ini bertelinga panjang dan suka makan wortel. Siapakah dia?',
        speak: 'Rabbit',
        options: [
          { label: 'Rabbit', icon: '🐰', correct: true },
          { label: 'Cat', icon: '🐱', correct: false },
          { label: 'Fish', icon: '🐠', correct: false },
          { label: 'Bird', icon: '🐦', correct: false },
        ],
        explain: 'Rabbit artinya Kelinci!',
      },
      {
        id: 'c6-q2',
        type: 'choice',
        visual: '🐠🌊',
        text: 'Hewan peliharaan yang hidup dan berenang di dalam akuarium adalah...',
        speak: 'Fish',
        options: [
          { label: 'Fish', icon: '🐠', correct: true },
          { label: 'Dog', icon: '🐶', correct: false },
          { label: 'Bird', icon: '🐦', correct: false },
          { label: 'Hamster', icon: '🐹', correct: false },
        ],
        explain: 'Fish artinya Ikan.',
      },
      {
        id: 'c6-q3',
        type: 'listen',
        visual: '🎧🐶',
        text: 'Dengarkan suaranya! Hewan peliharaan apa yang disebut?',
        speak: 'Dog',
        options: [
          { label: 'Dog (Anjing)', icon: '🐶', correct: true },
          { label: 'Cat (Kucing)', icon: '🐱', correct: false },
          { label: 'Turtle (Kura-kura)', icon: '🐢', correct: false },
          { label: 'Rabbit (Kelinci)', icon: '🐰', correct: false },
        ],
        explain: 'Dog artinya Anjing, hewan peliharaan yang setia!',
      },
      {
        id: 'c6-q4',
        type: 'choice',
        visual: '🐦🎶',
        text: 'It has two wings and can fly in the sky. What pet is it?',
        speak: 'It is a bird',
        options: [
          { label: 'Bird', icon: '🐦', correct: true },
          { label: 'Turtle', icon: '🐢', correct: false },
          { label: 'Cat', icon: '🐱', correct: false },
          { label: 'Rabbit', icon: '🐰', correct: false },
        ],
        explain: 'Bird (Burung) punya dua sayap (wings) dan bisa terbang (fly)!',
      },
      {
        id: 'c6-q5',
        type: 'choice',
        visual: '🐢🌿',
        text: 'Hewan ini berjalan pelan dan memiliki tempurung keras di punggungnya:',
        speak: 'Turtle',
        options: [
          { label: 'Turtle', icon: '🐢', correct: true },
          { label: 'Rabbit', icon: '🐰', correct: false },
          { label: 'Bird', icon: '🐦', correct: false },
          { label: 'Dog', icon: '🐶', correct: false },
        ],
        explain: 'Turtle artinya Kura-kura!',
      },
      {
        id: 'c6-q6',
        type: 'choice',
        visual: '🐹🎡',
        text: 'Hewan kecil berbulu lembut yang suka berlari di roda putar adalah...',
        speak: 'Hamster',
        options: [
          { label: 'Hamster', icon: '🐹', correct: true },
          { label: 'Fish', icon: '🐠', correct: false },
          { label: 'Turtle', icon: '🐢', correct: false },
          { label: 'Bird', icon: '🐦', correct: false },
        ],
        explain: 'Hamster adalah hewan peliharaan mungil yang lucu!',
      },
      {
        id: 'c6-q7',
        type: 'choice',
        visual: '🐱🥛',
        text: 'Miko bersuara "Meow!" dan suka minum susu. Miko adalah seekor...',
        speak: 'Cat',
        options: [
          { label: 'Cat', icon: '🐱', correct: true },
          { label: 'Duck', icon: '🦆', correct: false },
          { label: 'Dog', icon: '🐶', correct: false },
          { label: 'Fish', icon: '🐠', correct: false },
        ],
        explain: 'Cat artinya Kucing!',
      },
      {
        id: 'c6-q8',
        type: 'builder',
        visual: '🐱❤️',
        text: 'Susun menjadi kalimat: "Saya punya seekor kucing lucu"',
        speak: 'I have a cute cat',
        words: ['cat', 'have', 'I', 'cute', 'a'],
        answer: 'I have a cute cat',
        camPair: {
          correct: { label: 'I have a cute cat', icon: '🐱' },
          wrong: { label: 'I have a blue fish', icon: '🐠' },
        },
        explain: 'I have a cute cat = Saya punya seekor kucing lucu!',
      },
    ],
  },
];
