
import nerdamer from 'nerdamer';

const STYLE_ID = 'matheon-advanced-calculator-style';
const PANEL_ID = 'matheon-advanced-calculator';

function normalizeExpression(value) {
  const arabicDigits = '٠١٢٣٤٥٦٧٨٩';
  let expression = String(value ?? '').trim();

  expression = expression.replace(/[٠-٩]/g, digit =>
    String(arabicDigits.indexOf(digit))
  );

  expression = expression
    .replace(/٫/g, '.')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/π/g, 'pi')
    .replace(/∞/g, 'oo')
    .replace(/√\s*\(([^()]*)\)/g, 'sqrt($1)')
    .replace(/√\s*([a-zA-Z0-9.]+)/g, 'sqrt($1)')
    .replace(/\bln\s*\(/gi, 'log(')
    .replace(/\s+/g, '');

  if (!expression) {
    throw new Error('اكتبي التعبير الرياضي أولاً.');
  }

  if (expression.length > 220) {
    throw new Error('التعبير طويل جداً.');
  }

  if (!/^[0-9a-zA-Z+\-*/^().,=!\s]+$/.test(expression)) {
    throw new Error('يوجد رمز غير مدعوم.');
  }

  if ((expression.match(/=/g) || []).length > 1) {
    throw new Error('اكتبي معادلة واحدة فقط.');
  }

  return expression;
}

function convertDegrees(expression) {
  return expression.replace(
    /\b(sin|cos|tan)\(([^()]*)\)/gi,
    (_, fn, arg) => `${fn}((${arg})*pi/180)`
  );
}

function getMathResult(mode, rawExpression, variable, point, order, angleMode) {
  let expression = normalizeExpression(rawExpression);
  const v = (variable || 'x').trim() || 'x';

  if (!/^[a-zA-Z][a-zA-Z0-9]*$/.test(v)) {
    throw new Error('اسم المتغير غير صحيح.');
  }

  if (mode === 'evaluate' && angleMode === 'DEG') {
    expression = convertDegrees(expression);
  }

  let result;

  switch (mode) {
    case 'evaluate':
      result = nerdamer(expression).evaluate();
      break;

    case 'simplify':
      result = nerdamer.simplify(expression);
      break;

    case 'factor':
      result = nerdamer.factor(expression);
      break;

    case 'expand':
      result = nerdamer.expand(expression);
      break;

    case 'differentiate':
      result = nerdamer.diff(
        expression,
        v,
        Math.min(10, Math.max(1, Number(order) || 1))
      );
      break;

    case 'integrate':
      result = nerdamer.integrate(expression, v);
      break;

    case 'limit': {
      const limitPoint = normalizeExpression(point || '0');

      if (limitPoint.includes('=')) {
        throw new Error('اكتبي قيمة نقطة النهاية فقط.');
      }

      result = nerdamer.limit(expression, v, limitPoint);
      break;
    }

    case 'solve': {
      const sides = expression.split('=');

      if (sides.length !== 2) {
        throw new Error('اكتبي المعادلة بعلامة = مثل x^2-4=0.');
      }

      result = nerdamer.solve(
        `(${sides[0]})-(${sides[1]})`,
        v
      );
      break;
    }

    default:
      throw new Error('اختاري عملية رياضية صحيحة.');
  }

  const output = result && typeof result.text === 'function'
    ? result.text()
    : String(result);

  if (!output || output === 'undefined') {
    throw new Error('لم يتم العثور على نتيجة.');
  }

  return output;
}

