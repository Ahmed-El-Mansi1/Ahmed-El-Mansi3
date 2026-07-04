/* ══ splash.js — شاشة الترحيب وعداد البداية ══ */
(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const splashEl  = document.getElementById('splash');
  const splashNum = document.getElementById('splashNum');

  if (prefersReducedMotion) {
    splashEl.style.display = 'none';
    return;
  }

  let n = 3;
  const tick = setInterval(() => {
    n--;
    if (n >= 1) {
      splashNum.style.animation = 'none';
      void splashNum.offsetWidth;            // force reflow
      splashNum.textContent = n;
      splashNum.style.animation = 'numPop 1s cubic-bezier(0.16,1,0.3,1) both';
    } else {
      clearInterval(tick);
      splashEl.classList.add('out');
      setTimeout(() => { splashEl.style.display = 'none'; }, 700);
    }
  }, 1000);

  /* ══ Lazy Loading لأي صور تُضاف لاحقًا ══
     استخدم <img data-src="path.jpg" alt="..."> وستُحمَّل فقط عند اقترابها من الشاشة */
  if ('IntersectionObserver' in window) {
    const imgObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          obs.unobserve(img);
        }
      });
    }, { rootMargin: '200px 0px' });
    document.querySelectorAll('img[data-src]').forEach(img => imgObserver.observe(img));
  } else {
    document.querySelectorAll('img[data-src]').forEach(img => { img.src = img.dataset.src; });
  }
})();

