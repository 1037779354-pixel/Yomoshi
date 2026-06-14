/* ============================================================
   Yomoshi App - Client-side Application Logic
   ============================================================ */

// ---- Navigation ----
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initLandingAnimations();
  initFaqToggle();
  initAppRouting();
  initTrendScanner();
  initScriptStudio();
  initVisualStudio();
  initContentCalendar();
  initAuthModal();
  initMobileSidebar();
});

function initNavigation() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });
}

function initLandingAnimations() {
  // Animate stats numbers on scroll
  const stats = document.querySelectorAll('.hero-stat-number');
  if (!stats.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateNumber(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  stats.forEach(stat => observer.observe(stat));
}

function animateNumber(el) {
  const text = el.textContent;
  const num = parseInt(text.replace(/[^0-9]/g, ''));
  if (isNaN(num)) return;

  el.textContent = '0+';
  const duration = 1500;
  const start = Date.now();

  function update() {
    const elapsed = Date.now() - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * num);
    el.textContent = current + '+';
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  requestAnimationFrame(update);
}

// ---- FAQ Toggle ----
function initFaqToggle() {
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) {
        item.classList.add('open');
      }
    });
  });
}

// ============================================================
// APP SPA ROUTING
// ============================================================

let currentAppPage = 'dashboard';

function initAppRouting() {
  // Only run on app page
  if (!document.querySelector('.app-layout')) return;

  // Set initial active page
  showAppPage('dashboard');

  // Sidebar clicks
  document.querySelectorAll('.sidebar-nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const page = item.dataset.page;
      if (page) {
        showAppPage(page);
        // Update active state
        document.querySelectorAll('.sidebar-nav-item').forEach(n => n.classList.remove('active'));
        item.classList.add('active');
        // Close mobile sidebar if open
        document.querySelector('.sidebar')?.classList.remove('open');
      }
    });
  });
}

function showAppPage(pageId) {
  const pages = document.querySelectorAll('.app-page');
  pages.forEach(p => p.classList.remove('active'));
  const target = document.getElementById(`page-${pageId}`);
  if (target) {
    target.classList.add('active');
    currentAppPage = pageId;
  }
}

// ---- Mobile Sidebar ----
function initMobileSidebar() {
  const toggle = document.querySelector('.sidebar-toggle');
  if (!toggle) return;
  toggle.addEventListener('click', () => {
    document.querySelector('.sidebar')?.classList.toggle('open');
  });
}

// ---- Auth Modal ----
function initAuthModal() {
  const modal = document.getElementById('auth-modal');
  if (!modal) return;

  // Open modal on "开始使用" or "Get Started" buttons
  document.querySelectorAll('[data-open-auth]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('open');
    });
  });

  // Close on backdrop click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('open');
    }
  });

  // Tab switching
  const tabs = modal.querySelectorAll('.auth-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const forms = modal.querySelectorAll('.auth-form');
      forms.forEach(f => f.classList.remove('active'));
      const targetForm = modal.querySelector(`.auth-form-${tab.dataset.tab}`);
      if (targetForm) targetForm.classList.add('active');
    });
  });

  // Form submit simulation
  modal.querySelectorAll('.auth-form form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      modal.classList.remove('open');
      showToast('🎉 注册成功！欢迎使用 Yomoshi', 'success');
    });
  });
}

// ============================================================
// TREND SCANNER
// ============================================================

function initTrendScanner() {
  const form = document.getElementById('trend-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('textarea');
    const topic = input.value.trim();
    if (!topic) return;

    const resultDiv = document.getElementById('trend-result');
    const contentDiv = resultDiv.querySelector('.result-content');
    const btn = form.querySelector('button[type="submit"]');

    // Show loading
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> 分析中...';
    resultDiv.classList.remove('show');

    // Simulate API call
    setTimeout(() => {
      const analysis = generateTrendAnalysis(topic);
      contentDiv.innerHTML = analysis;
      resultDiv.classList.add('show');
      btn.disabled = false;
      btn.innerHTML = '🔍 分析趋势';
      showToast('✅ 趋势分析完成', 'success');
    }, 1500);
  });
}