function addCalculatorStyles() {
  if (document.getElementById(STYLE_ID)) return;

  const style = document.createElement('style');
  style.id = STYLE_ID;

  style.textContent = `
    #${PANEL_ID} {
      --gold: #e5c477;
      --gold2: #a77b35;
      --muted: #918875;
      direction: rtl;
      width: 100%;
      margin: 22px 0;
      color: #f4ead5;
      font-family: 'Cairo', sans-serif;
    }

    #${PANEL_ID} * {
      box-sizing: border-box;
    }

    #${PANEL_ID} .mx-shell {
      position: relative;
      overflow: hidden;
      padding: 24px;
      border: 1px solid rgba(220,183,103,.27);
      border-radius: 27px;
      background:
        radial-gradient(ellipse at 90% 0%, rgba(203,160,72,.18), transparent 36%),
        radial-gradient(ellipse at 0% 100%, rgba(120,92,40,.10), transparent 40%),
        linear-gradient(145deg,#1d1b17,#10100e 48%,#080808);
      box-shadow:
        0 25px 70px rgba(0,0,0,.48),
        inset 0 1px rgba(255,255,255,.06);
    }

    #${PANEL_ID} .mx-header {
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:14px;
      margin-bottom:22px;
    }

    #${PANEL_ID} .mx-brand {
      display:flex;
      align-items:center;
      gap:12px;
    }

    #${PANEL_ID} .mx-logo {
      width:49px;
      height:49px;
      display:grid;
      place-items:center;
      border-radius:16px;
      color:#171109;
      font-size:25px;
      font-weight:900;
      background:linear-gradient(145deg,#ffe6a6,#b58b43);
      box-shadow:0 5px 22px rgba(204,162,79,.23);
    }

    #${PANEL_ID} .mx-title {
      margin:0;
      color:var(--gold);
      font-size:20px;
      font-weight:900;
    }

    #${PANEL_ID} .mx-subtitle {
      margin:3px 0 0;
      color:#999080;
      font-size:11px;
    }

    #${PANEL_ID} .mx-edition {
      padding:7px 11px;
      border:1px solid rgba(224,190,117,.25);
      border-radius:30px;
      color:var(--gold);
      background:rgba(219,177,90,.07);
      font-size:10px;
      letter-spacing:1px;
    }

    #${PANEL_ID} .mx-display {
      position:relative;
      padding:19px;
      margin-bottom:17px;
      overflow:hidden;
      border:1px solid rgba(223,188,111,.24);
      border-radius:19px;
      background:
        linear-gradient(135deg,rgba(255,255,255,.025),transparent),
        #080907;
      box-shadow:
        inset 0 5px 20px rgba(0,0,0,.6),
        0 8px 22px rgba(0,0,0,.2);
    }

    #${PANEL_ID} .mx-display-top {
      display:flex;
      justify-content:space-between;
      align-items:center;
      margin-bottom:14px;
    }

    #${PANEL_ID} .mx-display-label {
      color:#8e866f;
      font-size:10px;
      letter-spacing:1.5px;
    }

    #${PANEL_ID} .mx-angle {
      display:flex;
      gap:5px;
    }

    #${PANEL_ID} .mx-angle button {
      border:1px solid rgba(222,184,105,.22);
      border-radius:8px;
      padding:5px 11px;
      background:#15140f;
      color:#9f967f;
      font:700 10px 'Cairo',sans-serif;
      cursor:pointer;
    }

    #${PANEL_ID} .mx-angle button.active {
      color:#171109;
      background:linear-gradient(135deg,#f5d995,#b88c45);
      border-color:#e6c47d;
    }

    #${PANEL_ID} .mx-expression {
      width:100%;
      min-height:54px;
      padding:9px 0;
      border:0;
      outline:none;
      resize:none;
      background:transparent;
      color:#f5dfaa;
      font:600 22px 'Cairo',sans-serif;
      direction:ltr;
      text-align:left;
      overflow-wrap:anywhere;
    }

    #${PANEL_ID} .mx-expression::placeholder {
      color:#514a3d;
    }

    #${PANEL_ID} .mx-answer {
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:10px;
      padding-top:12px;
      border-top:1px solid rgba(255,255,255,.07);
    }

    #${PANEL_ID} .mx-answer small {
      color:#8d846f;
      font-size:10px;
    }

    #${PANEL_ID} .mx-result-value {
      color:#f2d58f;
      font:800 26px 'Cairo',sans-serif;
      direction:ltr;
      text-align:left;
      overflow-wrap:anywhere;
    }

    #${PANEL_ID} .mx-result-value.error {
      color:#ff958b;
      font-size:13px;
    }

    #${PANEL_ID} .mx-section-title {
      display:flex;
      justify-content:space-between;
      align-items:center;
      margin:20px 0 12px;
      color:#c7b58e;
      font-size:12px;
      font-weight:800;
    }

    #${PANEL_ID} .mx-section-title span:last-child {
      color:#746c5b;
      font-size:10px;
      font-weight:400;
    }

    #${PANEL_ID} .mx-keypad {
      display:grid;
      grid-template-columns:repeat(5,minmax(0,1fr));
      gap:9px;
      direction:ltr;
    }

    #${PANEL_ID} .mx-key {
      min-width:0;
      min-height:53px;
      padding:7px 3px;
      border:1px solid rgba(255,255,255,.075);
      border-radius:13px;
      background:linear-gradient(145deg,#282720,#151512);
      color:#eee4cf;
      font:700 16px 'Cairo',sans-serif;
      cursor:pointer;
      box-shadow:
        0 4px 0 #090908,
        0 7px 12px rgba(0,0,0,.24),
        inset 0 1px rgba(255,255,255,.06);
      transition:transform .12s,box-shadow .12s,filter .12s;
    }

    #${PANEL_ID} .mx-key:active {
      transform:translateY(3px);
      box-shadow:0 1px 0 #090908,inset 0 2px 5px rgba(0,0,0,.4);
      filter:brightness(1.15);
    }

    #${PANEL_ID} .mx-key.function {
      color:#e8c77e;
      background:linear-gradient(145deg,#383020,#211c13);
      border-color:rgba(222,184,105,.16);
      font-size:13px;
    }

    #${PANEL_ID} .mx-key.operator {
      color:#f2d08a;
      background:linear-gradient(145deg,#514027,#2b2115);
      border-color:rgba(222,184,105,.3);
    }

    #${PANEL_ID} .mx-key.danger {
      color:#ffb5a4;
      background:linear-gradient(145deg,#432923,#241613);
    }

    #${PANEL_ID} .mx-key.equal {
      color:#1a1409;
      border-color:#f3d895;
      background:linear-gradient(145deg,#ffe9ae,#b58a40);
      font-size:20px;
      font-weight:900;
    }

    #${PANEL_ID} .mx-tools {
      display:flex;
      flex-wrap:wrap;
      gap:8px;
      margin-top:14px;
    }

    #${PANEL_ID} .mx-tool {
      padding:9px 13px;
      border:1px solid rgba(222,184,105,.2);
      border-radius:10px;
      color:#d9c28f;
      background:rgba(222,184,105,.07);
      font:700 11px 'Cairo',sans-serif;
      cursor:pointer;
    }

    #${PANEL_ID} .mx-tool:hover {
      background:rgba(222,184,105,.15);
    }

    #${PANEL_ID} .mx-advanced {
      margin-top:20px;
      padding:16px;
      border:1px solid rgba(222,184,105,.18);
      border-radius:17px;
      background:rgba(255,255,255,.018);
    }

    #${PANEL_ID} .mx-advanced summary {
      color:#e2c47e;
      font-size:13px;
      font-weight:800;
      cursor:pointer;
    }

    #${PANEL_ID} .mx-grid {
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:11px;
      margin-top:17px;
    }

    #${PANEL_ID} .mx-label {
      display:block;
      margin-bottom:7px;
      color:#c9b993;
      font-size:11px;
      font-weight:700;
    }

    #${PANEL_ID} .mx-field {
      width:100%;
      min-width:0;
      padding:10px;
      border:1px solid rgba(218,183,112,.2);
      border-radius:10px;
      outline:none;
      background:#10100e;
      color:#f5ecd9;
      font:600 12px 'Cairo',sans-serif;
    }

    #${PANEL_ID} .mx-field:focus {
      border-color:#cda85c;
    }

    #${PANEL_ID} .mx-field option {
      background:#151515;
    }

    #${PANEL_ID} .mx-actions {
      display:flex;
      flex-wrap:wrap;
      gap:8px;
      margin-top:14px;
    }

    #${PANEL_ID} .mx-action {
      flex:1;
      min-width:95px;
      padding:11px;
      border:1px solid rgba(222,184,105,.28);
      border-radius:11px;
      color:#e9ce94;
      background:#201c13;
      font:700 12px 'Cairo',sans-serif;
      cursor:pointer;
    }

    #${PANEL_ID} .mx-action.primary {
      color:#171109;
      background:linear-gradient(135deg,#f2d995,#ae8139);
    }

    #${PANEL_ID} .mx-history {
      margin-top:18px;
      padding:15px;
      border:1px solid rgba(222,184,105,.15);
      border-radius:15px;
      background:rgba(0,0,0,.2);
    }

    #${PANEL_ID} .mx-history-head {
      display:flex;
      align-items:center;
      justify-content:space-between;
      margin-bottom:10px;
      color:#d7bd80;
      font-size:12px;
      font-weight:800;
    }

    #${PANEL_ID} .mx-history-list {
      display:grid;
      gap:7px;
      max-height:170px;
      overflow:auto;
    }

    #${PANEL_ID} .mx-history-item {
      width:100%;
      padding:9px;
      border:1px solid rgba(255,255,255,.06);
      border-radius:9px;
      background:#12120f;
      color:#c8bda6;
      text-align:left;
      direction:ltr;
      font:12px 'Cairo',sans-serif;
      cursor:pointer;
    }

    #${PANEL_ID} .mx-note {
      margin:14px 0 0;
      color:#827b6c;
      font-size:10px;
      line-height:1.9;
    }

    @media(max-width:600px) {
      #${PANEL_ID} .mx-shell {
        padding:15px;
        border-radius:19px;
      }

      #${PANEL_ID} .mx-keypad {
        gap:7px;
      }

      #${PANEL_ID} .mx-key {
        min-height:48px;
        font-size:14px;
        border-radius:10px;
      }

      #${PANEL_ID} .mx-title {
        font-size:17px;
      }

      #${PANEL_ID} .mx-expression {
        font-size:19px;
      }

      #${PANEL_ID} .mx-result-value {
        font-size:22px;
      }
    }

    @media(max-width:360px) {
      #${PANEL_ID} .mx-key {
        min-height:43px;
        font-size:12px;
      }
    }
  `;

  document.head.appendChild(style);
}

