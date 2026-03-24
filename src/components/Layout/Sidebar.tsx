import { Plus, Layout, Type, Image, FormInput, Sparkles, MousePointer, Trash2, GripVertical, Layers } from 'lucide-react';
import { usePageStore } from '../../store/pageStore';
import type { PageModule } from '../../types';
import './Sidebar.css';

const moduleTypes: { type: PageModule['type']; label: string; icon: React.ReactNode; desc: string }[] = [
  { type: 'hero', label: 'Hero 横幅', icon: <Layout />, desc: '首屏大图展示' },
  { type: 'features', label: '特性展示', icon: <Sparkles />, desc: '产品特点介绍' },
  { type: 'cta', label: '行动召唤', icon: <MousePointer />, desc: '引导用户操作' },
  { type: 'form', label: '表单', icon: <FormInput />, desc: '信息收集表单' },
  { type: 'text', label: '文本内容', icon: <Type />, desc: '富文本段落' },
  { type: 'image', label: '图片展示', icon: <Image />, desc: '图片画廊' },
  { type: 'custom', label: '自定义', icon: <Layers />, desc: '自定义模块' },
];

export function Sidebar() {
  const { pageConfig, addModule, removeModule, selectModule, selectedModuleId, reorderModules } = usePageStore();

  const handleAddModule = (type: PageModule['type']) => {
    addModule(type);
  };

  const handleMoveModule = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex >= 0 && newIndex < pageConfig.modules.length) {
      reorderModules(index, newIndex);
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <h3 className="sidebar-title">
          <div className="sidebar-title-icon">
            <Plus />
          </div>
          添加模块
        </h3>
        <div className="module-types">
          {moduleTypes.map(({ type, label, icon, desc }) => (
            <button
              key={type}
              onClick={() => handleAddModule(type)}
              className="module-type-btn"
            >
              <div className="module-type-icon">
                {icon}
              </div>
              <div className="module-type-info">
                <span className="module-type-label">{label}</span>
                <span className="module-type-desc">{desc}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-modules">
        <h3 className="sidebar-title sidebar-title-row">
          <span className="sidebar-title" style={{ marginBottom: 0 }}>
            <div className="sidebar-title-icon purple">
              <Layers />
            </div>
            页面模块
          </span>
          <span className="module-count">
            {pageConfig.modules.length}
          </span>
        </h3>
        <div className="module-list">
          {pageConfig.modules.map((module, index) => (
            <div
              key={module.id}
              onClick={() => selectModule(module.id)}
              className={`module-item ${selectedModuleId === module.id ? 'selected' : ''}`}
            >
              <div className="module-grip">
                <GripVertical />
              </div>
              <div className="module-info">
                <p className="module-name">{module.name}</p>
                <p className="module-type">{module.type}</p>
              </div>
              <div className="module-actions">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMoveModule(index, 'up');
                  }}
                  disabled={index === 0}
                  className="module-action-btn"
                  title="上移"
                >
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                  </svg>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMoveModule(index, 'down');
                  }}
                  disabled={index === pageConfig.modules.length - 1}
                  className="module-action-btn"
                  title="下移"
                >
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeModule(module.id);
                  }}
                  className="module-action-btn delete"
                  title="删除"
                >
                  <Trash2 />
                </button>
              </div>
            </div>
          ))}
          {pageConfig.modules.length === 0 && (
            <div className="empty-modules">
              <div className="empty-modules-icon">
                <Layers />
              </div>
              <p className="empty-modules-text">暂无模块</p>
              <p className="empty-modules-hint">点击上方添加模块</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