function generateTrendAnalysis(topic) {
  const templates = [
    {
      type: '情感共鸣型',
      hook: '以第一人称讲述一个反常识的个人故事',
      structure: '悬念铺垫 → 情绪反转 → 金句收尾',
      adaptation: '保留情感曲线，将文化背景替换为普世场景（家庭、成长、爱情）',
      animeStyle: '吉卜力风格，暖色调，柔光处理',
      virality: '⭐ 8.5/10 — 强共鸣，高分享率',
      tips: '开头3秒用"你绝对想不到…"类悬念句式'
    },
    {
      type: '干货教程型',
      hook: '直击痛点：你是不是也…',
      structure: '问题定义 → 解决方案 → 效果展示',
      adaptation: '将中文互联网特有工具/平台替换为国际通用替代品',
      animeStyle: '赛博朋克/扁平风格，信息图式呈现',
      virality: '⭐ 7.8/10 — 长尾搜索流量稳定',
      tips: '在描述中嵌入3-4个SEO关键词'
    },
    {
      type: '冷知识/猎奇型',
      hook: '你知道吗？[反常识事实]',
      structure: '惊人事实 → 层层揭秘 → 颠覆认知',
      adaptation: '替换本地化案例为国际读者也能理解的文化参照',
      animeStyle: '暗黑奇幻风格，强对比光影',
      virality: '⭐ 9.0/10 — 极易上热门推荐',
      tips: '开头直接抛出数据冲击，用"震惊"情绪抓住注意力'
    },
    {
      type: '对比评测型',
      hook: '千万别买XX，除非你先看完这个',
      structure: '背景介绍 → 横向对比 → 结论推荐',
      adaptation: '对比标的替换为海外主流品牌/产品',
      animeStyle: '清晰的信息卡牌风格，分屏对比',
      virality: '⭐ 7.5/10 — 搜索流量+购买意图强',
      tips: '明确"省钱/避坑"价值点'
    }
  ];

  const t = templates[Math.floor(Math.random() * templates.length)];

  return `
    <div style="margin-bottom:16px">
      <span class="tag tag-purple">${t.type}</span>
      <span class="tag tag-cyan">适配难度：低</span>
      <span class="tag tag-emerald">${t.virality}</span>
    </div>
    <div style="margin-bottom:12px">
      <strong style="color:var(--text-primary)">📌 选题：</strong>${topic}
    </div>
    <div style="margin-bottom:12px">
      <strong style="color:var(--text-primary)">🎣 推荐钩子：</strong>
      <span class="highlight-text">${t.hook}</span>
    </div>
    <div style="margin-bottom:12px">
      <strong style="color:var(--text-primary)">📐 内容结构：</strong>${t.structure}
    </div>
    <div style="margin-bottom:12px">
      <strong style="color:var(--text-primary)">🌏 出海改编建议：</strong>${t.adaptation}
    </div>
    <div style="margin-bottom:12px">
      <strong style="color:var(--text-primary)">🎨 推荐动漫风格：</strong>${t.animeStyle}
    </div>
    <div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border)">
      <strong style="color:var(--text-primary)">💡 创作建议：</strong>${t.tips}
    </div>
  `;
}

// ============================================================
// SCRIPT STUDIO
// ============================================================

function initScriptStudio() {
  const form = document.getElementById('script-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('textarea');
    const text = input.value.trim();
    const length = form.querySelector('select')?.value || 'short';
    if (!text) return;

    const resultDiv = document.getElementById('script-result');
    const contentDiv = resultDiv.querySelector('.result-content');
    const btn = form.querySelector('button[type="submit"]');

    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> 生成中...';
    resultDiv.classList.remove('show');

    setTimeout(() => {
      const script = generateScript(text, length);
      contentDiv.innerHTML = script;
      resultDiv.classList.add('show');
      btn.disabled = false;
      btn.innerHTML = '✨ 生成脚本';
      showToast('📝 脚本生成完成', 'success');
    }, 2000);
  });
}

