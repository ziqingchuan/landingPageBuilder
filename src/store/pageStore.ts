import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import type { PageConfig, PageModule, ModuleEvent, ModuleStyle } from '../types';

interface PageStore {
  pageConfig: PageConfig;
  selectedModuleId: string | null;
  
  // 页面级别操作
  setPageTitle: (title: string) => void;
  setPageDescription: (description: string) => void;
  updateGlobalStyle: (style: Partial<PageConfig['globalStyle']>) => void;
  
  // 模块级别操作
  addModule: (type: PageModule['type'], description?: string) => void;
  removeModule: (id: string) => void;
  updateModule: (id: string, updates: Partial<PageModule>) => void;
  reorderModules: (startIndex: number, endIndex: number) => void;
  selectModule: (id: string | null) => void;
  
  // 事件操作
  addEvent: (moduleId: string, event: Omit<ModuleEvent, 'id'>) => void;
  removeEvent: (moduleId: string, eventId: string) => void;
  updateEvent: (moduleId: string, eventId: string, updates: Partial<ModuleEvent>) => void;
  
  // 样式操作
  updateModuleStyle: (moduleId: string, style: Partial<ModuleStyle>) => void;
  
  // AI 生成（模拟）
  generateModuleWithAI: (moduleId: string, description: string) => void;
  
  // 导出
  exportCode: () => { html: string; css: string; js: string };
}

