import { Wand2, Download, Settings, FileText } from 'lucide-react';
import { usePageStore } from '../../store/pageStore';
import './Header.css';

interface HeaderProps {
  onOpenPageSettings: () => void;
  onOpenGlobalStyle: () => void;
}

export function Header({ onOpenPageSettings, onOpenGlobalStyle }: HeaderProps) {
  const { pageConfig, exportCode } = usePageStore();

  const handleExport = () => {
    const { html } = exportCode();
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${pageConfig.title || 'landing-page'}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <header className="header">
      <div className="header-left">
        <div className="header-logo">
          <Wand2 />
        </div>
        <div className="header-title-wrapper">
          <h1 className="header-title">AI 落地页生成器</h1>
          <p className="header-subtitle">{pageConfig.title}</p>
        </div>
      </div>
      
      <div className="header-right">
        <button onClick={onOpenPageSettings} className="header-btn">
          <FileText />
          <span>页面设置</span>
        </button>
        <button onClick={onOpenGlobalStyle} className="header-btn">
          <Settings />
          <span>全局样式</span>
        </button>
        <div className="header-divider" />
        <button onClick={handleExport} className="header-btn-primary">
          <Download />
          <span>导出代码</span>
        </button>
      </div>
    </header>
  );
}
