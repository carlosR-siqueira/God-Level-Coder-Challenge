// Permite a importação de módulos CSS
// Isso resolve os erros de "Cannot find module '*.module.css'"
declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

// Permite a importação de imagens e outros arquivos estáticos
declare module '*.png';
declare module '*.jpg';
declare module '*.jpeg';
declare module '*.gif';
declare module '*.svg' {
  import * as React from 'react';
  export const ReactComponent: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  const src: string;
  export default src;
}

// Adiciona tipos para o objeto global do navegador
declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV: 'development' | 'production' | 'test';
    NEXT_PUBLIC_API_URL?: string;
  }
}

// Extende os tipos do React
import 'react';

declare module 'react' {
  interface HTMLAttributes<T> extends AriaAttributes, DOMAttributes<T> {
    // Adiciona suporte para atributos personalizados
    [key: string]: any;
  }
}

// Adiciona suporte para módulos CSS no Next.js
declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

// Adiciona suporte para módulos SCSS no Next.js
declare module '*.module.scss' {
  const classes: { [key: string]: string };
  export default classes;
}

// Adiciona suporte para módulos SASS no Next.js
declare module '*.module.sass' {
  const classes: { [key: string]: string };
  export default classes;
}

// Adiciona suporte para módulos LESS no Next.js
declare module '*.module.less' {
  const classes: { [key: string]: string };
  export default classes;
}