// 默认模块模板
const defaultTemplates: Record<PageModule['type'], { name: string; html: string; css: string }> = {
  hero: {
    name: 'Hero 横幅',
    html: `
      <section class="hero-section">
        <div class="hero-content">
          <h1 class="hero-title">欢迎来到我们的活动</h1>
          <p class="hero-subtitle">这是一个令人兴奋的活动，立即参与吧！</p>
          <button class="hero-cta">立即参与</button>
        </div>
      </section>
    `,
    css: `
      .hero-section {
        min-height: 500px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        text-align: center;
        padding: 60px 20px;
      }
      .hero-content { max-width: 800px; }
      .hero-title { font-size: 48px; font-weight: bold; margin-bottom: 20px; }
      .hero-subtitle { font-size: 20px; margin-bottom: 30px; opacity: 0.9; }
      .hero-cta {
        background: #fff;
        color: #667eea;
        border: none;
        padding: 15px 40px;
        font-size: 18px;
        font-weight: bold;
        border-radius: 30px;
        cursor: pointer;
        transition: transform 0.2s;
      }
      .hero-cta:hover { transform: translateY(-2px); }
    `
  },
  features: {
    name: '特性展示',
    html: `
      <section class="features-section">
        <h2 class="section-title">活动亮点</h2>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">🎯</div>
            <h3>精准定位</h3>
            <p>精准触达目标用户群体</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">⚡</div>
            <h3>高效转化</h3>
            <p>优化的转化路径设计</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">📊</div>
            <h3>数据分析</h3>
            <p>实时数据监控与分析</p>
          </div>
        </div>
      </section>
    `,
    css: `
      .features-section { padding: 80px 20px; background: #f8fafc; }
      .section-title { text-align: center; font-size: 36px; margin-bottom: 50px; color: #1a202c; }
      .features-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 30px;
        max-width: 1200px;
        margin: 0 auto;
      }
      .feature-card {
        background: white;
        padding: 40px;
        border-radius: 16px;
        text-align: center;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        transition: transform 0.2s;
      }
      .feature-card:hover { transform: translateY(-5px); }
      .feature-icon { font-size: 48px; margin-bottom: 20px; }
      .feature-card h3 { font-size: 24px; margin-bottom: 10px; color: #1a202c; }
      .feature-card p { color: #718096; }
    `
  },
  cta: {
    name: '行动召唤',
    html: `
      <section class="cta-section">
        <div class="cta-content">
          <h2>准备好开始了吗？</h2>
          <p>立即加入我们，开启您的专属体验</p>
          <div class="cta-buttons">
            <button class="btn-primary">免费试用</button>
            <button class="btn-secondary">了解更多</button>
          </div>
        </div>
      </section>
    `,
    css: `
      .cta-section { padding: 100px 20px; background: #1a202c; color: white; text-align: center; }
      .cta-content { max-width: 600px; margin: 0 auto; }
      .cta-section h2 { font-size: 36px; margin-bottom: 20px; }
      .cta-section p { font-size: 18px; margin-bottom: 30px; opacity: 0.9; }
      .cta-buttons { display: flex; gap: 20px; justify-content: center; flex-wrap: wrap; }
      .btn-primary {
        background: #4299e1;
        color: white;
        border: none;
        padding: 15px 40px;
        font-size: 16px;
        font-weight: bold;
        border-radius: 8px;
        cursor: pointer;
      }
      .btn-secondary {
        background: transparent;
        color: white;
        border: 2px solid white;
        padding: 13px 38px;
        font-size: 16px;
        font-weight: bold;
        border-radius: 8px;
        cursor: pointer;
      }
    `
  },
  form: {
    name: '表单',
    html: `
      <section class="form-section">
        <div class="form-container">
          <h2>立即报名</h2>
          <form class="signup-form">
            <div class="form-group">
              <label>姓名</label>
              <input type="text" placeholder="请输入您的姓名" />
            </div>
            <div class="form-group">
              <label>手机号</label>
              <input type="tel" placeholder="请输入您的手机号" />
            </div>
            <div class="form-group">
              <label>邮箱</label>
              <input type="email" placeholder="请输入您的邮箱" />
            </div>
            <button type="submit" class="submit-btn">提交报名</button>
          </form>
        </div>
      </section>
    `,
    css: `
      .form-section { padding: 80px 20px; background: white; }
      .form-container { max-width: 500px; margin: 0 auto; }
      .form-container h2 { text-align: center; font-size: 32px; margin-bottom: 40px; color: #1a202c; }
      .signup-form { display: flex; flex-direction: column; gap: 20px; }
      .form-group { display: flex; flex-direction: column; }
      .form-group label { font-size: 14px; font-weight: 600; margin-bottom: 8px; color: #4a5568; }
      .form-group input {
        padding: 12px 16px;
        border: 2px solid #e2e8f0;
        border-radius: 8px;
        font-size: 16px;
        transition: border-color 0.2s;
      }
      .form-group input:focus { outline: none; border-color: #4299e1; }
      .submit-btn {
        background: #48bb78;
        color: white;
        border: none;
        padding: 15px;
        font-size: 18px;
        font-weight: bold;
        border-radius: 8px;
        cursor: pointer;
        margin-top: 10px;
      }
      .submit-btn:hover { background: #38a169; }
    `
  },
  text: {
    name: '文本内容',
    html: `
      <section class="text-section">
        <div class="text-content">
          <h2>关于活动</h2>
          <p>这是一个精彩的营销活动页面。您可以在这里添加任何您想要展示的内容，包括活动介绍、规则说明、奖品信息等。</p>
          <p>通过简单的拖拽和编辑，您可以快速构建出专业的落地页，无需编写任何代码。</p>
        </div>
      </section>
    `,
    css: `
      .text-section { padding: 60px 20px; max-width: 800px; margin: 0 auto; }
      .text-content h2 { font-size: 28px; margin-bottom: 20px; color: #1a202c; }
      .text-content p { font-size: 16px; line-height: 1.8; color: #4a5568; margin-bottom: 16px; }
    `
  },
  image: {
    name: '图片展示',
    html: `
      <section class="image-section">
        <div class="image-container">
          <img src="https://via.placeholder.com/1200x600/667eea/ffffff?text=活动图片" alt="活动图片" />
          <p class="image-caption">活动精彩瞬间</p>
        </div>
      </section>
    `,
    css: `
      .image-section { padding: 40px 20px; text-align: center; }
      .image-container { max-width: 1200px; margin: 0 auto; }
      .image-container img { width: 100%; height: auto; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
      .image-caption { margin-top: 16px; font-size: 14px; color: #718096; }
    `
  },
  custom: {
    name: '自定义',
    html: `
      <section class="custom-section">
        <div class="custom-content">
          <h2>自定义模块</h2>
          <p>这是一个自定义模块，您可以通过 AI 生成或手动编辑内容。</p>
        </div>
      </section>
    `,
    css: `
      .custom-section { padding: 60px 20px; text-align: center; background: #f7fafc; }
      .custom-content { max-width: 800px; margin: 0 auto; }
      .custom-content h2 { font-size: 28px; margin-bottom: 16px; }
      .custom-content p { font-size: 16px; color: #4a5568; }
    `
  }
};

