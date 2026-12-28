
"use strict";

import './index.css';
import './App.css';
import './math-engine.js';
const lessons = [
  {
    id: 1, icon: "▦", title: "المصفوفات والمحددات",
    subtitle: "أساسيات المصفوفات وحساب المحددات",
    description: "التعرف على المصفوفات ورتبتها وعناصرها وطرق حساب المحددات.",
    sections: [
      { title: "مفهوم المصفوفة", text: "المصفوفة ترتيب مستطيل من الأعداد أو العناصر في صفوف وأعمدة. إذا كان عدد الصفوف m وعدد الأعمدة n فإن رتبتها m × n." },
      { title: "المحدد من الرتبة الثانية", text: "يُحسب محدد المصفوفة المربعة من الرتبة الثانية بطرح حاصل ضرب القطر الثانوي من حاصل ضرب القطر الرئيسي." , formula: "Δ = ad − bc" },
      { title: "المحدد من الرتبة الثالثة", text: "يمكن فك المحدد بالتوسع باستخدام عناصر الصف الأول مع مراعاة الإشارات المتبادلة موجب، سالب، موجب." , formula: "Δ = a(ei − fh) − b(di − fg) + c(dh − eg)" },
      { title: "قاعدة كرامر", text: "تُستخدم قاعدة كرامر لحل نظام من المعادلات الخطية عندما يكون محدد مصفوفة المعاملات غير مساوٍ للصفر." , formula: "x = Δx / Δ   ،   y = Δy / Δ" }
    ],
    examples: [
      { title: "مثال على محدد 2×2", question: "احسبي محدد المصفوفة [[2,3],[1,4]].", answer: "Δ = (2×4) − (3×1) = 8 − 3 = 5." }
    ],
    laws: ["Δ = ad − bc","Δ = a(ei − fh) − b(di − fg) + c(dh − eg)"]
  },
  {
    id: 2, icon: "▤", title: "جبر المصفوفات والمعكوس",
    subtitle: "الجمع والطرح والضرب والمدور والمعكوس",
    description: "دراسة العمليات الجبرية على المصفوفات وخواصها وحل الأنظمة الخطية.",
    sections: [
      { title: "جمع وطرح المصفوفات", text: "يشترط أن تكون المصفوفتان من الرتبة نفسها. نجمع أو نطرح كل عنصر مع العنصر المناظر له." },
      { title: "ضرب المصفوفات", text: "يمكن ضرب A من الرتبة m×n في B من الرتبة n×p إذا تساوى عدد أعمدة الأولى مع عدد صفوف الثانية. رتبة الناتج m×p." , formula: "A(m×n) × B(n×p) = C(m×p)" },
      { title: "مدور المصفوفة", text: "المدور ينتج من تحويل الصفوف إلى أعمدة والأعمدة إلى صفوف." , formula: "(Aᵀ)ᵀ = A" },
      { title: "المعكوس الضربي", text: "المصفوفة A لها معكوس ضربي إذا كانت مربعة ومحددها لا يساوي صفرًا. حاصل ضرب المصفوفة في معكوسها يساوي مصفوفة الوحدة." , formula: "A × A⁻¹ = I" },
      { title: "معكوس مصفوفة 2×2", text: "إذا كان المحدد غير صفري، يمكن حساب المعكوس بتبديل عنصري القطر الرئيسي وتغيير إشارتي العنصرين الآخرين ثم القسمة على المحدد." , formula: "A⁻¹ = 1/(ad−bc) × [[d,−b],[−c,a]]" }
    ],
    examples: [
      { title: "شرط الضرب", question: "هل يمكن ضرب مصفوفة 2×3 في مصفوفة 3×4؟", answer: "نعم؛ لأن عدد أعمدة الأولى 3 يساوي عدد صفوف الثانية 3، ورتبة الناتج 2×4." }
    ],
    laws: ["(Aᵀ)ᵀ = A","(AB)ᵀ = BᵀAᵀ","A × A⁻¹ = I","A(m×n) × B(n×p) = C(m×p)"]
  },
  {
    id: 3, icon: "ƒ", title: "العلاقات والدوال",
    subtitle: "المجال والمدى والتمثيل البياني",
    description: "فهم مفهوم الدالة والمتغير المستقل والتابع وطرق تمثيل الدوال.",
    sections: [
      { title: "مفهوم الدالة", text: "الدالة علاقة تربط كل عنصر من المجال بعنصر واحد فقط في المدى. غالبًا نكتب y = f(x)." },
      { title: "المجال والمدى", text: "المجال هو مجموعة قيم x المسموح بها، والمدى هو مجموعة قيم y الناتجة عن الدالة." },
      { title: "الدالة الخطية", text: "الدالة الخطية تمثل بخط مستقيم، وميل الخط يحدد اتجاهه ومقدار تغير y بالنسبة إلى x." , formula: "y = mx + c" },
      { title: "الدالة التربيعية", text: "تمثل بقطع مكافئ، ويعتمد اتجاه فتحته على إشارة معامل x²." , formula: "y = ax² + bx + c" }
    ],
    examples: [
      { title: "فصل المتغير التابع", question: "عبّري عن y بدلالة x في: 2xy + 3x + 2y + 6 = 0.", answer: "نجمع حدود y: y(2x+2) = −3x−6، ومنه y = −3(x+2) / 2(x+1)، بشرط x ≠ −1." }
    ],
    laws: ["y = mx + c","y = ax² + bx + c","f(x) = y"]
  },
  {
    id: 4, icon: "∞", title: "النهايات والكسور الجزئية",
    subtitle: "حساب النهايات وتحليل الكسور",
    description: "التعويض المباشر والتحليل والاختصار وتفكيك الكسور الجبرية.",
    sections: [
      { title: "مفهوم النهاية", text: "النهاية تصف القيمة التي تقترب منها الدالة عندما يقترب المتغير المستقل من قيمة محددة." },
      { title: "التعويض المباشر", text: "نبدأ غالبًا بالتعويض المباشر. إذا نتج عدد محدد فهذه هي النهاية. إذا ظهر شكل غير معين مثل 0/0 نبحث عن طريقة تبسيط مناسبة." },
      { title: "التحليل والاختصار", text: "يمكن تحليل البسط والمقام إلى عوامل ثم اختصار العامل المشترك، مع مراعاة أن الاختصار لا يغير مجال الدالة الأصلية." },
      { title: "الكسور الجزئية", text: "تُستخدم الكسور الجزئية لتفكيك كسر جبري إلى مجموع كسور أبسط، بعد التأكد من أن درجة البسط أقل من درجة المقام أو إجراء القسمة أولًا." }
    ],
    examples: [
      { title: "نهاية بالتعويض", question: "احسبي نهاية (3x + 1) عندما x تقترب من 2.", answer: "بالتعويض المباشر: 3(2)+1 = 7." },
      { title: "نهاية بالتحليل", question: "احسبي نهاية (x²−4)/(x−2) عندما x تقترب من 2.", answer: "نحلل البسط: (x−2)(x+2)، ثم نختصر العامل المشترك، فتصبح النهاية 2+2 = 4." }
    ],
    laws: ["lim f(x) = f(a) عند صلاحية التعويض المباشر","x² − a² = (x−a)(x+a)"]
  },
  {
    id: 5, icon: "d", title: "قواعد التفاضل",
    subtitle: "قواعد القوة والضرب والقسمة والسلسلة",
    description: "أساسيات الاشتقاق وتفاضل الدوال الجبرية والمثلثية والمركبة.",
    sections: [
      { title: "مفهوم المشتقة", text: "المشتقة تقيس معدل التغير اللحظي للدالة بالنسبة إلى المتغير المستقل، وتمثل ميل المماس للمنحنى." },
      { title: "قاعدة القوة", text: "إذا كانت الدالة قوة للمتغير، نضرب في الأس ثم ننقص الأس بمقدار واحد." , formula: "d/dx (xⁿ) = n xⁿ⁻¹" },
      { title: "قاعدة الجمع والطرح", text: "مشتقة مجموع دالتين تساوي مجموع مشتقتيهما، ومشتقة الفرق تساوي الفرق بين المشتقتين." , formula: "(u ± v)' = u' ± v'" },
      { title: "قاعدة حاصل الضرب", text: "مشتقة حاصل ضرب دالتين تساوي مشتقة الأولى في الثانية زائد الأولى في مشتقة الثانية." , formula: "(uv)' = u'v + uv'" },
      { title: "قاعدة القسمة", text: "مشتقة حاصل القسمة تساوي المقام في مشتقة البسط ناقص البسط في مشتقة المقام، على مربع المقام." , formula: "(u/v)' = (u'v − uv') / v²" },
      { title: "قاعدة السلسلة", text: "تُستخدم عند اشتقاق دالة مركبة: نشتق الدالة الخارجية مع إبقاء الداخلية ثم نضرب في مشتقة الداخلية." , formula: "dy/dx = dy/du × du/dx" }
    ],
    examples: [
      { title: "اشتقاق كثير حدود", question: "أوجدي مشتقة y = x³ + 5x² − 8.", answer: "y′ = 3x² + 10x." },
      { title: "قاعدة السلسلة", question: "أوجدي مشتقة y = (3x + 10)⁷.", answer: "y′ = 7(3x+10)⁶ × 3 = 21(3x+10)⁶." }
    ],
    laws: ["d/dx(xⁿ) = nxⁿ⁻¹","(uv)' = u'v + uv'","(u/v)' = (u'v−uv')/v²","dy/dx = dy/du × du/dx"]
  },
  {
    id: 6, icon: "∫", title: "التفاضل المتقدم والتكامل",
    subtitle: "الدوال الأسية واللوغاريتمية والمشتقات العليا",
    description: "التفاضل اللوغاريتمي والأسّي والاشتقاق الضمني والتكامل الأساسي.",
    sections: [
      { title: "الدوال الأسية", text: "عند اشتقاق الدالة الأسية ذات الأساس الطبيعي نضرب الدالة في مشتقة الأس." , formula: "d/dx(eᵘ) = eᵘ × u'" },
      { title: "الدوال اللوغاريتمية", text: "مشتقة اللوغاريتم الطبيعي لدالة داخلية تساوي مشتقة الدالة الداخلية على الدالة نفسها." , formula: "d/dx[ln(u)] = u'/u" },
      { title: "اللوغاريتم العام", text: "عند اشتقاق لوغاريتم u للأساس a، نقسم مشتقة u على u مضروبة في ln(a)." , formula: "d/dx[logₐ(u)] = u' / (u ln a)" },
      { title: "الاشتقاق الضمني", text: "يُستخدم عندما تكون x و y مرتبطتين في معادلة واحدة ولا تكون y معزولة. عند اشتقاق حد يحتوي على y نضرب في dy/dx." },
      { title: "المشتقات العليا", text: "المشتقة الثانية هي مشتقة المشتقة الأولى، والثالثة هي مشتقة الثانية، وهكذا." , formula: "y′ , y″ , y‴" },
      { title: "التكامل غير المحدد", text: "التكامل عملية عكسية للتفاضل، ونضيف ثابت التكامل C." , formula: "∫xⁿ dx = xⁿ⁺¹/(n+1) + C  (n ≠ −1)" }
    ],
    examples: [
      { title: "تفاضل اللوغاريتم الطبيعي", question: "أوجدي مشتقة y = ln(3x⁴ + 6x + 6).", answer: "نشتق ما داخل اللوغاريتم: 12x³+6، ثم نقسم على المقدار الأصلي: y′ = (12x³+6)/(3x⁴+6x+6)." }
    ],
    laws: ["d/dx(eᵘ) = eᵘu'","d/dx[ln(u)] = u'/u","d/dx[logₐ(u)] = u'/(u ln a)","∫xⁿ dx = xⁿ⁺¹/(n+1) + C"]
  }
];