/* ══ modal.js — النوافذ المنبثقة لكل عنصر تفاعلي ══ */
(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const modalData = {
    about: { icon:'👋', title:'أحمد الأمنسي', titleEn:'Ahmed El Mansi',
      text:'الاسم الكامل: Ahmed Aqela Fakhri، معروف باسم El Mansi. مصمم جرافيك وواجهات مستخدم ومطور برمجيات، شغوف بتحويل الأفكار إلى تجارب بصرية ورقمية مميزة.',
      textEn:'Full name: Ahmed Aqela Fakhri, known as El Mansi. A graphic designer, UI/UX designer, and developer passionate about turning ideas into outstanding visual and digital experiences.' },
    'stat-projects': { icon:'📁', title:'30+ مشروع مكتمل', titleEn:'30+ Completed Projects',
      text:'أكثر من 30 مشروع متنوع ما بين تصميم هويات بصرية، واجهات تطبيقات، ومواقع إلكترونية تم تسليمها بنجاح لعملاء من قطاعات مختلفة.',
      textEn:'Over 30 diverse projects spanning brand identities, app interfaces, and websites, successfully delivered to clients across different industries.' },
    'stat-clients': { icon:'🤝', title:'20+ عميل راضٍ', titleEn:'20+ Happy Clients',
      text:'أكثر من 20 عميل تعاملوا معي بثقة وحصلوا على نتائج تليق بطموحهم، مع متابعة مستمرة وتواصل واضح طوال فترة العمل.',
      textEn:'More than 20 clients trusted me to deliver results matching their ambitions, with ongoing follow-up and clear communication throughout.' },
    'stat-experience': { icon:'⏳', title:'2+ سنوات خبرة', titleEn:'2+ Years Experience',
      text:'أكثر من سنتين خبرة عملية في التصميم الجرافيكي وتصميم الواجهات والتطوير البرمجي، اكتسبت خلالها مهارات متنوعة في عدة مجالات إبداعية وتقنية.',
      textEn:'Over two years of hands-on experience in graphic design, UI/UX, and development, gaining diverse skills across creative and technical fields.' },
    'srv-graphic': { icon:'🎨', title:'الجرافيك ديزاين', titleEn:'Graphic Design',
      text:'أصمم مواد بصرية احترافية مثل البوسترات، السوشيال ميديا، الكتالوجات، والمطبوعات، بأسلوب يعكس هوية العلامة التجارية بدقة وجودة عالية.',
      textEn:'I design professional visuals such as posters, social media content, catalogs, and print materials that reflect each brand\'s identity with precision and quality.' },
    'srv-ui': { icon:'🖥️', title:'تصميم الواجهات (UI/UX)', titleEn:'UI/UX Design',
      text:'أصمم واجهات مستخدم تفاعلية وسهلة الاستخدام للمواقع والتطبيقات، مع التركيز على تجربة المستخدم وسلاسة التنقل على جميع الأجهزة.',
      textEn:'I design interactive, user-friendly interfaces for websites and apps, focused on smooth navigation and a great experience across every device.' },
    'srv-logo': { icon:'💎', title:'تصميم الشعارات والهوية البصرية', titleEn:'Logo & Brand Identity',
      text:'أبتكر شعارات وهويات بصرية كاملة (ألوان، خطوط، عناصر بصرية) تعبّر عن قصة وقيم كل مشروع بشكل مميز يبقى في الأذهان.',
      textEn:'I craft logos and complete visual identities (colors, fonts, visuals) that express each project\'s story and values in a way that sticks.' },
    'srv-dev': { icon:'💻', title:'البرمجة والتطوير', titleEn:'Development',
      text:'أحوّل التصاميم إلى مواقع وتطبيقات حقيقية باستخدام HTML/CSS/JavaScript وReact وFlutter، بكود نظيف وأداء سريع.',
      textEn:'I turn designs into real websites and apps using HTML/CSS/JavaScript, React, and Flutter — clean code, fast performance.' },
    'proj-skyline': { icon:'🌐', title:'منصة SkyLine', titleEn:'SkyLine Platform',
      text:'منصة خدمية متكاملة تم تصميمها وتطويرها بواجهة عصرية متجاوبة بالكامل مع جميع أحجام الشاشات، مع تركيز خاص على سهولة الاستخدام وسرعة الأداء.',
      textEn:'A full-service platform designed and built with a modern, fully responsive interface, with special attention to usability and speed.' },
    'proj-nova': { icon:'💜', title:'هوية Nova Agency', titleEn:'Nova Agency Identity',
      text:'مشروع هوية بصرية متكاملة شمل تصميم الشعار، اختيار لوحة الألوان والخطوط، وتجهيز المواد التسويقية المختلفة لوكالة Nova.',
      textEn:'A complete brand identity project including logo design, color palette, typography, and marketing materials for Nova Agency.' },
    'proj-aqua': { icon:'📱', title:'تطبيق AquaTrack', titleEn:'AquaTrack App',
      text:'تطبيق موبايل بُني باستخدام Flutter لتتبع العادات اليومية، بتصميم مينيمالي بسيط وتجربة مستخدم سلسة وسريعة الاستجابة.',
      textEn:'A Flutter mobile app for tracking daily habits, with a minimal design and a smooth, responsive user experience.' },
    'proj-lux': { icon:'✨', title:'حملة LuxBrand', titleEn:'LuxBrand Campaign',
      text:'حملة تسويقية متكاملة لعلامة فاخرة شملت تصميمات السوشيال ميديا والمطبوعات بأسلوب بصري راقٍ يعكس فخامة العلامة.',
      textEn:'A full marketing campaign for a luxury brand covering social media and print, with a refined visual style reflecting the brand\'s prestige.' },
    'proj-bloom': { icon:'🌸', title:'متجر Bloom', titleEn:'Bloom Store',
      text:'متجر إلكتروني لبيع منتجات العناية، تصميم وتطوير واجهة بسيطة وسريعة تركّز على تسهيل رحلة الشراء من أول صفحة لحد الدفع.',
      textEn:'An e-commerce store for skincare products — a simple, fast interface designed to ease the buying journey from first page to checkout.' },
    'proj-fitly': { icon:'💪', title:'تطبيق Fitly', titleEn:'Fitly App',
      text:'تطبيق موبايل لمتابعة التمارين والتغذية اليومية، بتصميم محفّز ومريح للعين يساعد المستخدم على الاستمرار في أهدافه.',
      textEn:'A mobile app for tracking workouts and daily nutrition, with a motivating, easy-on-the-eyes design that helps users stay consistent.' },
    'proj-roast': { icon:'☕', title:'هوية Roast House', titleEn:'Roast House Identity',
      text:'هوية بصرية متكاملة لمحمصة قهوة محلية شملت تصميم الشعار، ألوان العلامة، تصميم العبوات، ولافتة المحل.',
      textEn:'A complete visual identity for a local coffee roastery: logo, brand colors, packaging design, and shop signage.' },
    'proj-pulse': { icon:'📊', title:'منصة Pulse Analytics', titleEn:'Pulse Analytics Platform',
      text:'لوحة تحكم (Dashboard) لتحليل البيانات بتصميم واضح ومنظم يسهّل على المستخدم قراءة الأرقام واتخاذ القرار بسرعة.',
      textEn:'A data analytics dashboard with a clear, organized design that makes reading numbers and making decisions fast and intuitive.' },
    'sk-graphic': { icon:'🎨', title:'الجرافيك ديزاين — 95%', titleEn:'Graphic Design — 95%',
      text:'مستوى احترافي عالٍ في تصميم المواد البصرية باستخدام Photoshop وIllustrator، مع خبرة واسعة في إعداد الملفات للطباعة والنشر الرقمي.',
      textEn:'High professional level in visual design using Photoshop and Illustrator, with extensive experience preparing files for print and digital.' },
    'sk-ui': { icon:'🖥️', title:'تصميم الواجهات (UI/UX) — 90%', titleEn:'UI/UX Design — 90%',
      text:'خبرة قوية في تصميم تجارب المستخدم وواجهات التطبيقات والمواقع باستخدام Figma، مع التركيز على سهولة الاستخدام.',
      textEn:'Strong experience designing user experiences and app/website interfaces in Figma, focused on usability and accessibility.' },
    'sk-logo': { icon:'💎', title:'تصميم الشعارات والهوية البصرية — 93%', titleEn:'Logo & Brand Identity — 93%',
      text:'مهارة عالية في ابتكار شعارات وهويات بصرية متكاملة تناسب طبيعة كل مشروع وجمهوره المستهدف.',
      textEn:'High skill in crafting logos and complete visual identities tailored to each project and its target audience.' },
    'sk-dev': { icon:'💻', title:'تطوير المواقع والتطبيقات — 85%', titleEn:'Web & App Development — 85%',
      text:'خبرة عملية في بناء مواقع وتطبيقات باستخدام HTML/CSS/JavaScript وReact.js وFlutter/Dart.',
      textEn:'Hands-on experience building sites and apps with HTML/CSS/JavaScript, React.js, and Flutter/Dart.' },
    'tool-ps':      { icon:'🖌️', title:'Photoshop', titleEn:'Photoshop',
      text:'أداتي الأساسية لتحرير الصور وتصميم المواد البصرية والمطبوعات بجودة احترافية.',
      textEn:'My core tool for photo editing and designing professional-grade visuals and print materials.' },
    'tool-ai':      { icon:'✏️', title:'Illustrator', titleEn:'Illustrator',
      text:'أستخدمه في تصميم الشعارات والرسومات المتجهة بدقة عالية تناسب جميع المقاسات.',
      textEn:'Used for logos and vector artwork with precision that scales to any size.' },
    'tool-figma':   { icon:'🧩', title:'Figma', titleEn:'Figma',
      text:'الأداة الرئيسية لتصميم واجهات المستخدم والنماذج التفاعلية والتعاون مع الفرق.',
      textEn:'My main tool for UI design, interactive prototypes, and team collaboration.' },
    'tool-ae':      { icon:'🎬', title:'After Effects', titleEn:'After Effects',
      text:'أستخدمه لإضافة الحركة والتأثيرات البصرية للفيديوهات والمحتوى الترويجي.',
      textEn:'Used to add motion and visual effects to videos and promotional content.' },
    'tool-html':    { icon:'🌐', title:'HTML5 / CSS3', titleEn:'HTML5 / CSS3',
      text:'أساس بناء أي موقع — أستخدمهم لإنشاء هياكل وتصاميم نظيفة ومتجاوبة بالكامل.',
      textEn:'The foundation of every site I build — clean, fully responsive structures and layouts.' },
    'tool-js':      { icon:'⚡', title:'JavaScript (ES6+)', titleEn:'JavaScript (ES6+)',
      text:'أستخدمها لإضافة التفاعلية والديناميكية للمواقع، من الأنيميشن إلى التحقق من البيانات.',
      textEn:'Used to add interactivity and dynamics to sites — from animation to data validation.' },
    'tool-react':   { icon:'⚛️', title:'React.js', titleEn:'React.js',
      text:'مكتبة أساسية في بناء واجهات تطبيقات الويب الحديثة بشكل منظم وقابل لإعادة الاستخدام.',
      textEn:'A core library for building modern, well-structured, reusable web interfaces.' },
    'tool-flutter': { icon:'📲', title:'Flutter / Dart', titleEn:'Flutter / Dart',
      text:'أستخدمها لبناء تطبيقات موبايل تعمل على Android وiOS من قاعدة كود واحدة.',
      textEn:'Used to build mobile apps for Android and iOS from a single codebase.' },
    'test-1': { icon:'⭐', title:'سارة محمد', titleEn:'Sarah Mohamed',
      text:'تعامل احترافي والتزام بالمواعيد، التصميم اللي استلمته كان فوق توقعاتي تمامًا. أنصح بالتعامل مع أحمد بشدة.',
      textEn:'Very professional with great commitment to deadlines. The design I received completely exceeded my expectations. Highly recommend working with Ahmed.' },
    'test-2': { icon:'⭐', title:'يوسف عبدالله', titleEn:'Youssef Abdullah',
      text:'أحمد فهم احتياجات المشروع بسرعة وقدّم حلول تصميم وتطوير ممتازة من أول مرة. الشغل كان نظيف ومحترم.',
      textEn:'Ahmed quickly grasped the project requirements and delivered excellent design and development solutions on the first try. Clean, professional work.' },
    'test-3': { icon:'⭐', title:'منى الحسيني', titleEn:'Mona Al-Husseini',
      text:'هوية بصرية رائعة وتواصل واضح طول فترة العمل. شعار المحل بقى أحسن بكتير مما كنت أتخيل، شكرًا جزيلًا!',
      textEn:'A wonderful brand identity and clear communication throughout. The shop logo turned out much better than I imagined — thank you so much!' }
  };

  const overlay  = document.getElementById('modalOverlay');
  const mIcon    = document.getElementById('modalIcon');
  const mTitle   = document.getElementById('modalTitle');
  const mText    = document.getElementById('modalText');
  const mCtaWrap = document.getElementById('modalCtaWrap');
  let lastFocused = null;

  function openModal(key, triggerEl) {
    const data = modalData[key];
    if (!data) return;
    lastFocused = triggerEl || document.activeElement;
    const isEn = document.documentElement.lang === 'en';

    mIcon.textContent  = data.icon;
    mTitle.textContent = isEn ? data.titleEn : data.title;
    mText.textContent  = isEn ? data.textEn  : data.text;
    mCtaWrap.innerHTML = `<a href="#contact" class="modal-cta" id="modalContactBtn"><span class="btn-icon" aria-hidden="true">✉️</span> ${isEn ? 'Contact me' : 'تواصل معي'}</a>`;

    overlay.classList.add('show');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    document.getElementById('modalContactBtn').addEventListener('click', e => {
      e.preventDefault();
      closeModal();
      setTimeout(() => {
        document.getElementById('contact').scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start'
        });
      }, 200);
    });

    document.getElementById('modalClose').focus();
  }

  function closeModal() {
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  document.querySelectorAll('[data-modal]').forEach(node => {
    node.addEventListener('click', () => openModal(node.getAttribute('data-modal'), node));
    if (node.getAttribute('role') === 'button') {
      node.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(node.getAttribute('data-modal'), node);
        }
      });
    }
  });

  document.getElementById('modalClose').addEventListener('click', closeModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('show')) closeModal();
  });
})();

