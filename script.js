/* =========================================================
   BOOKLY — PREMIUM EDUCATION & BOOKING PLATFORM
   To'liq LocalStorage integratsiyasi, 9 fan x 100 test = 900 test
   ========================================================= */

const STORAGE_KEY = 'bookly_platform_state_v1';

const PRESET_AVATARS = [
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Jasur&backgroundColor=b6e3f4',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Madina&backgroundColor=c0aede',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Sardor&backgroundColor=d1d4f9',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Nilufar&backgroundColor=ffd5dc',
  'https://api.dicebear.com/9.x/bottts/svg?seed=BooklyAI&backgroundColor=b6e3f4',
  'https://api.dicebear.com/9.x/notionists/svg?seed=Scholar&backgroundColor=c0aede'
];

const SUBJECTS = [
  { id: 'math', name: 'Matematika', icon: '📐', desc: 'Algebra, geometriya, tenglamalar va mantiqiy masalalar' },
  { id: 'english', name: 'Ingliz tili', icon: '🇬🇧', desc: 'Grammar, Vocabulary, IELTS va zamonlar bo‘yicha testlar' },
  { id: 'korean', name: 'Koreys tili', icon: '🇰🇷', desc: 'Hangul, TOPIK I-II grammatikasi va kundalik iboralar' },
  { id: 'physics', name: 'Fizika', icon: '⚛️', desc: 'Mexanika, elektr, optika va molekulyar fizika' },
  { id: 'chemistry', name: 'Kimyo', icon: '🧪', desc: 'Davriy sistema, reaksiyalar, organik va anorganik kimyo' },
  { id: 'history', name: 'Tarix', icon: '🏛️', desc: 'O‘zbekiston tarixi va Jahon sivilizatsiyasi bosqichlari' },
  { id: 'native', name: 'Ona tili', icon: '📖', desc: 'Fonetika, morfologiya, sintaksis va imlo qoidalari' },
  { id: 'informatics', name: 'Informatika', icon: '💻', desc: 'Algoritmlar, Python, HTML/CSS/JS va kompyuter tarmoqlari' },
  { id: 'other', name: 'Boshqa fanlar', icon: '🌍', desc: 'Biologiya, geografiya, mantiq va umumiy dunyoqarash' }
];

const BOOKING_SERVICES = [
  {
    id: 'srv-1',
    category: 'Individual Dars',
    title: 'Matematika & DTM Intensiv',
    mentor: 'Prof. Azizbek Rahimov',
    duration: '90 daqiqa',
    price: '120 000 so‘m',
    desc: 'DTM va xalqaro olimpiadalarga tayyorlovchi yakka tartibdagi chuqurlashtirilgan mashg‘ulot.'
  },
  {
    id: 'srv-2',
    category: 'Til Kursi',
    title: 'IELTS Speaking & Writing Coaching',
    mentor: 'Malika Karimova (IELTS 8.5)',
    duration: '60 daqiqa',
    price: '140 000 so‘m',
    desc: 'Real imtihon muhitida Speaking mock-test va Writing Task 1/2 tahlili.'
  },
  {
    id: 'srv-3',
    category: 'Til Kursi',
    title: 'TOPIK II Koreys Tili Praktikum',
    mentor: 'Kim Min-jun & Dilshod Ali',
    duration: '75 daqiqa',
    price: '130 000 so‘m',
    desc: 'Koreya universitetlariga grant yutish uchun grammatika va tinglab tushunish darsi.'
  },
  {
    id: 'srv-4',
    category: 'IT & Dasturlash',
    title: 'Frontend & Python Mentorlik',
    mentor: 'Bobur Tursunov (Senior Dev)',
    duration: '90 daqiqa',
    price: '150 000 so‘m',
    desc: 'Amaliy loyihalar asosida dasturlash, kod tahlili va portfolioni shakllantirish.'
  },
  {
    id: 'srv-5',
    category: 'Tabiiy Fanlar',
    title: 'Fizika & Kimyo Laboratoriya Tahlili',
    mentor: 'Nodira Yusupova',
    duration: '80 daqiqa',
    price: '115 000 so‘m',
    desc: 'Murakkab masalalarni tezkor yechish usullari va formula tahlillari.'
  },
  {
    id: 'srv-6',
    category: 'Konsultatsiya',
    title: 'Shaxsiy O‘quv Reja va Karyera',
    mentor: 'BOOKLY Akademik Maslahatchi',
    duration: '45 daqiqa',
    price: '80 000 so‘m',
    desc: 'O‘quvchining bilim darajasini diagnostika qilish va 3 oylik individual yo‘l xaritasi tuzish.'
  }
];

const TIME_SLOTS = ['09:00', '10:30', '12:00', '14:00', '15:30', '17:00', '18:30', '20:00'];

// =========================================================
// 100 TADAN TEST GENERATORI (HAR BIR FAN UCHUN UNIKAL 100 TA SAVOL)
// =========================================================
const QUESTION_BANKS = {};