const laws = [
  ["محدد الرتبة الثانية","Δ = ad − bc"],
  ["محدد الرتبة الثالثة","Δ = a(ei−fh) − b(di−fg) + c(dh−eg)"],
  ["مدور المدور","(Aᵀ)ᵀ = A"],
  ["مدور حاصل الضرب","(AB)ᵀ = BᵀAᵀ"],
  ["ضرب المصفوفات","A(m×n) × B(n×p) = C(m×p)"],
  ["المعكوس الضربي","A × A⁻¹ = I"],
  ["الدالة الخطية","y = mx + c"],
  ["الدالة التربيعية","y = ax² + bx + c"],
  ["فرق مربعين","a² − b² = (a−b)(a+b)"],
  ["قاعدة القوة","d/dx(xⁿ) = nxⁿ⁻¹"],
  ["قاعدة حاصل الضرب","(uv)' = u'v + uv'"],
  ["قاعدة حاصل القسمة","(u/v)' = (u'v−uv')/v²"],
  ["قاعدة السلسلة","dy/dx = dy/du × du/dx"],
  ["مشتقة اللوغاريتم الطبيعي","d/dx[ln(u)] = u'/u"],
  ["مشتقة الدالة الأسية","d/dx(eᵘ) = eᵘu'"],
  ["التكامل الأساسي","∫xⁿ dx = xⁿ⁺¹/(n+1) + C"]
];