function createCalculatorPanel() {
  const panel = document.createElement('section');
  panel.id = PANEL_ID;

  panel.innerHTML = `
    <div class="mx-shell">

      <div class="mx-header">
        <div class="mx-brand">
          <div class="mx-logo">∑</div>
          <div>
            <h2 class="mx-title">MATHEON CALCULATOR</h2>
            <p class="mx-subtitle">المعمل العلمي للحسابات الرياضية</p>
          </div>
        </div>
        <span class="mx-edition">GOLD EDITION</span>
      </div>

      <div class="mx-display">
        <div class="mx-display-top">
          <span class="mx-display-label">SCIENTIFIC DISPLAY</span>
          <div class="mx-angle">
            <button type="button" data-angle="DEG" class="active">DEG</button>
            <button type="button" data-angle="RAD">RAD</button>
          </div>
        </div>

        <textarea
          id="mx-expression"
          class="mx-expression"
          rows="1"
          spellcheck="false"
          autocomplete="off"
          placeholder="اكتبي العملية الرياضية..."
        ></textarea>

        <div class="mx-answer">
          <small>RESULT</small>
          <div id="mx-result" class="mx-result-value">0</div>
        </div>
      </div>

      <div class="mx-section-title">
        <span>لوحة الحساب العلمي</span>
        <span>SCIENTIFIC KEYPAD</span>
      </div>

      <div class="mx-keypad">
        <button class="mx-key danger" data-key="AC">AC</button>
        <button class="mx-key danger" data-key="back">DEL</button>
        <button class="mx-key function" data-key="(">( )</button>
        <button class="mx-key function" data-key="%">%</button>
        <button class="mx-key operator" data-key="/">÷</button>

        <button class="mx-key function" data-key="sin(">sin</button>
        <button class="mx-key function" data-key="cos(">cos</button>
        <button class="mx-key function" data-key="tan(">tan</button>
        <button class="mx-key function" data-key="sqrt(">√</button>
        <button class="mx-key operator" data-key="*">×</button>

        <button class="mx-key function" data-key="log(">log</button>
        <button class="mx-key function" data-key="ln(">ln</button>
        <button class="mx-key function" data-key="^2">x²</button>
        <button class="mx-key function" data-key="^3">x³</button>
        <button class="mx-key operator" data-key="-">−</button>

        <button class="mx-key" data-key="7">7</button>
        <button class="mx-key" data-key="8">8</button>
        <button class="mx-key" data-key="9">9</button>
        <button class="mx-key function" data-key="^">xʸ</button>
        <button class="mx-key operator" data-key="+">+</button>

        <button class="mx-key" data-key="4">4</button>
        <button class="mx-key" data-key="5">5</button>
        <button class="mx-key" data-key="6">6</button>
        <button class="mx-key function" data-key="pi">π</button>
        <button class="mx-key function" data-key="e">e</button>

        <button class="mx-key" data-key="1">1</button>
        <button class="mx-key" data-key="2">2</button>
        <button class="mx-key" data-key="3">3</button>
        <button class="mx-key function" data-key="exp(">eˣ</button>
        <button class="mx-key function" data-key="abs("> |x| </button>

        <button class="mx-key function" data-key="Ans">Ans</button>
        <button class="mx-key" data-key="0">0</button>
        <button class="mx-key" data-key=".">.</button>
        <button class="mx-key function" data-key="sqrt(1/">∛</button>
        <button class="mx-key equal" data-key="=">=</button>
      </div>

      <div class="mx-tools">
        <button class="mx-tool" data-tool="square">الجذر التربيعي</button>
        <button class="mx-tool" data-tool="fraction">كسر 1/x</button>
        <button class="mx-tool" data-tool="factorial">مضروب n!</button>
        <button class="mx-tool" data-tool="negative">± تغيير الإشارة</button>
      </div>

      <details class="mx-advanced" open>
        <summary>المعمل الرمزي المتقدم — تفاضل وتكامل ونهايات</summary>

        <div class="mx-grid">
          <div>
            <label class="mx-label" for="mx-mode">العملية المطلوبة</label>
            <select id="mx-mode" class="mx-field">
              <option value="evaluate">حساب التعبير</option>
              <option value="simplify">تبسيط</option>
              <option value="factor">تحليل إلى عوامل</option>
              <option value="expand">فك الأقواس</option>
              <option value="differentiate">التفاضل</option>
              <option value="integrate">التكامل</option>
              <option value="limit">النهايات</option>
              <option value="solve">حل المعادلات</option>
            </select>
          </div>

          <div>
            <label class="mx-label" for="mx-variable">المتغير</label>
            <input id="mx-variable" class="mx-field" value="x" dir="ltr">
          </div>

          <div>
            <label class="mx-label" for="mx-point">نقطة النهاية</label>
            <input id="mx-point" class="mx-field" value="0" dir="ltr">
          </div>

          <div>
            <label class="mx-label" for="mx-order">رتبة الاشتقاق</label>
            <select id="mx-order" class="mx-field">
              <option value="1">الأولى</option>
              <option value="2">الثانية</option>
              <option value="3">الثالثة</option>
              <option value="4">الرابعة</option>
              <option value="5">الخامسة</option>
            </select>
          </div>
        </div>

        <div class="mx-actions">
          <button class="mx-action primary" data-action="calculate">احسب النتيجة</button>
          <button class="mx-action" data-action="clear">مسح</button>
          <button class="mx-action" data-action="copy">نسخ النتيجة</button>
        </div>
      </details>

      <div class="mx-history">
        <div class="mx-history-head">
          <span>سجل العمليات</span>
          <button class="mx-tool" data-action="clear-history">مسح السجل</button>
        </div>
        <div class="mx-history-list" id="mx-history">
          <small style="color:#777">ستظهر عملياتك السابقة هنا.</small>
        </div>
      </div>

      <p class="mx-note">
        MATHEON GOLD EDITION · الحساب العلمي والرمزي.
        استخدمي * للضرب و ^ للأس.
        الدوال المثلثية تستخدم DEG افتراضياً أو RAD عند التبديل.
        راجعي مجال الدالة وشروط المسألة قبل اعتماد النتيجة.
      </p>

    </div>
  `;

  return panel;
}