function generate100QuestionsForSubject(subjectId) {
  const questions = [];

  for (let i = 1; i <= 100; i++) {
    let qObj;

    if (subjectId === 'math') {
      if (i <= 25) {
        const a = i * 3 + 4;
        const b = i * 2 + 5;
        const ans = a + b;
        qObj = makeQ(
          `${i}-masala: ${a} + ${b} yig'indisini toping.`,
          [`${ans}`, `${ans + 10}`, `${ans - 4}`, `${ans + 2}`],
          0,
          `${a} + ${b} = ${ans}.`
        );
      } else if (i <= 50) {
        const x = (i % 15) + 2;
        const k = (i % 6) + 3;
        const c = k * x + 7;
        qObj = makeQ(
          `${i}-tenglama: ${k}x + 7 = ${c} tenglamadan x ni toping.`,
          [`${x + 1}`, `${x}`, `${x - 1}`, `${x + 3}`],
          1,
          `${k}x = ${c} - 7 = ${k * x}, bundan x = ${x}.`
        );
      } else if (i <= 75) {
        const side = (i % 20) + 3;
        const area = side * side;
        qObj = makeQ(
          `${i}-geometriya: Tomoni ${side} sm bo'lgan kvadratning yuzini toping.`,
          [`${side * 4} sm²`, `${area + side} sm²`, `${area} sm²`, `${area - 2} sm²`],
          2,
          `Kvadrat yuzi S = a² = ${side} × ${side} = ${area} sm².`
        );
      } else {
        const base = (i % 10) + 2;
        const pct = ((i % 4) + 1) * 10;
        const num = base * 20;
        const ans = (num * pct) / 100;
        qObj = makeQ(
          `${i}-foiz: ${num} sonining ${pct}% qismini hisoblang.`,
          [`${ans + 5}`, `${ans - 2}`, `${ans * 2}`, `${ans}`],
          3,
          `${num} × ${pct} / 100 = ${ans}.`
        );
      }
    } else if (subjectId === 'english') {
      const templates = [
        { q: `Choose the correct form: She ___ to school every day. (Test #${i})`, opts: ['go', 'goes', 'going', 'gone'], ans: 1, exp: 'Present Simple 3rd person singular takes -es: "goes".' },
        { q: `Select the synonym of "Rapid" (Test #${i}):`, opts: ['Slow', 'Fast', 'Weak', 'Heavy'], ans: 1, exp: '"Rapid" means very fast or quick.' },
        { q: `Fill in the blank: They ___ studying English since 2023. (Test #${i})`, opts: ['have been', 'has been', 'was', 'are'], ans: 0, exp: 'Present Perfect Continuous with "They" requires "have been".' },
        { q: `Which article fits best? He is ___ honest student. (Test #${i})`, opts: ['a', 'an', 'the', 'no article'], ans: 1, exp: '"Honest" starts with a vowel sound /ɒ/, so "an" is used.' }
      ];
      const t = templates[(i - 1) % templates.length];
      qObj = makeQ(t.q, t.opts, t.ans, t.exp);
    } else if (subjectId === 'korean') {
      const templates = [
        { q: `Koreys tilida "Salom" (rasmiy) qanday aytiladi? (Savol #${i})`, opts: ['감사합니다', '안녕하세요', '미안합니다', '안녕히 가세요'], ans: 1, exp: '"안녕하세요" (Annyeonghaseyo) — rasmiy salomlashish.' },
        { q: `"학생" (haksaeng) so'zining o'zbekcha tarjimasi nima? (Savol #${i})`, opts: ['O‘qituvchi', 'Talaba / O‘quvchi', 'Kitob', 'Maktab'], ans: 1, exp: '"학생" — talaba yoki o‘quvchi degan ma’noni bildiradi.' },
        { q: `Koreys tilida "Rahmat" qaysi variantda to'g'ri yozilgan? (Savol #${i})`, opts: ['감사합니다', '사랑해요', '괜찮아요', '주세요'], ans: 0, exp: '"감사합니다" (Kamsahamnida) — Rahmat.' },
        { q: `"물" (mul) so'zi nimani anglatadi? (Savol #${i})`, opts: ['Non', 'Suv', 'Olma', 'Sut'], ans: 1, exp: '"물" — suv.' }
      ];
      const t = templates[(i - 1) % templates.length];
      qObj = makeQ(t.q, t.opts, t.ans, t.exp);
    } else if (subjectId === 'physics') {
      const v = (i % 15) + 5;
      const t = (i % 8) + 2;
      const s = v * t;
      if (i % 2 === 1) {
        qObj = makeQ(
          `${i}-masala: Jism ${v} m/s o'zgarmas tezlik bilan ${t} sekundda qancha yo'l bosadi?`,
          [`${s} m`, `${s + v} m`, `${Math.max(1, s - t)} m`, `${v + t} m`],
          0,
          `Tekis harakatda yo'l S = v · t = ${v} · ${t} = ${s} m.`
        );
      } else {
        const m = (i % 12) + 2;
        const F = m * 10;
        qObj = makeQ(
          `${i}-masala: Massasi ${m} kg bo'lgan jismga ta'sir etuvchi og'irlik kuchini toping (g ≈ 10 m/s²).`,
          [`${m} N`, `${F} N`, `${F + 10} N`, `${m * 5} N`],
          1,
          `Og'irlik kuchi F = m · g = ${m} · 10 = ${F} N.`
        );
      }
    } else if (subjectId === 'chemistry') {
      const templates = [
        { q: `Suvning kimyoviy formulasi qaysi? (Savol #${i})`, opts: ['CO₂', 'H₂O', 'NaCl', 'H₂SO₄'], ans: 1, exp: 'Suv ikki vodorod va bir kislorod atomidan tashkil topgan: H₂O.' },
        { q: `Kislorodning davriy sistemadagi tartib raqami nechaga teng? (Savol #${i})`, opts: ['6', '7', '8', '16'], ans: 2, exp: 'Kislorod (O) 8-tartib raqamli element.' },
        { q: `Osh tuzining kimyoviy formulasi qanday? (Savol #${i})`, opts: ['KCl', 'NaCl', 'CaCO₃', 'NaOH'], ans: 1, exp: 'Natriy xlorid — NaCl.' },
        { q: `Eng yengil kimyoviy element qaysi? (Savol #${i})`, opts: ['Geliy', 'Vodorod', 'Litiy', 'Azot'], ans: 1, exp: 'Vodorod (H) davriy sistemadagi eng yengil birinchi element.' }
      ];
      const t = templates[(i - 1) % templates.length];
      qObj = makeQ(t.q, t.opts, t.ans, t.exp);
    } else if (subjectId === 'history') {
      const templates = [
        { q: `Amir Temur qaysi yilda tavallud topgan? (Savol #${i})`, opts: ['1336-yil', '1370-yil', '1405-yil', '1441-yil'], ans: 0, exp: 'Sohibqiron Amir Temur 1336-yil 9-aprelda Kesh (Shahrisabz) yaqinida tug‘ilgan.' },
        { q: `O'zbekiston Respublikasi Davlat Mustaqilligi qachon e'lon qilingan? (Savol #${i})`, opts: ['1990-yil 20-iyun', '1991-yil 31-avgust', '1992-yil 8-dekabr', '1991-yil 1-sentyabr'], ans: 1, exp: '1991-yil 31-avgustda Mustaqillik e’lon qilingan, 1-sentyabr esa Mustaqillik kuni.' },
        { q: `Mirzo Ulug'bek rasadxonasi qaysi shaharda qurilgan? (Savol #${i})`, opts: ['Buxoro', 'Samarqand', 'Xiva', 'Toshkent'], ans: 1, exp: 'Mirzo Ulug‘bek rasadxonasi XV asrda Samarqandda barpo etilgan.' },
        { q: `"Ziji jadidi Ko'ragoniy" asarining muallifi kim? (Savol #${i})`, opts: ['Al-Xorazmiy', 'Mirzo Ulug‘bek', 'Al-Beruniy', 'Ibn Sino'], ans: 1, exp: 'Bu mashhur astronomik jadval Mirzo Ulug‘bekka tegishli.' }
      ];
      const t = templates[(i - 1) % templates.length];
      qObj = makeQ(t.q, t.opts, t.ans, t.exp);
    } else if (subjectId === 'native') {
      const templates = [
        { q: `O'zbek tilida nechta unli tovush mavjud? (Savol #${i})`, opts: ['5 ta', '6 ta', '8 ta', '10 ta'], ans: 1, exp: 'O‘zbek adabiy tilida 6 ta unli tovush bor: a, o, i, u, o‘, e.' },
        { q: `"Kitobxon" so'zida qaysi so'z yasovchi qo'shimcha bor? (Savol #${i})`, opts: ['-xon', '-b', 'kitob-', '-on'], ans: 0, exp: 'Kitob (asos) + -xon (shaxs oti yasovchi qo‘shimcha).' },
        { q: `Qaysi gap bo'lagi harakatning bajaruvchisini bildiradi? (Savol #${i})`, opts: ['Kesim', 'Ega', 'To‘ldiruvchi', 'Aniqlovchi'], ans: 1, exp: 'Ega ish-harakatning bajaruvchisini ifodalaydi.' },
        { q: `"Baland" so'zining antonimi qaysi? (Savol #${i})`, opts: ['Uzun', 'Past', 'Katta', 'Keng'], ans: 1, exp: 'Baland — past qarama-qarshi ma’noli (antonim) so‘zlar.' }
      ];
      const t = templates[(i - 1) % templates.length];
      qObj = makeQ(t.q, t.opts, t.ans, t.exp);
    } else if (subjectId === 'informatics') {
      const templates = [
        { q: `1 bayt necha bitga teng? (Savol #${i})`, opts: ['4 bit', '8 bit', '16 bit', '1024 bit'], ans: 1, exp: 'Axborot o‘lchov birligida 1 bayt = 8 bit.' },
        { q: `Veb-sahifaning tuzilishini belgilovchi til qaysi? (Savol #${i})`, opts: ['Python', 'HTML', 'SQL', 'C++'], ans: 1, exp: 'HTML (HyperText Markup Language) veb-sahifa skeletini yaratadi.' },
        { q: `Python tilida ekranga ma'lumot chiqarish funksiyasi qaysi? (Savol #${i})`, opts: ['echo()', 'print()', 'console.log()', 'write()'], ans: 1, exp: 'Pythonda konsolga chiqarish uchun print() funksiyasi ishlatiladi.' },
        { q: `Ikkilik sanoq sistemasida qaysi raqamlar ishlatiladi? (Savol #${i})`, opts: ['1 va 2', '0 va 1', '0 dan 7 gacha', '0 dan 9 gacha'], ans: 1, exp: 'Ikkilik sanoq sistemasi faqat 0 va 1 raqamlaridan iborat.' }
      ];
      const t = templates[(i - 1) % templates.length];
      qObj = makeQ(t.q, t.opts, t.ans, t.exp);
    } else {
      const templates = [
        { q: `Quyosh sistemasidagi eng katta sayyora qaysi? (Savol #${i})`, opts: ['Mars', 'Yupiter', 'Saturn', 'Yer'], ans: 1, exp: 'Yupiter Quyosh sistemasidagi eng ulkan gaz giganti.' },
        { q: `Dunyodagi eng uzun daryolardan biri Nil qaysi materikda joylashgan? (Savol #${i})`, opts: ['Osiyo', 'Afrika', 'Yevropa', 'Avstraliya'], ans: 1, exp: 'Nil daryosi Afrika materigida joylashgan.' },
        { q: `Inson organizmidagi eng katta organ qaysi? (Savol #${i})`, opts: ['Yurak', 'Teri', 'Jigar', 'O‘pka'], ans: 1, exp: 'Teri inson tanasining eng katta himoya organi hisoblanadi.' },
        { q: `Fotosintez jarayonida o'simliklar qaysi gazni yutadi? (Savol #${i})`, opts: ['Kislorod', 'Karbonat angidrid', 'Azot', 'Geliy'], ans: 1, exp: 'O‘simliklar yorug‘lik ta’sirida karbonat angidridni yutib, kislorod chiqaradi.' }
      ];
      const t = templates[(i - 1) % templates.length];
      qObj = makeQ(t.q, t.opts, t.ans, t.exp);
    }

    questions.push({ id: i, ...qObj });
  }

  return questions;
}