const questions = [
  {q:"ما رتبة المصفوفة التي تحتوي على 3 صفوف وعمودين؟",a:["2×3","3×2","3×3","2×2"],correct:1,why:"الرتبة تكتب عدد الصفوف × عدد الأعمدة."},
  {q:"ما قيمة محدد [[2,3],[1,4]]؟",a:["5","8","11","−5"],correct:0,why:"Δ = 2×4 − 3×1 = 5."},
  {q:"متى يكون للمصفوفة المربعة معكوس ضربي؟",a:["عندما يكون محددها صفرًا","عندما يكون محددها غير صفر","عندما تكون مستطيلة","دائمًا"],correct:1,why:"يشترط أن يكون المحدد غير مساوٍ للصفر."},
  {q:"ما رتبة ناتج ضرب مصفوفة 2×3 في مصفوفة 3×4؟",a:["3×3","4×2","2×4","2×3"],correct:2,why:"الأبعاد الداخلية تتساوى، والناتج يأخذ البعدين الخارجيين."},
  {q:"أي مما يلي يمثل دالة خطية؟",a:["y=x²","y=3x+5","y=1/x","y=√x"],correct:1,why:"الدالة الخطية صورتها y=mx+c."},
  {q:"ما قيمة نهاية 3x+1 عندما x تقترب من 2؟",a:["5","6","7","8"],correct:2,why:"بالتعويض المباشر 3×2+1=7."},
  {q:"مشتقة x⁵ تساوي:",a:["x⁴","5x⁴","5x","x⁶"],correct:1,why:"نضرب في الأس ثم ننقصه واحدًا."},
  {q:"مشتقة x³+5x²−8 تساوي:",a:["3x²+10x","3x+10","x²+5x","3x²+5x"],correct:0,why:"مشتقة x³ هي 3x² ومشتقة 5x² هي 10x."},
  {q:"ما قاعدة مشتقة حاصل ضرب u وv؟",a:["u'v'","u'v−uv'","u'v+uv'","u/v"],correct:2,why:"قاعدة الضرب: مشتقة الأولى في الثانية + الأولى في مشتقة الثانية."},
  {q:"مشتقة ln(x) عندما x موجب تساوي:",a:["x","1/x","ln(x)","eˣ"],correct:1,why:"مشتقة ln(x) هي 1/x."},
  {q:"ما ثابت التكامل الذي نضيفه في التكامل غير المحدد؟",a:["π","e","C","0"],correct:2,why:"نضيف ثابت التكامل C."},
  {q:"مشتقة eˣ تساوي:",a:["xeˣ","eˣ","1/x","ln(x)"],correct:1,why:"الدالة الأسية eˣ مشتقتها eˣ."}
];

const STORAGE_KEY = "matheon-progress-v1";
let progress = loadProgress();
let selectedLesson = 1;
let quizSize = 5;
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let answered = false;
let calcExpression = "";
let toastTimer;

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return { completed: Array.isArray(saved.completed) ? saved.completed : [], best: Number(saved.best) || 0 };
  } catch {
    return { completed: [], best: 0 };
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  updateStats();
}

function updateStats() {
  const percent = Math.round(progress.completed.length / lessons.length * 100);
  document.getElementById("progressPercent").textContent = percent + "%";
  document.getElementById("lessonCount").textContent = lessons.length;
  document.getElementById("lawCount").textContent = laws.length + "+";
}

function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

function lessonCard(lesson) {
  const done = progress.completed.includes(lesson.id);
  return `
    <button class="lesson-card" data-lesson="${lesson.id}">
      <div class="lesson-top">
        <span class="lesson-icon">${lesson.icon}</span>
        <span class="lesson-number">UNIT 0${lesson.id}</span>
      </div>
      <h3>${lesson.title}</h3>
      <p>${lesson.description}</p>
      <div class="lesson-progress"><span style="width:${done ? 100 : 0}%"></span></div>
      <div class="lesson-meta"><span>${lesson.sections.length} موضوعات · ${lesson.examples.length} أمثلة</span><span class="${done ? "lesson-done" : ""}">${done ? "✓ مكتملة" : "ابدئي ←"}</span></div>
    </button>`;
}

function renderLessons() {
  document.getElementById("homeLessons").innerHTML = lessons.slice(0,3).map(lessonCard).join("");
  document.getElementById("allLessons").innerHTML = lessons.map(lessonCard).join("");
}

function showPage(page) {
  document.querySelectorAll(".page").forEach(el => el.classList.remove("active"));
  const target = document.getElementById("page-" + page);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-item").forEach(el => {
    el.classList.toggle("active", el.dataset.page === page);
  });

  window.scrollTo({top:0,behavior:"smooth"});
}

