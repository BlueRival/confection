/// <reference types="vite/client" />
/// <reference types="design-system/vue" />
// What TypeScript sees in place of a Vue file, which it cannot read itself.
declare module '*.vue' {
  import type { Component } from 'vue';
  const component: Component;
  export default component;
}