/* ══ lang.js — تبديل اللغة عربي/إنجليزي ══ */
(function () {
  const root = document.documentElement;
  const btn  = document.getElementById('langToggle');
  if (!btn) return;

  function applyLang(lang) {
    root.lang = lang;
    root.dir  = lang === 'en' ? 'ltr' : 'rtl';

    /* نص عادي */
    document.querySelectorAll('[data-ar][data-en]').forEach(el => {
      el.textContent = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-ar');
    });
    /* placeholders */
    document.querySelectorAll('[data-ar-ph][data-en-ph]').forEach(el => {
      el.setAttribute('placeholder', lang === 'en' ? el.getAttribute('data-en-ph') : el.getAttribute('data-ar-ph'));
    });
    /* زر تبديل اللغة نفسه يعرض اللغة اللي هينقلك لها */
    btn.textContent = lang === 'en' ? 'AR' : 'EN';
    try { localStorage.setItem('site-lang', lang); } catch (e) {}
  }

  /* قرأ التفضيل المحفوظ */
  let current = 'ar';
  try { current = localStorage.getItem('site-lang') || 'ar'; } catch (e) {}
  if (current === 'en') applyLang('en');

  btn.addEventListener('click', () => {
    current = current === 'ar' ? 'en' : 'ar';
    applyLang(current);
  });
})();

