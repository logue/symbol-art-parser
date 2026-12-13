declare module '*.css';
declare module '*.scss';

interface ImportMetaEnv {
  /** package.json version value. */
  readonly APP_VERSION: string;
  /** Last build date */
  readonly BUILD_DATE: string;
  /** Static Site Generation to Markdown */
  readonly SSG_MD: boolean;
}
/** `@carbon/icons` ES modules ship no declarations; each exports an icon descriptor. */
declare module '@carbon/icons/es/*' {
  type CarbonIconElement = {
    elem: string;
    attrs: Record<string, string | number>;
    content?: (CarbonIconElement | string)[];
  };
  const icon: {
    elem: string;
    attrs: Record<string, string | number>;
    content: CarbonIconElement[];
    name: string;
    size: number;
  };
  export default icon;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/*
declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent<
    Record<string, never>,
    Record<string, never>,
    any
  >;
  export default component;
}

// Example when you are using rsbuild-plugin-yaml, comment out below:
declare module '*.yml' {
  const content: Record<string, any>;
  export default content;
}
declare module '*.yaml' {
  const content: Record<string, any>;
  export default content;
}
*/