function openLesson(id) {
  const lesson = lessons.find(item => item.id === Number(id));
  if (!lesson) return;
  selectedLesson = lesson.id;
  const detail = document.getElementById("lessonDetail");
  const done = progress.completed.includes(lesson.id);

  detail.innerHTML = `
    <div class="detail-header">
      <span class="eyebrow">UNIT 0${lesson.id} · MATHEON COURSE</span>
      <h1>${lesson.icon} ${lesson.title}</h1>
      <p>${lesson.subtitle}</p>
    </div>
    ${lesson.sections.map((section,index) => `
      <article class="detail-section">
        <h3>${index+1}. ${section.title}</h3>
        <p>${section.text}</p>
        ${section.formula ? `<div class="formula-box">${section.formula}</div>` : ""}
      </article>
    `).join("")}
    <article class="detail-section">
      <h3>أمثلة تطبيقية</h3>
      ${lesson.examples.map((example,index) => `
        <div class="example-box">
          <strong>${index+1}. ${example.title}</strong>
          <p><b>المطلوب:</b> ${example.question}</p>
          <p><b>الحل:</b> ${example.answer}</p>
        </div>
      `).join("")}
    </article>
    <button class="gold-button complete-button" id="completeLesson">${done ? "✓ تم تسجيل إكمال الوحدة" : "تسجيل الوحدة كمكتملة ✓"}</button>
  `;
  showPage("detail");

  document.getElementById("completeLesson").addEventListener("click", () => {
    if (!progress.completed.includes(lesson.id)) {
      progress.completed.push(lesson.id);
      saveProgress();
      renderLessons();
      toast("أحسنتِ! تم حفظ تقدمك في MATHEON.");
      openLesson(lesson.id);
    } else {
      toast("هذه الوحدة مسجلة كمكتملة بالفعل.");
    }
  });
}

function renderLaws(filter = "") {
  const normalized = filter.trim().toLowerCase();
  const found = laws.filter(item => (item[0] + " " + item[1]).toLowerCase().includes(normalized));
  document.getElementById("lawsList").innerHTML = found.length
    ? found.map(item => `<article class="law-card"><h3>${item[0]}</h3><div class="formula-box">${item[1]}</div></article>`).join("")
    : `<p class="page-heading">لا توجد قوانين مطابقة لبحثك.</p>`;
}

function startQuiz() {
  quizQuestions = [...questions].sort(() => Math.random() - .5).slice(0, quizSize);
  quizIndex = 0;
  quizScore = 0;
  answered = false;
  document.getElementById("quizStart").classList.add("hidden");
  document.getElementById("quizResult").classList.add("hidden");
  document.getElementById("quizArea").classList.remove("hidden");
  renderQuestion();
}

function renderQuestion() {
  const item = quizQuestions[quizIndex];
  const area = document.getElementById("quizArea");
  area.innerHTML = `
    <div class="question-count">السؤال ${quizIndex+1} من ${quizQuestions.length}</div>
    <div class="lesson-progress"><span style="width:${(quizIndex+1)/quizQuestions.length*100}%"></span></div>
    <h2 class="question-text">${item.q}</h2>
    <div id="answerOptions">
      ${item.a.map((answer,index) => `<button class="answer-option" data-answer="${index}">${["أ","ب","ج","د"][index]}. ${answer}</button>`).join("")}
    </div>
    <div id="quizFeedback" class="quiz-feedback"></div>
    <button id="nextQuestion" class="gold-button hidden">${quizIndex === quizQuestions.length-1 ? "عرض النتيجة" : "السؤال التالي ←"}</button>
  `;

  area.querySelectorAll(".answer-option").forEach(button => {
    button.addEventListener("click", () => chooseAnswer(Number(button.dataset.answer)));
  });

  document.getElementById("nextQuestion").addEventListener("click", () => {
    quizIndex++;
    if (quizIndex < quizQuestions.length) renderQuestion();
    else showQuizResult();
  });
}

function chooseAnswer(choice) {
  if (answered) return;
  answered = true;
  const item = quizQuestions[quizIndex];
  const buttons = document.querySelectorAll(".answer-option");
  buttons.forEach((button,index) => {
    button.disabled = true;
    if (index === item.correct) button.classList.add("correct");
    if (index === choice && choice !== item.correct) button.classList.add("wrong");
  });

  if (choice === item.correct) quizScore++;
  document.getElementById("quizFeedback").textContent =
    (choice === item.correct ? "إجابة صحيحة! " : "ليست الإجابة الصحيحة. ") + item.why;
  document.getElementById("nextQuestion").classList.remove("hidden");
}

function showQuizResult() {
  document.getElementById("quizArea").classList.add("hidden");
  const result = document.getElementById("quizResult");
  result.classList.remove("hidden");
  const percent = Math.round(quizScore / quizQuestions.length * 100);
  progress.best = Math.max(progress.best, percent);
  saveProgress();

  result.innerHTML = `
    <span class="eyebrow">YOUR RESULT</span>
    <h2>انتهى الاختبار!</h2>
    <strong>${percent}%</strong>
    <p>حصلتِ على ${quizScore} من ${quizQuestions.length} إجابات صحيحة.</p>
    <p>${percent >= 80 ? "ممتاز! استمري في التقدم." : percent >= 50 ? "أداء جيد، راجعي النقاط التي أخطأتِ فيها." : "لا بأس، ارجعي للمحاضرات وحاولي مرة أخرى."}</p>
    <button id="retryQuiz" class="gold-button">إعادة الاختبار</button>
  `;
  document.getElementById("retryQuiz").addEventListener("click", () => {
    document.getElementById("quizResult").classList.add("hidden");
    document.getElementById("quizStart").classList.remove("hidden");
  });
}

// حاسبة آمنة: تحليل العمليات بدل تنفيذ نص برمجي.
function calculateExpression(expression) {
  const source = expression.replace(/×/g,"*").replace(/÷/g,"/");
  let position = 0;

  function skipSpaces() {
    while (source[position] === " ") position++;
  }
  function parseNumber() {
    skipSpaces();
    if (source[position] === "+") { position++; return parseNumber(); }
    if (source[position] === "-") { position++; return -parseNumber(); }
    if (source[position] === "(") {
      position++;
      const value = parseAddSub();
      skipSpaces();
      if (source[position] !== ")") throw Error("قوس غير مكتمل");
      position++;
      return value;
    }
    const start = position;
    while (/[0-9.]/.test(source[position] || "")) position++;
    const raw = source.slice(start,position);
    if (!raw || raw === "." || (raw.match(/\./g) || []).length > 1) throw Error("عملية غير صحيحة");
    return Number(raw);
  }
  function parseMulDiv() {
    let value = parseNumber();
    while (true) {
      skipSpaces();
      const op = source[position];
      if (op !== "*" && op !== "/") break;
      position++;
      const next = parseNumber();
      if (op === "/" && next === 0) throw Error("لا يمكن القسمة على صفر");
      value = op === "*" ? value * next : value / next;
    }
    return value;
  }
  function parseAddSub() {
    let value = parseMulDiv();
    while (true) {
      skipSpaces();
      const op = source[position];
      if (op !== "+" && op !== "-") break;
      position++;
      const next = parseMulDiv();
      value = op === "+" ? value + next : value - next;
    }
    return value;
  }

  if (!/^[0-9+\-*/().\s]+$/.test(source)) throw Error("رموز غير مسموح بها");
  const result = parseAddSub();
  skipSpaces();
  if (position !== source.length || !Number.isFinite(result)) throw Error("تحققي من العملية");
  return Number(result.toPrecision(12));
}

