import { X, FileText } from 'lucide-react';
import { usePageStore } from '../../store/pageStore';
import './Modal.css';

interface PageSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PageSettingsModal({ isOpen, onClose }: PageSettingsModalProps) {
  const { pageConfig, setPageTitle, setPageDescription } = usePageStore();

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
            <div className="modal-icon blue">
              <FileText />
            </div>
            <div className="modal-title-wrapper">
              <h2>页面设置</h2>
              <p>配置页面的基本信息</p>
            </div>
          </div>
          <button onClick={onClose} className="modal-close-btn">
            <X />
          </button>
        </div>

        {/* 内容 */}
        <div className="modal-content">
          <div>
            <label className="modal-label">页面标题</label>
            <input
              type="text"
              value={pageConfig.title}
              onChange={(e) => setPageTitle(e.target.value)}
              placeholder="输入页面标题"
              className="modal-input"
            />
            <p className="input-hint">页面标题将显示在浏览器标签页和导出文件的文件名中</p>
          </div>

          <div>
            <label className="modal-label">页面描述</label>
            <textarea
              value={pageConfig.description || ''}
              onChange={(e) => setPageDescription(e.target.value)}
              placeholder="输入页面描述（可选）"
              rows={4}
              className="modal-textarea"
            />
            <p className="input-hint">页面描述将添加到导出代码的 meta 标签中</p>
          </div>
        </div>

        {/* 底部 */}
        <div className="modal-footer">
          <button onClick={onClose} className="modal-btn-cancel">
            取消
          </button>
          <button onClick={onClose} className="modal-btn-save blue">
            保存设置
          </button>
        </div>
      </div>
    </div>
  );
}