// AI 生成模拟数据
const aiGeneratedTemplates: Record<string, { html: string; css: string }> = {
  '科技感hero': {
    html: `
      <section class="ai-hero">
        <div class="ai-hero-grid">
          <div class="ai-hero-text">
            <span class="ai-badge">全新发布</span>
            <h1>智能未来，触手可及</h1>
            <p>体验下一代人工智能技术，让创新引领您的业务增长</p>
            <div class="ai-hero-actions">
              <button class="ai-btn-primary">开始体验</button>
              <button class="ai-btn-secondary">观看演示</button>
            </div>
          </div>
          <div class="ai-hero-visual">
            <div class="ai-hero-card">
              <div class="ai-hero-icon">🚀</div>
              <div class="ai-hero-stats">
                <div class="stat"><span>99%</span><label>准确率</label></div>
                <div class="stat"><span>10x</span><label>效率提升</label></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      .ai-hero { background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); color: white; padding: 100px 40px; }
      .ai-hero-grid { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
      .ai-badge { display: inline-block; background: linear-gradient(90deg, #8b5cf6, #ec4899); padding: 6px 16px; border-radius: 20px; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 20px; }
      .ai-hero-text h1 { font-size: 56px; font-weight: 800; line-height: 1.1; margin-bottom: 24px; background: linear-gradient(90deg, #fff, #94a3b8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
      .ai-hero-text p { font-size: 20px; color: #94a3b8; margin-bottom: 32px; line-height: 1.6; }
      .ai-hero-actions { display: flex; gap: 16px; }
      .ai-btn-primary { background: linear-gradient(90deg, #8b5cf6, #ec4899); color: white; border: none; padding: 16px 32px; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; }
      .ai-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(139, 92, 246, 0.4); }
      .ai-btn-secondary { background: transparent; color: white; border: 2px solid rgba(255,255,255,0.2); padding: 14px 30px; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
      .ai-btn-secondary:hover { border-color: white; background: rgba(255,255,255,0.1); }
      .ai-hero-visual { display: flex; justify-content: center; }
      .ai-hero-card { background: rgba(255,255,255,0.05); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.1); border-radius: 24px; padding: 40px; text-align: center; }
      .ai-hero-icon { font-size: 64px; margin-bottom: 30px; }
      .ai-hero-stats { display: flex; gap: 40px; justify-content: center; }
      .ai-hero-stats .stat { text-align: center; }
      .ai-hero-stats .stat span { display: block; font-size: 36px; font-weight: 800; background: linear-gradient(90deg, #8b5cf6, #ec4899); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
      .ai-hero-stats .stat label { font-size: 14px; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px; }
      @media (max-width: 768px) { .ai-hero-grid { grid-template-columns: 1fr; } .ai-hero-text h1 { font-size: 36px; } }
    `
  },
  '卡片式features': {
    html: `
      <section class="ai-features">
        <div class="ai-features-header">
          <span class="ai-section-tag">核心功能</span>
          <h2>为什么选择我们</h2>
          <p>我们提供全方位的解决方案，助力您的业务腾飞</p>
        </div>
        <div class="ai-features-grid">
          <div class="ai-feature-item">
            <div class="ai-feature-icon" style="background: linear-gradient(135deg, #667eea, #764ba2);">⚡</div>
            <h3>极速响应</h3>
            <p>毫秒级响应速度，为用户提供流畅体验</p>
          </div>
          <div class="ai-feature-item">
            <div class="ai-feature-icon" style="background: linear-gradient(135deg, #f093fb, #f5576c);">🔒</div>
            <h3>安全可靠</h3>
            <p>企业级安全防护，保障数据安全</p>
          </div>
          <div class="ai-feature-item">
            <div class="ai-feature-icon" style="background: linear-gradient(135deg, #4facfe, #00f2fe);">📊</div>
            <h3>数据分析</h3>
            <p>深度数据洞察，驱动业务决策</p>
          </div>
          <div class="ai-feature-item">
            <div class="ai-feature-icon" style="background: linear-gradient(135deg, #43e97b, #38f9d7);">🎯</div>
            <h3>精准营销</h3>
            <p>智能推荐算法，提升转化效率</p>
          </div>
        </div>
      </section>
    `,
    css: `
      .ai-features { padding: 100px 40px; background: #fafafa; }
      .ai-features-header { text-align: center; max-width: 600px; margin: 0 auto 60px; }
      .ai-section-tag { display: inline-block; background: #e0e7ff; color: #4f46e5; padding: 6px 16px; border-radius: 20px; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 16px; }
      .ai-features-header h2 { font-size: 40px; font-weight: 800; color: #1a202c; margin-bottom: 16px; }
      .ai-features-header p { font-size: 18px; color: #718096; }
      .ai-features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 30px; max-width: 1200px; margin: 0 auto; }
      .ai-feature-item { background: white; padding: 40px; border-radius: 20px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); transition: transform 0.3s, box-shadow 0.3s; }
      .ai-feature-item:hover { transform: translateY(-8px); box-shadow: 0 12px 40px rgba(0,0,0,0.12); }
      .ai-feature-icon { width: 60px; height: 60px; border-radius: 16px; display: flex; align-items: center; justify-content: center; font-size: 28px; margin-bottom: 24px; color: white; }
      .ai-feature-item h3 { font-size: 20px; font-weight: 700; color: #1a202c; margin-bottom: 12px; }
      .ai-feature-item p { font-size: 15px; color: #718096; line-height: 1.6; }
    `
  }
};