/* ══ theme.js — تبديل الوضع الليلي/النهاري ══ */
(function () {
  const root = document.documentElement;
  const btn  = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  if (!btn) return;

  function applyTheme(theme) {
    if (theme === 'light') {
      root.setAttribute('data-theme', 'light');
      if (icon) icon.textContent = '☀️';
      btn.setAttribute('aria-pressed', 'true');
    } else {
      root.removeAttribute('data-theme');
      if (icon) icon.textContent = '🌙';
      btn.setAttribute('aria-pressed', 'false');
    }
    try { localStorage.setItem('site-theme', theme); } catch (e) {}
  }

  /* القيمة الأولية اتحطت بالفعل قبل تحميل الصفحة (سكريبت مضاد للوميض في head)،
     هنا فقط بنزامن الأيقونة وحالة الزرار مع القيمة الفعلية الحالية. */
  let current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  applyTheme(current);

  btn.addEventListener('click', () => {
    current = current === 'dark' ? 'light' : 'dark';
    applyTheme(current);
  });
})();

/* ══ form.js — نموذج التواصل ══
   ملاحظة: النموذج حاليًا يفتح بريد المستخدم عبر mailto كحل بسيط بدون باكند.
   لتفعيل إرسال فعلي من المتصفح مباشرة بدون سيرفر خاص بك، يمكن ربط action
   بخدمة مجانية زي Formspree أو Web3Forms (غيّر FORM_ENDPOINT بالرابط بتاعك). */