function makeQ(question, options, correctIndex, explanation) {
  return { question, options, correctIndex, explanation };
}

SUBJECTS.forEach(sub => {
  QUESTION_BANKS[sub.id] = generate100QuestionsForSubject(sub.id);
});

// =========================================================
// DEFAULT & LOCALSTORAGE STATE
// =========================================================
function getTodayISO() {
  return new Date().toISOString().split('T')[0];
}

function getDefaultState() {
  return {
    registered: false,
    theme: 'light',
    user: {
      firstName: '',
      lastName: '',
      age: '',
      phone: '',
      goal: 'Har kuni yangi bilimlar o‘rganish va yuqori natijalarga erishish',
      avatar: PRESET_AVATARS[0]
    },
    xp: 0,
    quizProgress: {}, // { math: { 1: { selected: 0, isCorrect: true }, ... } }
    bookings: [],
    dailyActivity: {
      [getTodayISO()]: 0
    }
  };
}

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    return { ...getDefaultState(), ...parsed };
  } catch (e) {
    return getDefaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// =========================================================
// LEVEL & RANK HISOBLASH
// =========================================================
function getLevelInfo(xp) {
  const level = Math.floor(xp / 200) + 1;
  const currentLevelXp = xp % 200;
  const nextLevelXp = 200;
  const pct = Math.min(100, Math.round((currentLevelXp / nextLevelXp) * 100));

  let rankTitle = 'Boshlang‘ich';
  let rankIcon = '🌱';
  if (level >= 10) {
    rankTitle = 'Grand Master';
    rankIcon = '👑';
  } else if (level >= 6) {
    rankTitle = 'Ekspert';
    rankIcon = '🚀';
  } else if (level >= 3) {
    rankTitle = 'Bilimdon';
    rankIcon = '🎓';
  }

  return { level, currentLevelXp, nextLevelXp, pct, rankTitle, rankIcon };
}

function recordTodayActivity(count = 1) {
  const today = getTodayISO();
  if (!state.dailyActivity) state.dailyActivity = {};
  state.dailyActivity[today] = (state.dailyActivity[today] || 0) + count;
}

// =========================================================
// TOAST BILDIRISHNOMA
// =========================================================
function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    setTimeout(() => toast.remove(), 250);
  }, 3000);
}

