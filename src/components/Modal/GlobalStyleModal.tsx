import { X, Settings, Monitor, Type, Palette } from 'lucide-react';
import { usePageStore } from '../../store/pageStore';
import './Modal.css';

interface GlobalStyleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const fontOptions = [
  { value: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', label: '系统默认' },
  { value: '"Helvetica Neue", Helvetica, Arial, sans-serif', label: 'Helvetica' },
  { value: '"PingFang SC", "Microsoft YaHei", sans-serif', label: '苹方/微软雅黑' },
  { value: 'Georgia, "Times New Roman", serif', label: '衬线字体' },
  { value: '"Courier New", Courier, monospace', label: '等宽字体' },
];

const maxWidthOptions = [
  { value: '100%', label: '全宽 (100%)' },
  { value: '768px', label: '平板 (768px)' },
  { value: '1024px', label: '小桌面 (1024px)' },
  { value: '1200px', label: '标准 (1200px)' },
  { value: '1400px', label: '宽屏 (1400px)' },
  { value: '1600px', label: '超宽 (1600px)' },
];

export function GlobalStyleModal({ isOpen, onClose }: GlobalStyleModalProps) {
  const { pageConfig, updateGlobalStyle } = usePageStore();
  const { globalStyle } = pageConfig;

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      {/* 遮罩 */}
      <div className="modal-backdrop" onClick={onClose} />
      
      {/* 弹窗 */}
      <div className="modal-container">
        {/* 头部 */}
        <div className="modal-header">
          <div className="modal-header-left">
            <div className="modal-icon purple">
              <Settings />
            </div>
            <div className="modal-title-wrapper">
              <h2>全局样式</h2>
              <p>配置页面的整体外观</p>
            </div>
          </div>
          <button onClick={onClose} className="modal-close-btn">
            <X />
          </button>
        </div>

        {/* 内容 */}
        <div className="modal-content">
          {/* 背景颜色 */}
          <div className="modal-section">
            <div className="modal-section-header">
              <Palette />
              <h3>背景颜色</h3>
            </div>
            <div className="color-picker-row">
              <input
                type="color"
                value={globalStyle.backgroundColor}
                onChange={(e) => updateGlobalStyle({ backgroundColor: e.target.value })}
                className="color-picker-lg"
              />
              <div className="color-input-wrapper">
                <input
                  type="text"
                  value={globalStyle.backgroundColor}
                  onChange={(e) => updateGlobalStyle({ backgroundColor: e.target.value })}
                  className="color-text-input"
                />
                <p className="input-hint">支持 HEX、RGB、RGBA 等格式</p>
              </div>
            </div>
          </div>

          {/* 字体设置 */}
          <div className="modal-section">
            <div className="modal-section-header">
              <Type />
              <h3>字体设置</h3>
            </div>
            <select
              value={globalStyle.fontFamily}
              onChange={(e) => updateGlobalStyle({ fontFamily: e.target.value })}
              className="modal-select"
            >
              {fontOptions.map((font) => (
                <option key={font.value} value={font.value}>
                  {font.label}
                </option>
              ))}
            </select>
            <p className="input-hint">页面全局字体，影响所有模块</p>
          </div>

          {/* 最大宽度 */}
          <div className="modal-section">
            <div className="modal-section-header">
              <Monitor />
              <h3>页面宽度</h3>
            </div>
            <select
              value={globalStyle.maxWidth}
              onChange={(e) => updateGlobalStyle({ maxWidth: e.target.value })}
              className="modal-select"
            >
              {maxWidthOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <p className="input-hint">页面内容区域的最大宽度</p>
          </div>
        </div>

        {/* 底部 */}
        <div className="modal-footer">
          <button onClick={onClose} className="modal-btn-cancel">
            取消
          </button>
          <button onClick={onClose} className="modal-btn-save">
            保存设置
          </button>
        </div>
      </div>
    </div>
  );
}
