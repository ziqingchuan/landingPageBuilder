// 模块类型定义
export interface ModuleEvent {
  id: string;
  type: 'click' | 'submit' | 'change';
  target: string; // 目标元素选择器
  action: 'navigate' | 'api' | 'custom';
  config: {
    url?: string; // navigate 用
    endpoint?: string; // api 用
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
    params?: Record<string, any>;
    customCode?: string; // custom 用
  };
}

export interface ModuleStyle {
  backgroundColor?: string;
  color?: string;
  padding?: string;
  margin?: string;
  fontSize?: string;
  fontWeight?: string;
  textAlign?: 'left' | 'center' | 'right';
  borderRadius?: string;
  border?: string;
  width?: string;
  height?: string;
  display?: string;
  flexDirection?: string;
  justifyContent?: string;
  alignItems?: string;
  gap?: string;
  [key: string]: any;
}

export interface PageModule {
  id: string;
  type: 'hero' | 'features' | 'cta' | 'form' | 'text' | 'image' | 'custom';
  name: string;
  description?: string;
  html: string;
  css: string;
  style: ModuleStyle;
  events: ModuleEvent[];
  dataBindings?: Record<string, string>; // 数据绑定配置
}

export interface PageConfig {
  title: string;
  description?: string;
  modules: PageModule[];
  globalStyle: {
    backgroundColor: string;
    fontFamily: string;
    maxWidth: string;
  };
}

// AI 生成请求类型
export interface AIGenerateRequest {
  moduleType: string;
  description: string;
  style: 'modern' | 'classic' | 'minimal' | 'colorful';
}

// 导出代码类型
export interface ExportCode {
  html: string;
  css: string;
  js: string;
  fullPage: string;
}