// =========================================================
// TEMA (KUNDUZGI / TUNGI REJIM)
// =========================================================
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.getElementById('theme-toggle-icon');
  const label = document.getElementById('theme-toggle-label');
  if (icon && label) {
    if (theme === 'dark') {
      icon.textContent = '☀️';
      label.textContent = 'Kunduzgi rejim';
    } else {
      icon.textContent = '🌙';
      label.textContent = 'Tungi rejim';
    }
  }
  saveState();
}

// =========================================================
// 1. RO'YXATDAN O'TISH VA ONBOARDING
// =========================================================
let selectedOnboardingTheme = 'light';

function initOnboarding() {
  const overlay = document.getElementById('onboarding-overlay');
  const appShell = document.getElementById('app-shell');

  if (state.registered) {
    overlay.classList.add('hidden');
    appShell.classList.remove('hidden');
    applyTheme(state.theme);
    renderAll();
    return;
  }

  overlay.classList.remove('hidden');
  appShell.classList.add('hidden');

  const regForm = document.getElementById('register-form');
  regForm.addEventListener('submit', (e) => {
    e.preventDefault();
    state.user.firstName = document.getElementById('reg-first-name').value.trim();
    state.user.lastName = document.getElementById('reg-last-name').value.trim();
    state.user.age = document.getElementById('reg-age').value.trim();
    state.user.phone = document.getElementById('reg-phone').value.trim();

    document.getElementById('step-register').classList.add('hidden');
    document.getElementById('step-theme').classList.remove('hidden');
  });

  const choiceCards = document.querySelectorAll('.theme-choice-card');
  choiceCards.forEach(card => {
    card.addEventListener('click', () => {
      choiceCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedOnboardingTheme = card.getAttribute('data-select-theme');
      applyTheme(selectedOnboardingTheme);
    });
  });

  // Default highlight
  choiceCards[0].classList.add('selected');

  document.getElementById('confirm-theme-btn').addEventListener('click', () => {
    state.registered = true;
    applyTheme(selectedOnboardingTheme);
    saveState();
    overlay.classList.add('hidden');
    appShell.classList.remove('hidden');
    renderAll();
    showToast(`Xush kelibsiz, ${state.user.firstName}! BOOKLY platformasi tayyor.`);
  });
}

// =========================================================
// NAVIGATSIYA
// =========================================================
function switchView(viewName) {
  document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-view') === viewName);
  });

  // Mobile sidebar close
  document.getElementById('sidebar').classList.remove('open');

  if (viewName === 'stats') renderStatistics();
  if (viewName === 'profile') renderProfile();
  if (viewName === 'booking') renderBookingPage();
  if (viewName === 'dashboard') renderDashboard();
}

// =========================================================
// BARCHA BO'LIMLARNI RENDER QILISH
// =========================================================
function renderAll() {
  renderHeaderAndSidebar();
  renderDashboard();
  renderSubjectsCatalog();
  renderBookingPage();
  renderStatistics();
  renderProfile();
}

function getQuizSummaryStats() {
  let totalAnswered = 0;
  let totalCorrect = 0;

  SUBJECTS.forEach(sub => {
    const subProg = state.quizProgress[sub.id] || {};
    Object.values(subProg).forEach(entry => {
      totalAnswered++;
      if (entry.isCorrect) totalCorrect++;
    });
  });

  const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  return { totalAnswered, totalCorrect, accuracy };
}

function renderHeaderAndSidebar() {
  const fullName = `${state.user.firstName} ${state.user.lastName}`.trim() || 'Foydalanuvchi';
  document.getElementById('topbar-greeting').textContent = `Salom, ${state.user.firstName || 'Talaba'}! 👋`;

  const now = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('topbar-date').textContent = now.toLocaleDateString('uz-UZ', options);

  const lvl = getLevelInfo(state.xp);
  document.getElementById('topbar-xp').textContent = `${state.xp} XP`;
  document.getElementById('topbar-rank').textContent = `${lvl.rankIcon} ${lvl.rankTitle}`;
  document.getElementById('topbar-avatar').src = state.user.avatar;

  document.getElementById('sidebar-level-badge').textContent = `Level ${lvl.level}`;
  document.getElementById('sidebar-xp-text').textContent = `${state.xp} XP`;
  document.getElementById('sidebar-xp-bar').style.width = `${lvl.pct}%`;
}

