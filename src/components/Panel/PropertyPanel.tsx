import { useState } from 'react';
import { Sparkles, Code, MousePointer, Palette, X, Plus, Trash2, Mouse, Send, RefreshCw, Link, Zap, Terminal } from 'lucide-react';
import { usePageStore } from '../../store/pageStore';
import type { ModuleEvent } from '../../types';
import { CustomSelect } from './CustomSelect';
import './PropertyPanel.css';

export function PropertyPanel() {
  const { 
    selectedModuleId, 
    pageConfig, 
    updateModule, 
    generateModuleWithAI,
    addEvent,
    removeEvent,
    updateEvent
  } = usePageStore();
  
  const [activeTab, setActiveTab] = useState<'ai' | 'code' | 'events'>('ai');
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const selectedModule = pageConfig.modules.find(m => m.id === selectedModuleId);

  if (!selectedModule) {
    return (
      <aside className="property-panel">
        <div className="property-panel-empty">
          <div className="empty-content">
            <div className="empty-icon">
              <Palette />
            </div>
            <p className="empty-title">选择一个模块进行编辑</p>
            <p className="empty-hint">点击左侧列表中的模块<br/>即可在此处编辑</p>
          </div>
        </div>
      </aside>
    );
  }

  const handleAIGenerate = async () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    // 模拟 AI 生成延迟
    await new Promise(resolve => setTimeout(resolve, 1500));
    generateModuleWithAI(selectedModule.id, aiPrompt);
    setIsGenerating(false);
  };

  const handleAddEvent = () => {
    const newEvent: Omit<ModuleEvent, 'id'> = {
      type: 'click',
      target: 'button',
      action: 'navigate',
      config: { url: '' }
    };
    addEvent(selectedModule.id, newEvent);
  };

  // 事件类型选项
  const eventTypeOptions = [
    { value: 'click', label: '点击 (click)', icon: <Mouse /> },
    { value: 'submit', label: '提交 (submit)', icon: <Send /> },
    { value: 'change', label: '变化 (change)', icon: <RefreshCw /> },
  ];

  // 动作类型选项
  const actionOptions = [
    { value: 'navigate', label: '页面跳转', icon: <Link /> },
    { value: 'api', label: 'API 调用', icon: <Zap /> },
    { value: 'custom', label: '自定义代码', icon: <Terminal /> },
  ];

  // HTTP 方法选项
  const methodOptions = [
    { value: 'GET', label: 'GET' },
    { value: 'POST', label: 'POST' },
    { value: 'PUT', label: 'PUT' },
    { value: 'DELETE', label: 'DELETE' },
  ];

  const tabs = [
    { id: 'ai', label: 'AI 生成', icon: <Sparkles /> },
    { id: 'code', label: '代码', icon: <Code /> },
    { id: 'events', label: '事件', icon: <MousePointer /> },
  ];

  return (
    <aside className="property-panel">
      {/* 头部 */}
      <div className="panel-header">
        <div className="panel-header-info">
          <h3>{selectedModule.name}</h3>
          <p>{selectedModule.type} 模块</p>
        </div>
        <button 
          onClick={() => usePageStore.getState().selectModule(null)}
          className="panel-close-btn"
        >
          <X />
        </button>
      </div>

      {/* 标签页 */}
      <div className="panel-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`panel-tab ${activeTab === tab.id ? 'active' : ''}`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* 内容区 */}
      <div className="panel-content">
        {activeTab === 'ai' && (
          <div className="panel-section">
            <div className="ai-prompt-box">
              <label className="ai-prompt-label">
                <Sparkles />
                描述你想要的样式
              </label>
              <textarea
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="例如：一个科技感十足的 hero 区域，带有渐变背景和数据统计卡片..."
                className="ai-textarea"
              />
            </div>
            <button
              onClick={handleAIGenerate}
              disabled={isGenerating || !aiPrompt.trim()}
              className="ai-generate-btn"
            >
              {isGenerating ? (
                <>
                  <div className="spinner" />
                  生成中...
                </>
              ) : (
                <>
                  <Sparkles />
                  AI 生成样式
                </>
              )}
            </button>
            <div className="tip-box">
              <p className="tip-title">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                提示
              </p>
              <p className="tip-text">详细描述你想要的布局、颜色、风格等，AI 会为你生成相应的代码。例如："一个现代简约风格的 Hero 区域，深蓝色渐变背景，左侧标题右侧图片"。</p>
            </div>
          </div>
        )}

        {activeTab === 'code' && (
          <div className="panel-section">
            <div className="code-section">
              <label className="code-label">
                <svg className="orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
                HTML 代码
              </label>
              <textarea
                value={selectedModule.html}
                onChange={(e) => updateModule(selectedModule.id, { html: e.target.value })}
                className="code-textarea"
              />
            </div>
            <div className="code-section">
              <label className="code-label">
                <svg className="blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
                CSS 样式
              </label>
              <textarea
                value={selectedModule.css}
                onChange={(e) => updateModule(selectedModule.id, { css: e.target.value })}
                className="code-textarea"
              />
            </div>
          </div>
        )}

        {activeTab === 'events' && (
          <div className="panel-section">
            <button onClick={handleAddEvent} className="add-event-btn">
              <Plus />
              添加事件
            </button>
            
            {selectedModule.events.length === 0 && (
              <div className="empty-events">
                <MousePointer />
                <p className="empty-events-title">暂无事件配置</p>
                <p className="empty-events-hint">点击上方按钮添加交互事件</p>
              </div>
            )}

            {selectedModule.events.map((event, index) => (
              <div key={event.id} className="event-card">
                <div className="event-card-header">
                  <span className="event-card-title">
                    <span className="event-number">{index + 1}</span>
                    事件配置
                  </span>
                  <button
                    onClick={() => removeEvent(selectedModule.id, event.id)}
                    className="event-delete-btn"
                  >
                    <Trash2 />
                  </button>
                </div>
                
                <div className="event-fields">
                  <div className="field-group">
                    <label className="field-label">事件类型</label>
                    <CustomSelect
                      value={event.type}
                      options={eventTypeOptions}
                      onChange={(value) => updateEvent(selectedModule.id, event.id, { type: value as ModuleEvent['type'] })}
                    />
                  </div>
                  
                  <div className="field-group">
                    <label className="field-label">目标元素</label>
                    <input
                      type="text"
                      value={event.target}
                      onChange={(e) => updateEvent(selectedModule.id, event.id, { target: e.target.value })}
                      placeholder="例如: button, .btn-primary, #submit-btn"
                      className="field-input"
                    />
                  </div>
                  
                  <div className="field-group">
                    <label className="field-label">动作</label>
                    <CustomSelect
                      value={event.action}
                      options={actionOptions}
                      onChange={(value) => updateEvent(selectedModule.id, event.id, { 
                        action: value as ModuleEvent['action'],
                        config: {}
                      })}
                    />
                  </div>
                  
                  {event.action === 'navigate' && (
                    <div className="field-group">
                      <label className="field-label">跳转 URL</label>
                      <input
                        type="text"
                        value={event.config.url || ''}
                        onChange={(e) => updateEvent(selectedModule.id, event.id, { 
                          config: { ...event.config, url: e.target.value }
                        })}
                        placeholder="https://example.com"
                        className="field-input"
                      />
                    </div>
                  )}
                  
                  {event.action === 'api' && (
                    <>
                      <div className="field-group">
                        <label className="field-label">接口地址</label>
                        <input
                          type="text"
                          value={event.config.endpoint || ''}
                          onChange={(e) => updateEvent(selectedModule.id, event.id, { 
                            config: { ...event.config, endpoint: e.target.value }
                          })}
                          placeholder="/api/submit"
                          className="field-input"
                        />
                      </div>
                      <div className="field-group">
                        <label className="field-label">请求方法</label>
                        <CustomSelect
                          value={event.config.method || 'POST'}
                          options={methodOptions}
                          onChange={(value) => updateEvent(selectedModule.id, event.id, { 
                            config: { ...event.config, method: value as 'GET' | 'POST' | 'PUT' | 'DELETE' }
                          })}
                        />
                      </div>
                    </>
                  )}

                  {event.action === 'custom' && (
                    <div className="field-group">
                      <label className="field-label">
                        <Terminal className="label-icon" />
                        自定义 JavaScript 代码
                      </label>
                      <textarea
                        value={event.config.customCode || ''}
                        onChange={(e) => updateEvent(selectedModule.id, event.id, { 
                          config: { ...event.config, customCode: e.target.value }
                        })}
                        placeholder={`// 在这里编写你的 JavaScript 代码\n// 示例：弹出提示框\nalert('按钮被点击了！');`}
                        className="custom-code-textarea"
                      />
                      <div className="custom-code-help">
                        <div className="help-title">
                          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          使用说明
                        </div>
                        <ul className="help-list">
                          <li>代码会在事件触发时自动执行</li>
                          <li>可使用 <code>event</code> 获取原生事件对象</li>
                          <li>可使用 <code>this</code> 获取触发元素</li>
                          <li>支持所有原生 JavaScript API</li>
                        </ul>
                        <div className="help-examples">
                          <span className="examples-label">常用示例：</span>
                          <div className="example-chips">
                            <span 
                              className="example-chip"
                              onClick={() => updateEvent(selectedModule.id, event.id, { 
                                config: { ...event.config, customCode: `alert('Hello World!');` }
                              })}
                            >
                              弹出提示
                            </span>
                            <span 
                              className="example-chip"
                              onClick={() => updateEvent(selectedModule.id, event.id, { 
                                config: { ...event.config, customCode: `console.log('事件触发:', event);` }
                              })}
                            >
                              控制台输出
                            </span>
                            <span 
                              className="example-chip"
                              onClick={() => updateEvent(selectedModule.id, event.id, { 
                                config: { ...event.config, customCode: `this.style.backgroundColor = '#3b82f6';\nthis.style.color = '#ffffff';` }
                              })}
                            >
                              修改样式
                            </span>
                            <span 
                              className="example-chip"
                              onClick={() => updateEvent(selectedModule.id, event.id, { 
                                config: { ...event.config, customCode: `document.querySelector('.modal').classList.toggle('show');` }
                              })}
                            >
                              切换类名
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
