import { useEffect, useRef } from 'react';
import { usePageStore } from '../../store/pageStore';
import './Canvas.css';

export function Canvas() {
  const { pageConfig, selectedModuleId, selectModule } = usePageStore();
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // 构建完整的页面 HTML
  const buildPreviewHtml = () => {
    const modulesHtml = pageConfig.modules
      .map(
        (m) => `
        <div 
          data-module-id="${m.id}" 
          class="module-wrapper ${selectedModuleId === m.id ? 'selected' : ''}"
          onclick="window.parent.postMessage({type: 'selectModule', id: '${m.id}'}, '*')"
        >
          ${m.html}
        </div>
      `
      )
      .join('\n');

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            * { box-sizing: border-box; margin: 0; padding: 0; }
            body { 
              font-family: ${pageConfig.globalStyle.fontFamily}; 
              background-color: ${pageConfig.globalStyle.backgroundColor};
            }
            .page-container { 
              max-width: ${pageConfig.globalStyle.maxWidth}; 
              margin: 0 auto;
              min-height: 100vh;
            }
            .module-wrapper {
              position: relative;
              transition: box-shadow 0.2s;
            }
            .module-wrapper:hover {
              box-shadow: inset 0 0 0 2px #3b82f6;
              cursor: pointer;
            }
            .module-wrapper.selected {
              box-shadow: inset 0 0 0 3px #3b82f6;
            }
            .module-wrapper.selected::before {
              content: '已选中';
              position: absolute;
              top: 0;
              right: 0;
              background: #3b82f6;
              color: white;
              padding: 4px 12px;
              font-size: 12px;
              z-index: 100;
            }
            ${pageConfig.modules.map((m) => m.css).join('\n')}
          </style>
        </head>
        <body>
          <div class="page-container">
            ${modulesHtml}
          </div>
          <script>
            // 阻止默认事件，防止跳转
            document.querySelectorAll('a').forEach(a => {
              a.addEventListener('click', e => e.preventDefault());
            });
            document.querySelectorAll('form').forEach(f => {
              f.addEventListener('submit', e => e.preventDefault());
            });
            document.querySelectorAll('button').forEach(b => {
              b.addEventListener('click', e => {
                e.stopPropagation();
              });
            });
          </script>
        </body>
      </html>
    `;
  };

  useEffect(() => {
    if (iframeRef.current) {
      const doc = iframeRef.current.contentDocument;
      if (doc) {
        doc.open();
        doc.write(buildPreviewHtml());
        doc.close();
      }
    }
  }, [pageConfig, selectedModuleId]);

  // 监听 iframe 消息
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'selectModule') {
        selectModule(event.data.id);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [selectModule]);

  return (
    <div className="canvas">
      <div className="canvas-inner">
        <div className="canvas-frame">
          <iframe
            ref={iframeRef}
            className="canvas-iframe"
            title="Preview"
          />
        </div>
      </div>
    </div>
  );
}