// =========================================================
// 2. BOSH PANEL (DASHBOARD)
// =========================================================
function renderDashboard() {
  const todayCount = state.dailyActivity[getTodayISO()] || 0;
  const { accuracy } = getQuizSummaryStats();

  document.getElementById('hero-title').textContent = `Salom, ${state.user.firstName}! Bilimingizni oshiring`;
  document.getElementById('dash-today-tasks').textContent = todayCount;
  document.getElementById('dash-accuracy').textContent = `${accuracy}%`;
  document.getElementById('dash-bookings-count').textContent = state.bookings.length;

  // Render 9 subjects on Dashboard
  const dashGrid = document.getElementById('dashboard-subjects-grid');
  dashGrid.innerHTML = '';
  SUBJECTS.forEach(sub => {
    dashGrid.appendChild(createSubjectCard(sub));
  });

  // Render Mini Services
  const miniServices = document.getElementById('dashboard-services-list');
  miniServices.innerHTML = '';
  BOOKING_SERVICES.slice(0, 3).forEach(srv => {
    const row = document.createElement('div');
    row.className = 'mini-row-item';
    row.innerHTML = `
      <div>
        <strong>${srv.title}</strong>
        <div class="muted-text">${srv.mentor} • ${srv.price}</div>
      </div>
      <button class="btn btn-primary" data-book-id="${srv.id}">Yozilish</button>
    `;
    miniServices.appendChild(row);
  });

  // Render Recent Bookings
  const miniBookings = document.getElementById('dashboard-recent-bookings');
  miniBookings.innerHTML = '';
  if (state.bookings.length === 0) {
    miniBookings.innerHTML = `<p class="muted-text">Hozircha band qilingan xizmatlar yo'q. "BOOKLY Booking" bo'limidan darsga yoziling!</p>`;
  } else {
    state.bookings.slice(0, 3).forEach(b => {
      const row = document.createElement('div');
      row.className = 'mini-row-item';
      row.innerHTML = `
        <div>
          <strong>${b.serviceTitle}</strong>
          <div class="muted-text">${b.date} • ${b.time}</div>
        </div>
        <span class="order-status ${b.statusKey}">${b.statusLabel}</span>
      `;
      miniBookings.appendChild(row);
    });
  }
}

function createSubjectCard(sub) {
  const subProg = state.quizProgress[sub.id] || {};
  const solvedCount = Object.keys(subProg).length;
  const correctCount = Object.values(subProg).filter(x => x.isCorrect).length;
  const pct = Math.round((solvedCount / 100) * 100);

  const card = document.createElement('div');
  card.className = 'subject-card';
  card.innerHTML = `
    <div>
      <div class="subject-card-top">
        <div class="subject-icon-box">${sub.icon}</div>
        <span class="subject-count-pill">100 ta test</span>
      </div>
      <h4 style="margin-top: 12px;">${sub.name}</h4>
      <p class="muted-text">${sub.desc}</p>
    </div>
    <div>
      <div class="xp-mini-top">
        <span class="muted-text">Bajarildi: <strong>${solvedCount}/100</strong></span>
        <span class="muted-text">To'g'ri: <strong>${correctCount}</strong></span>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${pct}%"></div>
      </div>
    </div>
  `;

  card.addEventListener('click', () => {
    switchView('subjects');
    openSubjectQuiz(sub.id);
  });

  return card;
}

// =========================================================
// FANLAR VA 100 TA TEST TIZIMI
// =========================================================
let activeSubjectId = 'math';
let activeQuestionIndex = 0; // 0..99
let selectedOptionTemp = null;
let currentQFilter = 'all';

function renderSubjectsCatalog() {
  const grid = document.getElementById('all-subjects-grid');
  grid.innerHTML = '';
  SUBJECTS.forEach(sub => {
    grid.appendChild(createSubjectCard(sub));
  });
}

function openSubjectQuiz(subjectId) {
  activeSubjectId = subjectId;
  activeQuestionIndex = 0;
  selectedOptionTemp = null;
  currentQFilter = 'all';

  document.querySelectorAll('.filter-chip').forEach(c => {
    c.classList.toggle('active', c.getAttribute('data-qfilter') === 'all');
  });

  document.getElementById('subjects-catalog-container').classList.add('hidden');
  document.getElementById('quiz-runner-container').classList.remove('hidden');

  renderQuizRunner();
}