function generateScript(idea, length) {
  const durations = { short: '15-30秒', medium: '30-60秒', long: '60-90秒' };
  const duration = durations[length] || '30-60秒';

  return `
    <div style="margin-bottom:16px;color:var(--text-primary)">
      <strong>⏱️ 预估时长：</strong>${duration}
    </div>

    <div style="margin-bottom:20px">
      <div style="font-size:13px;font-weight:600;color:var(--cyber-light);margin-bottom:8px">🎬 HOOK（0-3s）</div>
      <div style="background:var(--bg-card);padding:12px;border-radius:8px;border-left:3px solid var(--cyber);font-size:14px;line-height:1.7">
        [Fade in: close-up, soft warm lighting]<br>
        <strong>Narrator:</strong> "You think you know [surprising fact]? Well, everything you've been told is only half the story."
      </div>
    </div>

    <div style="margin-bottom:20px">
      <div style="font-size:13px;font-weight:600;color:var(--accent-light);margin-bottom:8px">📖 BODY（3-${length === 'short' ? '25' : length === 'medium' ? '55' : '85'}s）</div>
      <div style="background:var(--bg-card);padding:12px;border-radius:8px;border-left:3px solid var(--accent);font-size:14px;line-height:1.7">
        [Scene transition: anime character in daily life setting]<br>
        <strong>Narrator:</strong> "Here's what actually happened. It started when [protagonist] discovered [key plot point]. At first, it seemed like [normal explanation]. But then..."<br><br>
        [Montage: 3-4 quick cuts showing progression]<br>
        <strong>Narrator:</strong> "[Detail 1]... [Detail 2]... and then came the twist that changed everything."
      </div>
    </div>

    <div style="margin-bottom:20px">
      <div style="font-size:13px;font-weight:600;color:var(--warning);margin-bottom:8px">💥 CLIFFHANGER / CTA（最后3s）</div>
      <div style="background:var(--bg-card);padding:12px;border-radius:8px;border-left:3px solid var(--warning);font-size:14px;line-height:1.7">
        [Screen slowly zooms in on character's shocked expression]<br>
        <strong>Narrator:</strong> "And that's when [bombshell reveal]. Follow for part two—you won't believe what happens next."
      </div>
    </div>

    <div style="margin-top:16px;padding:16px;background:rgba(139,92,246,0.08);border-radius:8px;font-size:13px;color:var(--text-secondary)">
      <strong style="color:var(--accent-light)">🎯 SEO 标签：</strong><br>
      <span class="tag tag-purple">#storytime</span>
      <span class="tag tag-cyan">#animetelling</span>
      <span class="tag tag-orange">#mindblown</span>
      <span class="tag tag-emerald">#viralstory</span>
      <span class="tag tag-purple">#animation</span>
    </div>
  `;
}

// ============================================================
// VISUAL STUDIO
// ============================================================

const sceneIdeas = [
  {
    scene: '清晨的东京街头，主角在便利店门口撞见一个穿和服的陌生女子',
    style: '新海诚风格 — 高饱和蓝天，逆光，镜头光晕',
    mood: '梦幻、略带忧伤',
    palette: ['#87CEEB', '#FFD700', '#FF69B4', '#FFFFFF'],
    camera: '低角度仰拍，逆光剪影'
  },
  {
    scene: '未来城市夜景，霓虹灯下的雨街，主角撑伞站在天桥上',
    style: '赛博朋克风格 — 紫粉色调，霓虹反射，雨滴光效',
    mood: '孤独、科技感、赛博浪漫',
    palette: ['#FF1493', '#00FFFF', '#8A2BE2', '#2F2F4F'],
    camera: '俯拍，雨滴落在镜头上的效果'
  },
  {
    scene: '神秘森林中的古老神社，阳光穿过树叶洒落',
    style: '吉卜力风格 — 温暖柔光，手绘质感，丰富绿植细节',
    mood: '宁静、神秘、治愈',
    palette: ['#228B22', '#8FBC8F', '#F0E68C', '#DEB887'],
    camera: '广角镜头，从树叶间隙仰拍阳光'
  },
  {
    scene: '主角在漫画工作室熬夜，桌上堆满草稿和空咖啡杯',
    style: '写实动画风 — 暖色台灯，杂乱但有温度的工作台',
    mood: '奋斗、疲惫中带着激情',
    palette: ['#FF8C00', '#8B4513', '#F5DEB3', '#2F4F4F'],
    camera: '过肩镜头，聚焦在画板上的半成品'
  }
];