(function () {
  const FORM_ENDPOINT = ''; // مثال: 'https://formspree.io/f/xxxxxx'

  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;
  const statusEl = document.getElementById('formStatus');

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = contactForm.elements['name'].value.trim();
    const email = contactForm.elements['email'].value.trim();
    const message = contactForm.elements['message'].value.trim();
    const isEn = document.documentElement.lang === 'en';

    if (!name || !email || !message) {
      statusEl.textContent = isEn ? 'Please fill in all fields.' : 'من فضلك املأ جميع الحقول.';
      statusEl.className = 'form-status error';
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      statusEl.textContent = isEn ? 'Please enter a valid email.' : 'من فضلك أدخل بريد إلكتروني صحيح.';
      statusEl.className = 'form-status error';
      return;
    }

    if (FORM_ENDPOINT) {
      try {
        statusEl.textContent = isEn ? 'Sending...' : 'جاري الإرسال...';
        statusEl.className = 'form-status';
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: new FormData(contactForm)
        });
        if (res.ok) {
          statusEl.textContent = isEn ? 'Message sent successfully!' : 'تم إرسال رسالتك بنجاح!';
          statusEl.className = 'form-status success';
          contactForm.reset();
        } else {
          throw new Error('Request failed');
        }
      } catch (err) {
        statusEl.textContent = isEn ? 'Something went wrong, please try again.' : 'حدث خطأ، حاول مرة أخرى.';
        statusEl.className = 'form-status error';
      }
    } else {
      // Fallback: لا يوجد endpoint مفعّل بعد، نفتح برنامج البريد مباشرة
      const subject = encodeURIComponent(`رسالة جديدة من ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:gggjgggj86@gmail.com?subject=${subject}&body=${body}`;
      statusEl.textContent = isEn ? 'Opening your email app...' : 'جاري فتح تطبيق البريد...';
      statusEl.className = 'form-status success';
    }
  });
})();