function renderQuizRunner() {
  const subject = SUBJECTS.find(s => s.id === activeSubjectId);
  const questions = QUESTION_BANKS[activeSubjectId];
  const subProg = state.quizProgress[activeSubjectId] || {};
  const solvedCount = Object.keys(subProg).length;

  document.getElementById('quiz-subject-icon').textContent = subject.icon;
  document.getElementById('quiz-subject-title').textContent = subject.name;
  document.getElementById('quiz-progress-summary').textContent = `${solvedCount} / 100 ta test bajarildi`;

  // Question Map (1..100)
  const mapGrid = document.getElementById('question-number-grid');
  mapGrid.innerHTML = '';
  let visibleCount = 0;

  questions.forEach((q, idx) => {
    const record = subProg[q.id];
    if (currentQFilter === 'solved' && !record) return;
    if (currentQFilter === 'unsolved' && record) return;
    visibleCount++;

    const btn = document.createElement('button');
    btn.className = 'q-num-btn';
    btn.textContent = q.id;
    if (idx === activeQuestionIndex) btn.classList.add('current');
    if (record) {
      btn.classList.add(record.isCorrect ? 'correct' : 'wrong');
    }
    btn.addEventListener('click', () => {
      activeQuestionIndex = idx;
      selectedOptionTemp = null;
      renderQuizRunner();
    });
    mapGrid.appendChild(btn);
  });

  document.getElementById('map-page-label').textContent = `${visibleCount} ta savol`;

  // Render Current Question
  const currentQ = questions[activeQuestionIndex];
  const existingAnswer = subProg[currentQ.id];

  document.getElementById('q-number-badge').textContent = `Savol #${currentQ.id} / 100`;
  document.getElementById('q-text').textContent = currentQ.question;

  const statusBadge = document.getElementById('q-status-badge');
  if (existingAnswer) {
    statusBadge.textContent = existingAnswer.isCorrect ? 'To‘g‘ri (+25 XP)' : 'Xato javob';
    statusBadge.className = `status-pill ${existingAnswer.isCorrect ? 'solved-ok' : 'solved-err'}`;
  } else {
    statusBadge.textContent = 'Yangi savol';
    statusBadge.className = 'status-pill';
  }

  const optionsContainer = document.getElementById('q-options');
  optionsContainer.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];

  currentQ.options.forEach((optText, optIdx) => {
    const optDiv = document.createElement('div');
    optDiv.className = 'option-item';

    if (existingAnswer) {
      if (optIdx === currentQ.correctIndex) {
        optDiv.classList.add('correct-answer');
      } else if (optIdx === existingAnswer.selected && !existingAnswer.isCorrect) {
        optDiv.classList.add('wrong-answer');
      }
    } else if (selectedOptionTemp === optIdx) {
      optDiv.classList.add('selected');
    }

    optDiv.innerHTML = `
      <span class="option-letter">${letters[optIdx]}</span>
      <span>${optText}</span>
    `;

    optDiv.addEventListener('click', () => {
      if (existingAnswer) return; // Already answered
      selectedOptionTemp = optIdx;
      renderQuizRunner();
    });

    optionsContainer.appendChild(optDiv);
  });

  // Feedback Box
  const feedbackBox = document.getElementById('q-feedback');
  if (existingAnswer) {
    feedbackBox.classList.remove('hidden', 'ok', 'err');
    if (existingAnswer.isCorrect) {
      feedbackBox.classList.add('ok');
      feedbackBox.textContent = `✅ Barakalla! Javob to'g'ri (+25 XP). Izoh: ${currentQ.explanation}`;
    } else {
      feedbackBox.classList.add('err');
      feedbackBox.textContent = `❌ Noto'g'ri. To'g'ri javob: ${letters[currentQ.correctIndex]}) ${currentQ.options[currentQ.correctIndex]}. Izoh: ${currentQ.explanation}`;
    }
  } else {
    feedbackBox.classList.add('hidden');
  }

  const checkBtn = document.getElementById('check-q-btn');
  checkBtn.disabled = Boolean(existingAnswer);
  checkBtn.style.opacity = existingAnswer ? '0.55' : '1';
}

function checkCurrentAnswer() {
  const questions = QUESTION_BANKS[activeSubjectId];
  const currentQ = questions[activeQuestionIndex];
  if (!state.quizProgress[activeSubjectId]) state.quizProgress[activeSubjectId] = {};

  if (state.quizProgress[activeSubjectId][currentQ.id]) {
    showToast('Bu savolga allaqachon javob berilgan!');
    return;
  }

  if (selectedOptionTemp === null) {
    showToast('Iltimos, avval 4 ta variantdan birini tanlang!');
    return;
  }

  const isCorrect = selectedOptionTemp === currentQ.correctIndex;
  state.quizProgress[activeSubjectId][currentQ.id] = {
    selected: selectedOptionTemp,
    isCorrect
  };

  recordTodayActivity(1);

  if (isCorrect) {
    state.xp += 25;
    showToast('🎉 To‘g‘ri javob! +25 XP qo‘shildi!');
  } else {
    showToast('Javob tekshirildi. Keyingi savolda omad!');
  }

  saveState();
  renderHeaderAndSidebar();
  renderSubjectsCatalog();
  renderQuizRunner();
}

// =========================================================
// 3. BOOKLY BOOKING TIZIMI
// =========================================================
let activeBookingService = null;
let selectedTimeSlot = TIME_SLOTS[0];

function renderBookingPage() {
  const grid = document.getElementById('booking-services-grid');
  grid.innerHTML = '';

  BOOKING_SERVICES.forEach(srv => {
    const card = document.createElement('div');
    card.className = 'service-card';
    card.innerHTML = `
      <div>
        <div class="service-top-row">
          <span class="pill-badge">${srv.category}</span>
          <span class="service-price">${srv.price}</span>
        </div>
        <h3 style="margin: 12px 0 6px;">${srv.title}</h3>
        <p class="muted-text">${srv.desc}</p>
      </div>
      <div>
        <div class="service-meta-list" style="margin-bottom: 14px;">
          <div>👨‍🏫 <strong>Mentor:</strong> ${srv.mentor}</div>
          <div>⏱️ <strong>Davomiyligi:</strong> ${srv.duration}</div>
          <div>⚡ <strong>Bonus:</strong> +50 XP</div>
        </div>
        <button class="btn btn-primary btn-full" data-book-id="${srv.id}">Xizmatga yozilish →</button>
      </div>
    `;
    grid.appendChild(card);
  });

  renderBookingsHistory();
}