function initializeAdvancedCalculator() {
  const shell = document.querySelector('.app-shell');
  const nav = document.querySelector('.bottom-nav');

  if (!shell || !nav) return false;
  if (document.getElementById(PANEL_ID)) return true;

  addCalculatorStyles();

  const page = document.createElement('section');
  page.id = 'page-advancedcalc';
  page.className = 'page';

  const panel = createCalculatorPanel();
  page.appendChild(panel);
  shell.insertBefore(page, nav);

  const navButton = document.createElement('button');
  navButton.className = 'nav-item';
  navButton.dataset.page = 'advancedcalc';
  navButton.innerHTML = '<span>∑</span><small>المعمل</small>';
  nav.appendChild(navButton);

  const expressionInput = panel.querySelector('#mx-expression');
  const modeInput = panel.querySelector('#mx-mode');
  const variableInput = panel.querySelector('#mx-variable');
  const pointInput = panel.querySelector('#mx-point');
  const orderInput = panel.querySelector('#mx-order');
  const resultOutput = panel.querySelector('#mx-result');
  const historyOutput = panel.querySelector('#mx-history');

  let angleMode = 'DEG';
  let lastAnswer = '0';
  let history = [];

  function showResult(value, isError = false) {
    resultOutput.textContent = value;
    resultOutput.classList.toggle('error', isError);
  }

  function insertText(value) {
    const start = expressionInput.selectionStart ?? expressionInput.value.length;
    const end = expressionInput.selectionEnd ?? start;
    const oldValue = expressionInput.value;

    const nextValue =
      oldValue.slice(0, start) + value + oldValue.slice(end);

    expressionInput.value = nextValue;

    const cursor = start + value.length;
    expressionInput.focus();
    expressionInput.setSelectionRange(cursor, cursor);
  }

  function addHistory(expression, answer) {
    history.unshift({ expression, answer });
    history = history.slice(0, 8);

    historyOutput.innerHTML = '';

    history.forEach(item => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'mx-history-item';
      button.textContent = `${item.expression} = ${item.answer}`;

      button.addEventListener('click', () => {
        expressionInput.value = item.expression;
        showResult(item.answer);
      });

      historyOutput.appendChild(button);
    });
  }

  function calculate() {
    try {
      const raw = expressionInput.value.trim();

      if (!raw) {
        throw new Error('اكتبي المسألة أولاً.');
      }

      const prepared = raw.replace(/\bAns\b/g, `(${lastAnswer})`);

      let result;

      if (modeInput.value === 'evaluate') {
        const expression = normalizeExpression(prepared);
        const converted = angleMode === 'DEG'
          ? convertDegrees(expression)
          : expression;

        result = nerdamer(converted).evaluate();
      } else {
        result = getMathResult(
          modeInput.value,
          prepared,
          variableInput.value,
          pointInput.value,
          orderInput.value,
          angleMode
        );
      }

      const output = result && typeof result.text === 'function'
        ? result.text()
        : String(result);

      if (!output || output === 'undefined') {
        throw new Error('تعذر الوصول إلى نتيجة.');
      }

      showResult(output);
      lastAnswer = output;
      addHistory(raw, output);

    } catch (error) {
      showResult(error.message || 'حدث خطأ أثناء الحساب.', true);
    }
  }

  function clearCalculator() {
    expressionInput.value = '';
    showResult('0');
    expressionInput.focus();
  }

  function factorial() {
    const value = expressionInput.value.trim();

    if (!value) {
      showResult('اكتبي العدد أولاً.', true);
      return;
    }

    insertText('!');
  }

  panel.addEventListener('click', event => {
    const keyButton = event.target.closest('[data-key]');
    const toolButton = event.target.closest('[data-tool]');
    const actionButton = event.target.closest('[data-action]');
    const angleButton = event.target.closest('[data-angle]');

    if (angleButton) {
      angleMode = angleButton.dataset.angle;

      panel.querySelectorAll('[data-angle]').forEach(button => {
        button.classList.toggle(
          'active',
          button.dataset.angle === angleMode
        );
      });

      return;
    }

    if (keyButton) {
      const key = keyButton.dataset.key;

      if (key === 'AC') {
        clearCalculator();
      } else if (key === 'back') {
        const start = expressionInput.selectionStart ?? expressionInput.value.length;
        const end = expressionInput.selectionEnd ?? start;

        if (start !== end) {
          expressionInput.setRangeText('', start, end, 'end');
        } else if (start > 0) {
          expressionInput.setRangeText('', start - 1, start, 'end');
        }

        expressionInput.focus();
      } else if (key === '=') {
        calculate();
      } else if (key === '( )') {
        insertText('(');
      } else if (key === '%') {
        insertText('/100');
      } else {
        insertText(key);
      }

      return;
    }

    if (toolButton) {
      switch (toolButton.dataset.tool) {
        case 'square':
          insertText('sqrt(');
          break;

        case 'fraction':
          insertText('1/(');
          break;

        case 'factorial':
          factorial();
          break;

        case 'negative':
          insertText('-');
          break;
      }

      return;
    }

    if (!actionButton) return;

    switch (actionButton.dataset.action) {
      case 'calculate':
        calculate();
        break;

      case 'clear':
        clearCalculator();
        break;

      case 'copy': {
        const value = resultOutput.textContent;

        if (value && navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(value)
            .then(() => showResult('تم نسخ النتيجة: ' + value))
            .catch(() => showResult('تعذر النسخ.', true));
        }

        break;
      }

      case 'clear-history':
        history = [];
        historyOutput.innerHTML =
          '<small style="color:#777">تم مسح السجل.</small>';
        break;
    }
  });

  expressionInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      event.preventDefault();
      calculate();
    }

    if (event.key === 'Escape') {
      clearCalculator();
    }
  });

  console.log('MATHEON GOLD EDITION initialized.');
  return true;
}

function startMatheonCalculator() {
  if (initializeAdvancedCalculator()) return;

  const observer = new MutationObserver(() => {
    if (initializeAdvancedCalculator()) {
      observer.disconnect();
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}

if (document.readyState === 'loading') {
  document.addEventListener(
    'DOMContentLoaded',
    startMatheonCalculator,
    { once: true }
  );
} else {
  startMatheonCalculator();
}