/* ══ enhance.js — بروجريس بار، ريفيل عند التمرير، عداد الأرقام،
   تعبئة أشرطة المهارات، بريق يتبع الماوس، ميل خفيف لكروت المشاريع، زر الرجوع لأعلى ══ */
(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- شريط تقدّم القراءة ---- */
  const progressBar = document.getElementById('scrollProgressBar');
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ---- زرار الرجوع لأعلى + زرار النزول لآخر الصفحة ----
     الاتنين ظاهرين طول الوقت جنب بعض (مش بيتحكم فيهم السكرول)، كل واحد بس بيوديك
     لأول الصفحة أو لآخرها لما تدوس عليه. */
  const backToTop      = document.getElementById('backToTop');
  const scrollToBottom = document.getElementById('scrollToBottom');

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }
  if (scrollToBottom) {
    scrollToBottom.addEventListener('click', () => {
      const docHeight = document.documentElement.scrollHeight;
      window.scrollTo({ top: docHeight, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---- ظهور تدريجي للسكاشن والكروت عند التمرير ---- */
  const revealTargets = document.querySelectorAll(
    '.sec-head, .srv, .proj, .tcard, .stat, .skills > div, .tool, .contact-form-wrap, .contact-card'
  );
  if (prefersReducedMotion) {
    revealTargets.forEach(el => el.classList.add('reveal', 'show'));
  } else if ('IntersectionObserver' in window) {
    // كل عنصر بياخد تأخير بسيط مختلف (0, 65, 130... مللي ثانية) عشان العناصر تظهر
    // واحد ورا التاني بدل ما تظهر كلها مرة واحدة — بنستخدم i % 6 عشان التأخير
    // يفضل صغير حتى لو فيه عناصر كتير قوي (مايوصلش لثواني طويلة)
    revealTargets.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = (i % 6) * 65 + 'ms';
    });
    // threshold: 0.15 يعني "لما 15% من العنصر يبان في الشاشة فعّل الأنيميشن"
    // rootMargin بالسالب يخلي التفعيل يحصل قبل ما العنصر يوصل لحافة الشاشة تمامًا بشوية
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          obs.unobserve(entry.target); // مرة واحدة بس، مش محتاجين نراقبه تاني بعد ما ظهر
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealTargets.forEach(el => revealObserver.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('reveal', 'show'));
  }

  /* ---- عداد الأرقام المتحرك للإحصائيات (30+, 20+, 2+) ---- */
  function animateCount(el) {
    const target = parseInt(el.getAttribute('data-count'), 10); // الرقم النهائي، مثلاً 30
    const suffix = el.getAttribute('data-suffix') || '';        // اللاحقة، مثلاً "+"
    if (isNaN(target)) return;
    if (prefersReducedMotion) { el.textContent = target + suffix; return; }
    const duration = 1400; // مدة العد بالمللي ثانية (1.4 ثانية)
    const startTime = performance.now();
    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1); // نسبة الوقت اللي عدى (0 إلى 1)
      // easing تكعيبي (cubic ease-out): العد بيبدأ سريع وبيهدى لحد ما يوصل للرقم النهائي،
      // ده بيدي إحساس طبيعي أحسن من عدّ بسرعة ثابتة طول الوقت
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(eased * target);
      el.textContent = val + suffix;
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target + suffix; // تأكيد إن الرقم النهائي يظهر بالظبط زي ما هو
    }
    requestAnimationFrame(tick);
  }
  const statNums = document.querySelectorAll('.stat-num[data-count]');
  if ('IntersectionObserver' in window) {
    const statObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    statNums.forEach(el => statObserver.observe(el));
  } else {
    statNums.forEach(animateCount);
  }

  /* ---- تعبئة أشرطة المهارات عند ظهورها ---- */
  const skillBars = document.querySelectorAll('.sk-bar');
  skillBars.forEach(bar => {
    // بنقرأ النسبة الأصلية المكتوبة في الـ HTML (مثلاً "95%") قبل ما نصفّرها،
    // ونحفظها في متغيّر CSS مخصص (--target-width) عشان الـ CSS يقدر يوصلها بعدين
    const target = bar.style.width || '0%';
    bar.style.setProperty('--target-width', target);
    bar.style.width = ''; // نسيب الـ CSS تتحكم فيها بداية من صفر (شوف .sk-bar في style.css)
  });
  if ('IntersectionObserver' in window) {
    const skillObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // إضافة كلاس filled بس هي اللي بتخلي الشريط يتحرك من 0 للنسبة الحقيقية
          entry.target.classList.add('filled');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    skillBars.forEach(bar => skillObserver.observe(bar));
  } else {
    skillBars.forEach(bar => bar.classList.add('filled'));
  }

  /* ---- فلتر تصنيف المشاريع في قسم البورتفوليو ---- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projCards   = document.querySelectorAll('.proj[data-category]');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      // تحديث شكل الزرار النشط (active) + aria-selected لقارئ الشاشة
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // إظهار الكروت المطابقة للفلتر بس، وإخفاء الباقي
      projCards.forEach(card => {
        const matches = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('filtered-out', !matches);
      });
    });
  });

  /* ---- بريق يتبع الماوس + ميل خفيف لكروت المشاريع (أجهزة الماوس فقط) ---- */
  if (!prefersReducedMotion && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    // بنضيف عنصر .card-spot جوه كل كارت — ده اللي هيرسم دايرة الضوء (مُعرّف شكله في style.css)
    const spotSelectors = '.srv, .proj, .tcard, .contact-card, .stat';
    document.querySelectorAll(spotSelectors).forEach(card => {
      const spot = document.createElement('div');
      spot.className = 'card-spot';
      card.appendChild(spot);
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        // بنحسب مكان الماوس نسبةً لحدود الكارت نفسه (مش الصفحة كلها)
        // وبنحطه في متغيّرات CSS عشان الـ radial-gradient يستخدمها كنقطة مركز
        card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
      });
    });

    // ميل ثلاثي الأبعاد خفيف لكروت المشاريع بس (تأثير "tilt" بيتبع حركة الماوس)
    document.querySelectorAll('.proj').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        // px, py بيتراوحوا بين -0.5 و 0.5: يعني لو الماوس في نص الكارت القيمة = 0 (مفيش ميل)
        // ولو في أقصى يمين/شمال أو فوق/تحت القيمة = ±0.5 (أقصى ميل)
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        // rotateX بتتحسب من py (الحركة الرأسية) وrotateY من px (الحركة الأفقية)
        // الإشارة السالبة قدام py عشان الميل يكون في الاتجاه الطبيعي (زي إنك بتمسك ورقة حقيقية)
        card.style.transform = `translateY(-6px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        // لما الماوس يخرج من الكارت، نرجّعه لوضعه الطبيعي (والـ CSS transition بتخلي الرجوع ناعم)
        card.style.transform = '';
      });
    });
  }
})();