function updateCalculatorDisplay(value) {
  document.getElementById("calcDisplay").textContent = value || "0";
}

function handleCalcKey(key) {
  if (key === "AC") {
    calcExpression = "";
    updateCalculatorDisplay("0");
    document.getElementById("calcHistory").textContent = "MATHEON CALCULATOR";
    return;
  }
  if (key === "back") {
    calcExpression = calcExpression.slice(0,-1);
    updateCalculatorDisplay(calcExpression);
    return;
  }
  if (key === "=") {
    try {
      const answer = calculateExpression(calcExpression);
      document.getElementById("calcHistory").textContent = calcExpression + " =";
      calcExpression = String(answer);
      updateCalculatorDisplay(calcExpression);
    } catch (error) {
      updateCalculatorDisplay("خطأ");
      document.getElementById("calcHistory").textContent = error.message;
      calcExpression = "";
    }
    return;
  }
  if (calcExpression.length < 45) {
    calcExpression += key;
    updateCalculatorDisplay(calcExpression);
  }
}

document.getElementById("enterApp").addEventListener("click", () => {
  document.getElementById("intro").classList.add("leave");
  document.getElementById("app").classList.remove("hidden");
});

document.addEventListener("click", event => {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) showPage(pageButton.dataset.page);

  const lessonButton = event.target.closest("[data-lesson]");
  if (lessonButton) openLesson(lessonButton.dataset.lesson);

  const calcButton = event.target.closest("[data-key]");
  if (calcButton) handleCalcKey(calcButton.dataset.key);
});

document.querySelectorAll(".quiz-size").forEach(button => {
  button.addEventListener("click", () => {
    quizSize = Number(button.dataset.size);
    document.querySelectorAll(".quiz-size").forEach(el => el.classList.remove("selected"));
    button.classList.add("selected");
  });
});

document.getElementById("startQuiz").addEventListener("click", startQuiz);
document.getElementById("lawSearch").addEventListener("input", event => renderLaws(event.target.value));

document.getElementById("themeButton").addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  localStorage.setItem("matheon-theme", document.body.classList.contains("light-mode") ? "light" : "dark");
});

if (localStorage.getItem("matheon-theme") === "light") {
  document.body.classList.add("light-mode");
}

renderLessons();
renderLaws();
updateStats();

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .then(() => console.log("MATHEON offline support is ready."))
      .catch(error => console.error("Service worker registration failed:", error));
  });
}