export const usePageStore = create<PageStore>((set, get) => ({
  pageConfig: {
    title: '我的落地页',
    description: '',
    modules: [],
    globalStyle: {
      backgroundColor: '#ffffff',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      maxWidth: '1200px'
    }
  },
  selectedModuleId: null,

  setPageTitle: (title) => set((state) => ({
    pageConfig: { ...state.pageConfig, title }
  })),

  setPageDescription: (description) => set((state) => ({
    pageConfig: { ...state.pageConfig, description }
  })),

  updateGlobalStyle: (style) => set((state) => ({
    pageConfig: {
      ...state.pageConfig,
      globalStyle: { ...state.pageConfig.globalStyle, ...style }
    }
  })),

  addModule: (type, description) => {
    const template = defaultTemplates[type];
    const newModule: PageModule = {
      id: uuidv4(),
      type,
      name: template.name,
      description,
      html: template.html,
      css: template.css,
      style: {},
      events: []
    };
    set((state) => ({
      pageConfig: {
        ...state.pageConfig,
        modules: [...state.pageConfig.modules, newModule]
      },
      selectedModuleId: newModule.id
    }));
  },

  removeModule: (id) => set((state) => ({
    pageConfig: {
      ...state.pageConfig,
      modules: state.pageConfig.modules.filter((m) => m.id !== id)
    },
    selectedModuleId: state.selectedModuleId === id ? null : state.selectedModuleId
  })),

  updateModule: (id, updates) => set((state) => ({
    pageConfig: {
      ...state.pageConfig,
      modules: state.pageConfig.modules.map((m) =>
        m.id === id ? { ...m, ...updates } : m
      )
    }
  })),

  reorderModules: (startIndex, endIndex) => set((state) => {
    const modules = [...state.pageConfig.modules];
    const [removed] = modules.splice(startIndex, 1);
    modules.splice(endIndex, 0, removed);
    return {
      pageConfig: { ...state.pageConfig, modules }
    };
  }),

  selectModule: (id) => set({ selectedModuleId: id }),

  addEvent: (moduleId, event) => set((state) => ({
    pageConfig: {
      ...state.pageConfig,
      modules: state.pageConfig.modules.map((m) =>
        m.id === moduleId
          ? { ...m, events: [...m.events, { ...event, id: uuidv4() }] }
          : m
      )
    }
  })),

  removeEvent: (moduleId, eventId) => set((state) => ({
    pageConfig: {
      ...state.pageConfig,
      modules: state.pageConfig.modules.map((m) =>
        m.id === moduleId
          ? { ...m, events: m.events.filter((e) => e.id !== eventId) }
          : m
      )
    }
  })),

  updateEvent: (moduleId, eventId, updates) => set((state) => ({
    pageConfig: {
      ...state.pageConfig,
      modules: state.pageConfig.modules.map((m) =>
        m.id === moduleId
          ? {
              ...m,
              events: m.events.map((e) =>
                e.id === eventId ? { ...e, ...updates } : e
              )
            }
          : m
      )
    }
  })),

  updateModuleStyle: (moduleId, style) => set((state) => ({
    pageConfig: {
      ...state.pageConfig,
      modules: state.pageConfig.modules.map((m) =>
        m.id === moduleId ? { ...m, style: { ...m.style, ...style } } : m
      )
    }
  })),

  generateModuleWithAI: (moduleId, description) => {
    // 模拟 AI 生成
    const keywords = description.toLowerCase();
    let generated = aiGeneratedTemplates['科技感hero'];
    
    if (keywords.includes('特性') || keywords.includes('功能') || keywords.includes('feature')) {
      generated = aiGeneratedTemplates['卡片式features'];
    }
    
    set((state) => ({
      pageConfig: {
        ...state.pageConfig,
        modules: state.pageConfig.modules.map((m) =>
          m.id === moduleId
            ? { ...m, html: generated.html, css: generated.css, description }
            : m
        )
      }
    }));
  },

  exportCode: () => {
    const { pageConfig } = get();
    
    // const modulesHtml = pageConfig.modules.map(m => m.html).join('\n');
    const modulesCss = pageConfig.modules.map(m => m.css).join('\n');
    
    // 生成事件处理 JS
    const eventsJs = pageConfig.modules
      .flatMap(m => m.events.map(e => ({ moduleId: m.id, ...e })))
      .map(e => {
        if (e.action === 'navigate') {
          return `
            document.querySelector('[data-module-id="${e.moduleId}"] ${e.target}').addEventListener('${e.type}', () => {
              window.location.href = '${e.config.url}';
            });
          `;
        } else if (e.action === 'api') {
          return `
            document.querySelector('[data-module-id="${e.moduleId}"] ${e.target}').addEventListener('${e.type}', async () => {
              try {
                const response = await fetch('${e.config.endpoint}', {
                  method: '${e.config.method || 'POST'}',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(${JSON.stringify(e.config.params || {})})
                });
                const data = await response.json();
                console.log('API Response:', data);
              } catch (error) {
                console.error('API Error:', error);
              }
            });
          `;
        }
        return '';
      })
      .join('\n');

    const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${pageConfig.title}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { 
      font-family: ${pageConfig.globalStyle.fontFamily}; 
      background-color: ${pageConfig.globalStyle.backgroundColor};
    }
    .page-container { max-width: ${pageConfig.globalStyle.maxWidth}; margin: 0 auto; }
    ${modulesCss}
  </style>
</head>
<body>
  <div class="page-container">
    ${pageConfig.modules.map(m => `<div data-module-id="${m.id}">${m.html}</div>`).join('\n')}
  </div>
  <script>
    document.addEventListener('DOMContentLoaded', function() {
      ${eventsJs}
    });
  </script>
</body>
</html>`;

    return { html, css: modulesCss, js: eventsJs };
  }
}));
