import { useState } from 'react';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { Canvas } from './components/Canvas/Canvas';
import { PropertyPanel } from './components/Panel/PropertyPanel';
import { PageSettingsModal } from './components/Modal/PageSettingsModal';
import { GlobalStyleModal } from './components/Modal/GlobalStyleModal';
import './App.css';

function App() {
  const [isPageSettingsOpen, setIsPageSettingsOpen] = useState(false);
  const [isGlobalStyleOpen, setIsGlobalStyleOpen] = useState(false);

  return (
    <div className="app">
      <Header 
        onOpenPageSettings={() => setIsPageSettingsOpen(true)}
        onOpenGlobalStyle={() => setIsGlobalStyleOpen(true)}
      />
      <div className="app-main">
        <Sidebar />
        <Canvas />
        <PropertyPanel />
      </div>
      
      {/* 弹窗 */}
      <PageSettingsModal 
        isOpen={isPageSettingsOpen} 
        onClose={() => setIsPageSettingsOpen(false)} 
      />
      <GlobalStyleModal 
        isOpen={isGlobalStyleOpen} 
        onClose={() => setIsGlobalStyleOpen(false)} 
      />
    </div>
  );
}

export default App;