function initVisualStudio() {
  const form = document.getElementById('visual-form');
  if (!form) return;

  // Show random scene ideas
  const ideaContainer = document.getElementById('scene-ideas');
  if (ideaContainer) {
    const shuffled = [...sceneIdeas].sort(() => Math.random() - 0.5).slice(0, 2);
    ideaContainer.innerHTML = shuffled.map(s => `
      <div class="template-card" onclick="fillScene('${s.scene.replace(/'/g, "\\'")}')">
        <div style="display:flex;gap:8px;margin-bottom:8px;flex-wrap:wrap">
          ${s.palette.slice(0, 3).map(c => `<span style="width:20px;height:20px;border-radius:4px;background:${c};border:1px solid rgba(255,255,255,0.1)"></span>`).join('')}
        </div>
        <p style="font-size:13px;line-height:1.6">${s.scene}</p>
      </div>
    `).join('');
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('textarea');
    const scene = input.value.trim();
    if (!scene) return;

    const resultDiv = document.getElementById('visual-result');
    const contentDiv = resultDiv.querySelector('.result-content');
    const btn = form.querySelector('button[type="submit"]');

    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> 生成中...';
    resultDiv.classList.remove('show');

    setTimeout(() => {
      const board = generateStoryboard(scene);
      contentDiv.innerHTML = board;
      resultDiv.classList.add('show');
      btn.disabled = false;
      btn.innerHTML = '🎨 生成分镜';
      showToast('🎬 分镜生成完成', 'success');
    }, 1800);
  });
}

function fillScene(scene) {
  const input = document.querySelector('#visual-form textarea');
  if (input) {
    input.value = scene;
    input.focus();
  }
}