/* ================= MATHEON GRAPH LAB ================= */
function initMatheonGraphLab() {
  const shell = document.querySelector(".app-shell");
  const nav = document.querySelector(".bottom-nav");
  if (!shell || !nav || document.getElementById("page-graphlab")) return;

  const page = document.createElement("section");
  page.id = "page-graphlab";
  page.className = "page";
  page.innerHTML = `
    <div class="page-heading graph-heading">
      <span class="eyebrow">INTERACTIVE MATHEMATICS LAB</span>
      <h1>معمل الرسوم والمنحنيات</h1>
      <p>غيّري معاملات الدالة وشاهدي تأثيرها على المنحنى والمماس مباشرة.</p>
    </div>

    <div class="graph-layout">
      <div class="graph-panel">
        <div class="graph-topline">
          <div>
            <span class="eyebrow">LIVE GRAPH</span>
            <h2>التمثيل البياني</h2>
          </div>
          <span class="graph-live"><i></i> مباشر</span>
        </div>

        <div class="graph-canvas-wrap">
          <canvas id="matheonGraph" aria-label="الرسم البياني للدالة"></canvas>
        </div>

        <div class="graph-legend">
          <span><i class="legend-curve"></i> المنحنى</span>
          <span><i class="legend-tangent"></i> المماس</span>
          <span><i class="legend-point"></i> نقطة التماس</span>
        </div>
      </div>

      <div class="graph-controls">
        <span class="eyebrow">FUNCTION CONTROLS</span>
        <h2>تحكمي في الدالة</h2>

        <label class="graph-label" for="graphFunction">نوع الدالة</label>
        <select id="graphFunction" class="graph-select">
          <option value="linear">الدالة الخطية</option>
          <option value="quadratic" selected>الدالة التربيعية</option>
          <option value="reciprocal">الدالة الكسرية</option>
          <option value="log">الدالة اللوغاريتمية</option>
          <option value="exponential">الدالة الأسية</option>
          <option value="sine">الدالة الجيبية</option>
        </select>

        <div class="graph-slider">
          <label for="graphA">المعامل A <output id="valueA">1</output></label>
          <input id="graphA" type="range" min="-5" max="5" step="0.5" value="1">
        </div>

        <div class="graph-slider">
          <label for="graphB">المعامل B <output id="valueB">1</output></label>
          <input id="graphB" type="range" min="-5" max="5" step="0.5" value="1">
        </div>

        <div class="graph-slider">
          <label for="graphC">المعامل C <output id="valueC">0</output></label>
          <input id="graphC" type="range" min="-5" max="5" step="0.5" value="0">
        </div>

        <div class="graph-slider">
          <label for="graphX">نقطة الدراسة X <output id="valueX">1</output></label>
          <input id="graphX" type="range" min="-8" max="8" step="0.25" value="1">
        </div>

        <label class="graph-check">
          <input type="checkbox" id="showTangent" checked>
          إظهار المماس والمشتقة
        </label>

        <button class="gold-button graph-reset" id="graphReset">إعادة ضبط الرسم ↺</button>
      </div>
    </div>

    <div class="graph-results">
    <div class="graph-mode-switch">
  <button type="button" class="gold-button" id="mode2D">الرسم ثنائي الأبعاد 2D</button>
  <button type="button" class="gold-button" id="mode3D">المعمل ثلاثي الأبعاد 3D</button>
</div>

<section id="graph3DPanel" class="graph-panel hidden">
  <div class="graph-topline">
    <div>
      <span class="eyebrow">MATHEON 3D ENGINE</span>
      <h2>الأسطح الرياضية ثلاثية الأبعاد</h2>
    </div>
    <span class="graph-live"><i></i> تفاعلي</span>
  </div>

  <label class="graph-label" for="surfaceType">اختاري السطح الرياضي</label>
  <select id="surfaceType" class="graph-select">
    <option value="paraboloid">السطح المكافئ: z = x² + y²</option>
    <option value="saddle">سطح سرجي: z = x² − y²</option>
    <option value="wave">سطح متموج: z = sin(x) cos(y)</option>
    <option value="cone">سطح مخروطي: z = √(x² + y²)</option>
  </select>

  <div class="graph-canvas-wrap">
    <canvas id="matheon3DCanvas" aria-label="سطح رياضي ثلاثي الأبعاد"></canvas>
  </div>

  <p class="graph-tip">اسحبي داخل الرسم لتدوير السطح، واستخدمي عجلة الماوس للتكبير والتصغير.</p>
  <button type="button" class="gold-button" id="reset3D">إعادة زاوية العرض ↺</button>
</section>
      <div class="graph-result-card">
        <small>معادلة الدالة</small>
        <strong id="graphEquation" dir="ltr">y = x</strong>
      </div>
      <div class="graph-result-card">
        <small>قيمة الدالة عند X</small>
        <strong id="graphFunctionValue" dir="ltr">f(1) = 1</strong>
      </div>
      <div class="graph-result-card">
        <small>قيمة المشتقة</small>
        <strong id="graphDerivative" dir="ltr">f′(1) = 1</strong>
      </div>
    </div>

    <article class="detail-section graph-explanation">
      <span class="eyebrow">LEARN BY VISUALIZING</span>
      <h3 id="graphLessonTitle">الدالة الخطية</h3>
      <p id="graphLessonText">
        الدالة الخطية تمثل بخط مستقيم، وميل الخط يحدد معدل تغير y بالنسبة إلى x.
      </p>
      <div class="formula-box" id="graphLessonFormula">y = ax + b</div>
      <p class="graph-tip" id="graphTip">
        جرّبي تغيير A ولاحظي كيف يتغير ميل الخط المستقيم.
      </p>
    </article>
  `;

  shell.insertBefore(page, nav);

  const navButton = document.createElement("button");
  navButton.className = "nav-item graph-nav-item";
  navButton.dataset.page = "graphlab";
  navButton.innerHTML = "<span>∿</span><small>الرسوم</small>";
  nav.appendChild(navButton);
  navButton.addEventListener("click", () => {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      draw();
    });
  });
});

  const canvas = page.querySelector("#matheonGraph");
  canvas.style.display = "block";