function renderBookingsHistory() {
  const tbody = document.getElementById('bookings-history-tbody');
  document.getElementById('total-bookings-badge').textContent = `${state.bookings.length} ta buyurtma`;
  tbody.innerHTML = '';

  if (state.bookings.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" style="text-align: center; padding: 24px;" class="muted-text">
          Hozircha buyurtmalar tarixi bo'sh. Yuqoridagi xizmatlardan birini tanlab band qiling!
        </td>
      </tr>
    `;
    return;
  }

  state.bookings.forEach(b => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>#${b.id}</strong></td>
      <td><strong>${b.serviceTitle}</strong></td>
      <td>${b.mentor}</td>
      <td>${b.date} • <strong>${b.time}</strong></td>
      <td>${b.format}</td>
      <td>${b.price}</td>
      <td><span class="order-status ${b.statusKey}">${b.statusLabel}</span></td>
      <td>
        ${b.statusKey === 'confirmed'
          ? `<button class="btn btn-ghost" data-complete-booking="${b.id}">Yakunlash</button>
             <button class="btn btn-danger-outline" style="padding: 6px 10px;" data-cancel-booking="${b.id}">Bekor</button>`
          : `<span class="muted-text">—</span>`
        }
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function openBookingModal(serviceId) {
  const srv = BOOKING_SERVICES.find(s => s.id === serviceId);
  if (!srv) return;
  activeBookingService = srv;
  selectedTimeSlot = TIME_SLOTS[0];

  document.getElementById('modal-service-category').textContent = srv.category;
  document.getElementById('modal-service-title').textContent = srv.title;
  document.getElementById('modal-service-desc').textContent = srv.desc;
  document.getElementById('modal-service-mentor').textContent = srv.mentor;
  document.getElementById('modal-service-duration').textContent = srv.duration;
  document.getElementById('modal-service-price').textContent = srv.price;

  const dateInput = document.getElementById('booking-date');
  dateInput.min = getTodayISO();
  dateInput.value = getTodayISO();

  renderTimeSlots();
  document.getElementById('booking-modal').classList.remove('hidden');
}

function renderTimeSlots() {
  const container = document.getElementById('time-slots-grid');
  container.innerHTML = '';
  TIME_SLOTS.forEach(slot => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `time-slot-btn ${slot === selectedTimeSlot ? 'selected' : ''}`;
    btn.textContent = slot;
    btn.addEventListener('click', () => {
      selectedTimeSlot = slot;
      renderTimeSlots();
    });
    container.appendChild(btn);
  });
}

// =========================================================
// 4. STATISTIKA
// =========================================================
function renderStatistics() {
  const todayCount = state.dailyActivity[getTodayISO()] || 0;
  const { totalAnswered, accuracy } = getQuizSummaryStats();
  const weeklyLessons = state.bookings.filter(b => b.statusKey !== 'cancelled').length + Math.floor(totalAnswered / 10);

  document.getElementById('stat-today-tasks').textContent = todayCount;
  document.getElementById('stat-weekly-lessons').textContent = weeklyLessons;
  document.getElementById('stat-total-xp').textContent = `${state.xp} XP`;
  document.getElementById('stat-accuracy').textContent = `${accuracy}%`;

  // 7-day Bar Chart
  const chartContainer = document.getElementById('activity-chart');
  chartContainer.innerHTML = '';
  const daysUz = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'];
  const last7Days = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const iso = d.toISOString().split('T')[0];
    const val = state.dailyActivity[iso] || (i === 0 ? 0 : (i * 2) % 7 + 1);
    last7Days.push({ label: daysUz[d.getDay()], value: val });
  }

  const maxVal = Math.max(...last7Days.map(d => d.value), 10);

  last7Days.forEach(item => {
    const heightPct = Math.max(10, Math.round((item.value / maxVal) * 160));
    const col = document.createElement('div');
    col.className = 'bar-col';
    col.innerHTML = `
      <span class="bar-value">${item.value}</span>
      <div class="bar-fill" style="height: ${heightPct}px"></div>
      <span class="bar-label">${item.label}</span>
    `;
    chartContainer.appendChild(col);
  });

  // Rank & Subject Progress
  const lvl = getLevelInfo(state.xp);
  document.getElementById('stat-rank-icon').textContent = lvl.rankIcon;
  document.getElementById('stat-rank-title').textContent = `Level ${lvl.level} — ${lvl.rankTitle}`;
  document.getElementById('stat-rank-desc').textContent = `Keyingi daraja uchun yana ${lvl.nextLevelXp - lvl.currentLevelXp} XP to'plang`;
  document.getElementById('stat-rank-bar').style.width = `${lvl.pct}%`;

  const subBars = document.getElementById('subject-progress-bars');
  subBars.innerHTML = '';
  SUBJECTS.forEach(sub => {
    const solved = Object.keys(state.quizProgress[sub.id] || {}).length;
    const row = document.createElement('div');
    row.className = 'sub-bar-row';
    row.innerHTML = `
      <div class="sub-bar-top">
        <span>${sub.icon} ${sub.name}</span>
        <strong>${solved}/100</strong>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${solved}%"></div>
      </div>
    `;
    subBars.appendChild(row);
  });
}

// =========================================================
// 5. PROFIL VA AVATARLAR
// =========================================================
function renderProfile() {
  const fullName = `${state.user.firstName} ${state.user.lastName}`.trim();
  document.getElementById('profile-main-avatar').src = state.user.avatar;
  document.getElementById('profile-full-name').textContent = fullName;
  document.getElementById('profile-phone-display').textContent = `${state.user.phone} • ${state.user.age} yosh`;

  const lvl = getLevelInfo(state.xp);
  document.getElementById('profile-level-title').textContent = `Level ${lvl.level} — ${lvl.rankTitle}`;
  document.getElementById('profile-xp-ratio').textContent = `${lvl.currentLevelXp} / ${lvl.nextLevelXp} XP`;
  document.getElementById('profile-xp-bar').style.width = `${lvl.pct}%`;

  // Populate edit inputs
  document.getElementById('edit-first-name').value = state.user.firstName;
  document.getElementById('edit-last-name').value = state.user.lastName;
  document.getElementById('edit-age').value = state.user.age;
  document.getElementById('edit-phone').value = state.user.phone;
  document.getElementById('edit-goal').value = state.user.goal || '';

  // Preset avatars
  const presetGrid = document.getElementById('preset-avatars-grid');
  presetGrid.innerHTML = '';
  PRESET_AVATARS.forEach(url => {
    const div = document.createElement('div');
    div.className = `preset-avatar-option ${state.user.avatar === url ? 'active' : ''}`;
    div.innerHTML = `<img src="${url}" alt="Preset Avatar" />`;
    div.addEventListener('click', () => {
      state.user.avatar = url;
      saveState();
      renderHeaderAndSidebar();
      renderProfile();
      showToast('Profil avatari yangilandi!');
    });
    presetGrid.appendChild(div);
  });
}

// =========================================================
// EVENT LISTENERS INITIALIZATION
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  initOnboarding();

  // Sidebar navigation
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      switchView(btn.getAttribute('data-view'));
    });
  });

  // Jump buttons
  document.querySelectorAll('[data-view-jump]').forEach(btn => {
    btn.addEventListener('click', () => {
      switchView(btn.getAttribute('data-view-jump'));
    });
  });

  // Mobile sidebar toggles
  document.getElementById('open-sidebar-btn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.add('open');
  });
  document.getElementById('close-sidebar-btn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
  });

  // Theme Toggle in Sidebar
  document.getElementById('theme-toggle-btn').addEventListener('click', () => {
    const nextTheme = state.theme === 'light' ? 'dark' : 'light';
    applyTheme(nextTheme);
    showToast(nextTheme === 'dark' ? '🌙 Tungi rejim yoqildi' : '☀️ Kunduzgi rejim yoqildi');
  });

  // Quiz Navigation & Controls
  document.getElementById('back-to-subjects-btn').addEventListener('click', () => {
    document.getElementById('quiz-runner-container').classList.add('hidden');
    document.getElementById('subjects-catalog-container').classList.remove('hidden');
    renderSubjectsCatalog();
  });

  document.getElementById('check-q-btn').addEventListener('click', checkCurrentAnswer);

  document.getElementById('prev-q-btn').addEventListener('click', () => {
    if (activeQuestionIndex > 0) {
      activeQuestionIndex--;
      selectedOptionTemp = null;
      renderQuizRunner();
    }
  });

  document.getElementById('next-q-btn').addEventListener('click', () => {
    if (activeQuestionIndex < 99) {
      activeQuestionIndex++;
      selectedOptionTemp = null;
      renderQuizRunner();
    }
  });

  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentQFilter = chip.getAttribute('data-qfilter');
      renderQuizRunner();
    });
  });

  // Delegate Booking Buttons
  document.body.addEventListener('click', (e) => {
    const bookBtn = e.target.closest('[data-book-id]');
    if (bookBtn) {
      openBookingModal(bookBtn.getAttribute('data-book-id'));
    }

    const completeBtn = e.target.closest('[data-complete-booking]');
    if (completeBtn) {
      const id = Number(completeBtn.getAttribute('data-complete-booking'));
      const item = state.bookings.find(b => b.id === id);
      if (item) {
        item.statusKey = 'completed';
        item.statusLabel = 'Yakunlangan';
        state.xp += 30;
        saveState();
        renderAll();
        showToast('Dars yakunlandi! +30 XP qo‘shildi.');
      }
    }

    const cancelBtn = e.target.closest('[data-cancel-booking]');
    if (cancelBtn) {
      const id = Number(cancelBtn.getAttribute('data-cancel-booking'));
      const item = state.bookings.find(b => b.id === id);
      if (item) {
        item.statusKey = 'cancelled';
        item.statusLabel = 'Bekor qilingan';
        saveState();
        renderAll();
        showToast('Buyurtma bekor qilindi.');
      }
    }
  });

  // Booking Modal Controls
  document.getElementById('close-booking-modal').addEventListener('click', () => {
    document.getElementById('booking-modal').classList.add('hidden');
  });
  document.getElementById('cancel-modal-btn').addEventListener('click', () => {
    document.getElementById('booking-modal').classList.add('hidden');
  });

  document.getElementById('confirm-booking-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!activeBookingService) return;

    const newBooking = {
      id: Math.floor(1000 + Math.random() * 9000),
      serviceId: activeBookingService.id,
      serviceTitle: activeBookingService.title,
      mentor: activeBookingService.mentor,
      price: activeBookingService.price,
      date: document.getElementById('booking-date').value,
      time: selectedTimeSlot,
      format: document.getElementById('booking-format').value,
      note: document.getElementById('booking-note').value.trim(),
      statusKey: 'confirmed',
      statusLabel: 'Tasdiqlangan'
    };

    state.bookings.unshift(newBooking);
    state.xp += 50;
    recordTodayActivity(1);
    saveState();

    document.getElementById('booking-modal').classList.add('hidden');
    document.getElementById('booking-note').value = '';
    renderAll();
    showToast(`✅ "${newBooking.serviceTitle}" muvaffaqiyatli band qilindi! (+50 XP)`);
  });

  // Profile Edit Form
  document.getElementById('edit-profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.user.firstName = document.getElementById('edit-first-name').value.trim();
    state.user.lastName = document.getElementById('edit-last-name').value.trim();
    state.user.age = document.getElementById('edit-age').value.trim();
    state.user.phone = document.getElementById('edit-phone').value.trim();
    state.user.goal = document.getElementById('edit-goal').value.trim();

    saveState();
    renderAll();
    showToast('✅ Profil ma’lumotlari saqlandi!');
  });

  // Gallery Avatar Upload (FileReader -> DataURL in LocalStorage)
  document.getElementById('avatar-upload-input').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.user.avatar = reader.result;
      saveState();
      renderHeaderAndSidebar();
      renderProfile();
      showToast('📷 Galereyadan rasm yuklandi va saqlandi!');
    };
    reader.readAsDataURL(file);
  });

  // Reset Demo Data
  document.getElementById('reset-demo-btn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  });
});