function generateStoryboard(scene) {
  const match = sceneIdeas.find(s => s.scene === scene);
  const style = match || sceneIdeas[Math.floor(Math.random() * sceneIdeas.length)];

  return `
    <div style="margin-bottom:16px">
      <div style="font-size:13px;font-weight:600;color:var(--cyber-light);margin-bottom:8px">🎨 推荐美术风格</div>
      <div style="background:var(--bg-card);padding:12px;border-radius:8px">
        <strong>风格：</strong>${style.style}<br>
        <strong>情绪基调：</strong>${style.mood}<br>
        <strong>镜头建议：</strong>${style.camera}
      </div>
    </div>

    <div style="margin-bottom:16px">
      <div style="font-size:13px;font-weight:600;color:var(--accent-light);margin-bottom:8px">🎨 配色方案</div>
      <div style="display:flex;gap:8px;margin-bottom:8px">
        ${style.palette.map(c => `
          <div style="text-align:center">
            <div style="width:48px;height:48px;border-radius:8px;background:${c};border:1px solid rgba(255,255,255,0.1);margin-bottom:4px"></div>
            <span style="font-size:11px;color:var(--text-muted)">${c}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div style="margin-bottom:16px">
      <div style="font-size:13px;font-weight:600;color:var(--warning);margin-bottom:8px">📐 分镜脚本</div>
      <div style="background:var(--bg-card);padding:12px;border-radius:8px;font-size:14px;line-height:1.8">
        <strong>Cut 1 - Establishing Shot (2s)</strong><br>
        ${style.camera}. ${style.mood}的氛围铺垫。<br><br>
        <strong>Cut 2 - Character Intro (3s)</strong><br>
        主角进入画面，保持画面中心构图，背景虚化突出人物。<br><br>
        <strong>Cut 3 - Interaction (4s)</strong><br>
        中景对话/互动，加入微表情特写增加情感张力。<br><br>
        <strong>Cut 4 - Climax (3s)</strong><br>
        关键情节转折，快速变焦 + 背景爆炸式色彩变化。<br><br>
        <strong>Cut 5 - Closing Shot (2s)</strong><br>
        长镜头拉伸，渐隐到黑，留白彩蛋。
      </div>
    </div>

    <div style="margin-top:12px">
      <div style="font-size:13px;font-weight:600;color:var(--success);margin-bottom:8px">🛠️ AI 工具推荐</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <span class="tag tag-cyan">Midjourney v6 — 角色设计</span>
        <span class="tag tag-purple">DALL-E 3 — 场景渲染</span>
        <span class="tag tag-emerald">Runway Gen-3 — 动态化</span>
        <span class="tag tag-orange">CapCut — 剪辑成片</span>
      </div>
    </div>
  `;
}

// ============================================================
// CONTENT CALENDAR
// ============================================================

function initContentCalendar() {
  const container = document.getElementById('calendar-view');
  if (!container) return;

  const now = new Date();
  renderCalendar(now.getFullYear(), now.getMonth(), container);
}

function renderCalendar(year, month, container) {
  const months = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
  const days = ['日', '一', '二', '三', '四', '五', '六'];

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrev = new Date(year, month, 0).getDate();

  // Mock posts on random days
  const posts = new Set();
  for (let i = 0; i < 3; i++) {
    posts.add(Math.floor(Math.random() * daysInMonth) + 1);
  }

  let html = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
      <button class="btn btn-secondary btn-sm" onclick="navigateCalendar(-1)">← 上月</button>
      <h3 style="font-size:18px;font-weight:700">${year}年 ${months[month]}</h3>
      <button class="btn btn-secondary btn-sm" onclick="navigateCalendar(1)">下月 →</button>
    </div>
    <div class="calendar-grid">
  `;

  // Day headers
  days.forEach(d => {
    html += `<div class="calendar-header">${d}</div>`;
  });

  // Previous month's days
  const prevMonth = month === 0 ? 11 : month - 1;
  const prevYear = month === 0 ? year - 1 : year;
  for (let i = firstDay - 1; i >= 0; i--) {
    html += `<div class="calendar-day other-month">${daysInPrev - i}</div>`;
  }

  // Current month
  const today = new Date();
  for (let i = 1; i <= daysInMonth; i++) {
    const isToday = i === today.getDate() && month === today.getMonth() && year === today.getFullYear();
    const hasPost = posts.has(i);
    const dayClass = `calendar-day${isToday ? ' today' : ''}${hasPost ? ' has-post' : ''}`;
    html += `<div class="${dayClass}">${i}</div>`;
  }

  // Next month's days
  const remaining = 7 - ((firstDay + daysInMonth) % 7 || 7);
  for (let i = 1; i <= remaining; i++) {
    html += `<div class="calendar-day other-month">${i}</div>`;
  }

  html += '</div>';

  container.innerHTML = html;
  container.dataset.year = year;
  container.dataset.month = month;
}

function navigateCalendar(direction) {
  const container = document.getElementById('calendar-view');
  if (!container) return;
  let year = parseInt(container.dataset.year);
  let month = parseInt(container.dataset.month);
  month += direction;
  if (month < 0) { month = 11; year--; }
  if (month > 11) { month = 0; year++; }
  renderCalendar(year, month, container);
}

// ============================================================
// TOAST NOTIFICATIONS
// ============================================================

function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icons = { success: '✓', error: '✗', info: 'ℹ' };
  toast.innerHTML = `
    <span class="toast-icon" style="color:${type === 'success' ? 'var(--success)' : type === 'error' ? 'var(--danger)' : 'var(--cyber)'}">${icons[type] || 'ℹ'}</span>
    <span>${message}</span>
  `;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ---- Expose globals for inline onclick ----
window.fillScene = fillScene;
window.navigateCalendar = navigateCalendar;
window.showToast = showToast;

// ---- Fill Trend from tag click ----
function fillTrend(text) {
  const input = document.querySelector('#trend-form textarea');
  if (input) {
    input.value = text;
    const form = document.getElementById('trend-form');
    if (form) {
      const event = new Event('submit', { cancelable: true });
      form.dispatchEvent(event);
    }
  }
}
window.fillTrend = fillTrend;