canvas.style.width = "100%";
canvas.style.height = "420px";
  const ctx = canvas.getContext("2d");

  const controls = {
    type: page.querySelector("#graphFunction"),
    a: page.querySelector("#graphA"),
    b: page.querySelector("#graphB"),
    c: page.querySelector("#graphC"),
    x: page.querySelector("#graphX"),
    tangent: page.querySelector("#showTangent")
  };

  const graphLessons = {
    linear: {
      title: "الدالة الخطية",
      formula: "f(x) = ax + b",
      text: "تمثل بخط مستقيم. المعامل A يحدد الميل، والمعامل B يحدد نقطة تقاطع الخط مع محور الصادات.",
      tip: "غيّري A ولاحظي تغير ميل الخط، ثم غيّري B لملاحظة انتقاله لأعلى أو لأسفل."
    },
    quadratic: {
      title: "الدالة التربيعية",
      formula: "f(x) = ax² + bx + c",
      text: "تمثل بقطع مكافئ. إشارة A تحدد اتجاه فتحته، وتتغير نقطة الرأس بتغير المعاملات.",
      tip: "غيّري إشارة A بين الموجب والسالب لمشاهدة انعكاس القطع المكافئ."
    },
    reciprocal: {
      title: "الدالة الكسرية",
      formula: "f(x) = a / (x − b) + c",
      text: "تحتوي على خط تقارب رأسي عند x = b، وخط تقارب أفقي عند y = c عندما يكون A غير صفر.",
      tip: "غيّري B لمشاهدة انتقال خط التقارب الرأسي."
    },
    log: {
      title: "الدالة اللوغاريتمية",
      formula: "f(x) = a ln(x − b) + c",
      text: "مجال الدالة هنا هو x أكبر من b، ولها خط تقارب رأسي عند x = b.",
      tip: "حرّكي B ولاحظي كيف تتغير بداية ظهور المنحنى."
    },
    exponential: {
      title: "الدالة الأسية",
      formula: "f(x) = a e^(bx) + c",
      text: "يتغير نمو الدالة أو تناقصها حسب إشارة B، ويؤثر C على انتقال المنحنى رأسيًا.",
      tip: "جرّبي جعل B موجبًا ثم سالبًا لمقارنة النمو والتناقص."
    },
    sine: {
      title: "الدالة الجيبية",
      formula: "f(x) = a sin(bx) + c",
      text: "يتحكم A في السعة، وB في التردد، وC في انتقال المنحنى رأسيًا.",
      tip: "غيّري A لملاحظة السعة، وغيّري B لملاحظة عدد الموجات."
    }
  };
    /* ============ MATHEON 3D SURFACE ENGINE ============ */

  const canvas3D = page.querySelector("#matheon3DCanvas");
  const ctx3D = canvas3D.getContext("2d");

  let angleY = -0.65;
  let angleX = 0.85;
  let zoom3D = 1;
  let dragging3D = false;
  let lastPointerX = 0;
  let lastPointerY = 0;

  function surfaceFunction(x, y) {
    const type = page.querySelector("#surfaceType").value;

    if (type === "paraboloid") return (x*x + y*y) * 0.35;
    if (type === "saddle") return (x*x - y*y) * 0.3;
    if (type === "wave") return Math.sin(x) * Math.cos(y) * 1.5;
    if (type === "cone") return Math.sqrt(x*x + y*y) * 0.8;

    return 0;
  }

  function draw3D() {
    if (!canvas3D || page.querySelector("#graph3DPanel").classList.contains("hidden")) return;

    const rect = canvas3D.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = rect.width;
    const height = rect.height;

    canvas3D.width = Math.round(width * ratio);
    canvas3D.height = Math.round(height * ratio);

    ctx3D.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx3D.clearRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2 + 15;
    const scale = Math.min(width, height) * 0.105 * zoom3D;

    ctx3D.fillStyle = "#11130f";
    ctx3D.fillRect(0, 0, width, height);

    function project(x, y, z) {
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const rotatedX = x * cosY - y * sinY;
      const rotatedY = x * sinY + y * cosY;

      const vertical = rotatedY * cosX - z * sinX;
      const depth = rotatedY * sinX + z * cosX;

      return {
        x: cx + rotatedX * scale,
        y: cy - vertical * scale,
        depth
      };
    }

    const min = -4;
    const max = 4;
    const step = 0.25;

    // شبكة السطح في اتجاه X
    for (let x = min; x <= max + 0.001; x += step) {
      ctx3D.beginPath();

      for (let y = min; y <= max + 0.001; y += step) {
        const point = project(x, y, surfaceFunction(x, y));

        if (y === min) ctx3D.moveTo(point.x, point.y);
        else ctx3D.lineTo(point.x, point.y);
      }

      ctx3D.strokeStyle = "rgba(233,189,99,.68)";
      ctx3D.lineWidth = 0.8;
      ctx3D.stroke();
    }

    // شبكة السطح في اتجاه Y
    for (let y = min; y <= max + 0.001; y += step) {
      ctx3D.beginPath();

      for (let x = min; x <= max + 0.001; x += step) {
        const point = project(x, y, surfaceFunction(x, y));

        if (x === min) ctx3D.moveTo(point.x, point.y);
        else ctx3D.lineTo(point.x, point.y);
      }

      ctx3D.strokeStyle = "rgba(115,216,193,.55)";
      ctx3D.lineWidth = 0.8;
      ctx3D.stroke();
    }

    // اسم الوضع الحالي
    ctx3D.fillStyle = "#f2d995";
    ctx3D.font = "bold 13px Arial";
    ctx3D.textAlign = "center";
    ctx3D.fillText("MATHEON 3D SURFACE", cx, 22);
  }

  // تدوير السطح بالسحب
  canvas3D.addEventListener("pointerdown", event => {
    dragging3D = true;
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
    canvas3D.setPointerCapture(event.pointerId);
  });

  canvas3D.addEventListener("pointermove", event => {
    if (!dragging3D) return;

    const dx = event.clientX - lastPointerX;
    const dy = event.clientY - lastPointerY;

    angleY += dx * 0.008;
    angleX += dy * 0.008;

    angleX = Math.max(-1.5, Math.min(1.5, angleX));

    lastPointerX = event.clientX;
    lastPointerY = event.clientY;

    draw3D();
  });

  function stopDragging3D() {
    dragging3D = false;
  }

  canvas3D.addEventListener("pointerup", stopDragging3D);
  canvas3D.addEventListener("pointercancel", stopDragging3D);
  canvas3D.addEventListener("lostpointercapture", stopDragging3D);

  // التكبير والتصغير
  canvas3D.addEventListener("wheel", event => {
    event.preventDefault();
    zoom3D *= event.deltaY < 0 ? 1.1 : 0.9;
    zoom3D = Math.max(0.5, Math.min(2.5, zoom3D));
    draw3D();
  }, { passive: false });

  page.querySelector("#surfaceType").addEventListener("change", draw3D);

  page.querySelector("#reset3D").addEventListener("click", () => {
    angleY = -0.65;
    angleX = 0.85;
    zoom3D = 1;
    draw3D();
  });

  page.querySelector("#mode2D").addEventListener("click", () => {
    page.querySelector(".graph-layout").classList.remove("hidden");
    page.querySelector("#graph3DPanel").classList.add("hidden");
    draw();
  });

  page.querySelector("#mode3D").addEventListener("click", () => {
    page.querySelector(".graph-layout").classList.add("hidden");
    page.querySelector("#graph3DPanel").classList.remove("hidden");

    requestAnimationFrame(() => {
      requestAnimationFrame(draw3D);
    });
  });

  function getValues() {
    return {
      type: controls.type.value,
      a: Number(controls.a.value),
      b: Number(controls.b.value),
      c: Number(controls.c.value),
      x: Number(controls.x.value)
    };
  }

  function calculate(x, p) {
    const { type, a, b, c } = p;

    if (type === "linear") return a * x + b;
    if (type === "quadratic") return a * x * x + b * x + c;

    if (type === "reciprocal") {
      const d = x - b;
      return Math.abs(d) < 0.025 ? NaN : a / d + c;
    }

    if (type === "log") {
      return x > b ? a * Math.log(x - b) + c : NaN;
    }

    if (type === "exponential") {
      const exponent = b * x;
      if (exponent > 30) return NaN;
      return a * Math.exp(exponent) + c;
    }

    if (type === "sine") return a * Math.sin(b * x) + c;
    return NaN;
  }

  function derivative(x, p) {
    const { type, a, b } = p;

    if (type === "linear") return a;
    if (type === "quadratic") return 2 * a * x + b;
    if (type === "reciprocal") {
      const d = x - b;
      return Math.abs(d) < 0.025 ? NaN : -a / (d * d);
    }
    if (type === "log") return x > b ? a / (x - b) : NaN;
    if (type === "exponential") {
      const exponent = b * x;
      return exponent > 30 ? NaN : a * b * Math.exp(exponent);
    }
    if (type === "sine") return a * b * Math.cos(b * x);
    return NaN;
  }

  function equation(p) {
    const { type, a, b, c } = p;
    if (type === "linear") return `y = ${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}`;
    if (type === "quadratic") return `y = ${a}x² + (${b})x + (${c})`;
    if (type === "reciprocal") return `y = ${a} / (x − ${b}) + ${c}`;
    if (type === "log") return `y = ${a} ln(x − ${b}) + ${c}`;
    if (type === "exponential") return `y = ${a} e^(${b}x) + ${c}`;
    return `y = ${a} sin(${b}x) + ${c}`;
  }

  function draw() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = rect.width;
    const height = rect.height;

    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const left = 42, right = width - 15;
    const top = 18, bottom = height - 32;
    const plotW = right - left;
    const plotH = bottom - top;
    const xMin = -10, xMax = 10;
    const yMin = -10, yMax = 10;

    const px = x => left + (x - xMin) / (xMax - xMin) * plotW;
    const py = y => bottom - (y - yMin) / (yMax - yMin) * plotH;

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#11130f";
    ctx.fillRect(0, 0, width, height);

    ctx.font = "10px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(216,180,92,.12)";
    ctx.fillStyle = "rgba(230,220,195,.65)";

    for (let i = -10; i <= 10; i++) {
      ctx.beginPath();
      ctx.moveTo(px(i), top);
      ctx.lineTo(px(i), bottom);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(left, py(i));
      ctx.lineTo(right, py(i));
      ctx.stroke();

      if (i !== 0) {
        ctx.fillText(i, px(i), bottom + 15);
        if (i % 2 === 0) ctx.fillText(i, left - 18, py(i));
      }
    }

    ctx.strokeStyle = "rgba(242,217,149,.8)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(left, py(0));
    ctx.lineTo(right, py(0));
    ctx.moveTo(px(0), top);
    ctx.lineTo(px(0), bottom);
    ctx.stroke();

    ctx.fillStyle = "#f2d995";
    ctx.fillText("X", right - 5, py(0) - 13);
    ctx.fillText("Y", px(0) + 14, top + 5);

    const p = getValues();
    let previous = null;

    ctx.beginPath();
    ctx.strokeStyle = "#e9bd63";
    ctx.lineWidth = 2.8;
    ctx.shadowColor = "rgba(233,189,99,.5)";
    ctx.shadowBlur = 10;

    for (let i = 0; i <= plotW * 2; i++) {
      const x = xMin + (i / (plotW * 2)) * (xMax - xMin);
      const y = calculate(x, p);

      if (!Number.isFinite(y) || Math.abs(y) > 100) {
        previous = null;
        continue;
      }

      const point = { x: px(x), y: py(y) };

      if (!previous || Math.abs(point.y - previous.y) > plotH * 0.35) {
        ctx.moveTo(point.x, point.y);
      } else {
        ctx.lineTo(point.x, point.y);
      }
      previous = point;
    }

    ctx.stroke();
    ctx.shadowBlur = 0;

    const y0 = calculate(p.x, p);
    const slope = derivative(p.x, p);

    if (controls.tangent.checked && Number.isFinite(y0) && Number.isFinite(slope)) {
      ctx.beginPath();
      ctx.strokeStyle = "#73d8c1";
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 5]);

      for (let i = 0; i <= 100; i++) {
        const x = xMin + i / 100 * (xMax - xMin);
        const y = y0 + slope * (x - p.x);
        if (i === 0) ctx.moveTo(px(x), py(y));
        else ctx.lineTo(px(x), py(y));
      }

      ctx.stroke();
      ctx.setLineDash([]);
    }

    if (Number.isFinite(y0) && Math.abs(y0) <= 10) {
      ctx.beginPath();
      ctx.arc(px(p.x), py(y0), 6, 0, Math.PI * 2);
      ctx.fillStyle = "#fff1c5";
      ctx.shadowColor = "#e9bd63";
      ctx.shadowBlur = 15;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    page.querySelector("#graphEquation").textContent = equation(p);

    page.querySelector("#graphFunctionValue").textContent =
      Number.isFinite(y0) ? `f(${p.x}) = ${y0.toFixed(3)}` : "غير معرفة عند هذه النقطة";

    page.querySelector("#graphDerivative").textContent =
      Number.isFinite(slope) ? `f′(${p.x}) = ${slope.toFixed(3)}` : "غير معرفة عند هذه النقطة";

    const lesson = graphLessons[p.type];
    page.querySelector("#graphLessonTitle").textContent = lesson.title;
    page.querySelector("#graphLessonText").textContent = lesson.text;
    page.querySelector("#graphLessonFormula").textContent = lesson.formula;
    page.querySelector("#graphTip").textContent = lesson.tip;

    page.querySelector("#valueA").textContent = p.a;
    page.querySelector("#valueB").textContent = p.b;
    page.querySelector("#valueC").textContent = p.c;
    page.querySelector("#valueX").textContent = p.x;
  }

  Object.values(controls).forEach(control => {
    control.addEventListener("input", draw);
    control.addEventListener("change", draw);
  });

  page.querySelector("#graphReset").addEventListener("click", () => {
    controls.type.value = "quadratic";
controls.a.value = 1;
controls.b.value = 0;
controls.c.value = 0;
    controls.x.value = 1;
    controls.tangent.checked = true;
    draw();
  });

 if ("ResizeObserver" in window) {
  const graphObserver = new ResizeObserver(() => {
    draw();
  });

  graphObserver.observe(canvas.parentElement);
  graphObserver.observe(page);
}

window.addEventListener("resize", draw);

  draw();
  requestAnimationFrame(() => {
  requestAnimationFrame(draw);
});
  console.log("MATHEON GRAPH LAB initialized.");
}
// انتظار ظهور واجهة التطبيق قبل إنشاء المعمل
function waitForMatheonGraphLab() {
  const tryInit = () => {
    if (document.getElementById("page-graphlab")) return true;

    const shell = document.querySelector(".app-shell");
    const nav = document.querySelector(".bottom-nav");

    if (!shell || !nav) return false;

    initMatheonGraphLab();
    return true;
  };

  if (tryInit()) return;

  const observer = new MutationObserver(() => {
    if (tryInit()) observer.disconnect();
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });
}

waitForMatheonGraphLab();

