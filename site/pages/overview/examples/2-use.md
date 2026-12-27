## How to use confection {#use}

Every version of confection before `1.0.0` is a beta. A minor update such as `0.2.0` to `0.3.0` may require changes to your app. The change log lists them.

### 1. Describe your brand

Create `brand.json`. This example sets two brand colors, fonts for headings, text and code, the corner radius and the line thickness.

From your two brand colors, confection builds the light and dark palettes. Choose a corner radius of 0, 2, 4, 8, 12, 16 or 24 pixels. Set `shape.lines` to `fine`, `regular` or `strong`.

By default, element names start with `cf`, as in `<cf-button>`. To use your own prefix, set `prefix` to 2 to 4 lowercase letters. For example, `acme` gives you `<acme-button>`.

#### brand.json

```javascript brand.json
{
  "schema": 1,
  "name": "Acme",
  "color": {
    "seeds": { "from": "keys", "keys": [{ "hex": "#0B2545" }, { "hex": "#B8860B" }] }
  },
  "type": {
    "display": { "family": "Source Serif 4" },
    "text": { "family": "Work Sans" },
    "mono": { "family": "JetBrains Mono" }
  },
  "shape": { "corners": 4, "lines": "fine" }
}
```

### 2. Build the library

From `brand.json`, confection builds one npm package with the same components for plain JavaScript, Angular, React and Vue. The package includes your fonts, colors, icons and one style file, `styles.css`.

If you use Angular, run the build inside your app so confection includes the Angular wrappers.

```shell Build the library and install it in your app
npm install --save-dev confection
npx confection build brand.json --out packages/design-system
npm install ./packages/design-system
```

Use `--out` to choose the output folder. If the folder doesn't exist, confection creates it. Without `--out`, confection writes to `design-system`. In this example, the folder is `packages/design-system` and the package name is `design-system`.

The last command, `npm install ./packages/design-system`, adds the package to your app. If your page doesn't use a bundler, skip that command and load the files from the output folder.

Rebuild the library after each change to `brand.json`. On each build, confection replaces its own files in the output folder.

You can browse the built components, tokens and icons in Storybook. [Storybook setup](https://github.com/BlueRival/confection#the-component-browser)

<h4 id="use-a-component">Use a component in your app</h4>

Load `styles.css` once where your app starts. All four examples show Save and Cancel buttons, and the Angular, React and Vue examples log clicks to the console.

<details class="confection-fold">
<summary>VanillaJS</summary>

Link to `styles.css` in the output folder and call `loadConfection()` to register every element. Serve the page over HTTP because browsers block module imports on pages opened from disk.

**index.html**

```markup index.html
<link rel="stylesheet" href="packages/design-system/styles.css" />
<script type="module">
  import { loadConfection } from './packages/design-system/html/confection.js';
  loadConfection();
</script>

<div class="cf-cluster">
  <cf-button>Save</cf-button>
  <cf-button variant="secondary">Cancel</cf-button>
</div>
```

</details>

<details class="confection-fold">
<summary>Angular</summary>

In an Angular CLI app, add `design-system/styles.css` to `styles` in `angular.json`. Import `CfButton` from `design-system/angular` and list it in the `imports` of the component that uses `<cf-button>`.

**angular.json**

```javascript angular.json
"styles": [
  "design-system/styles.css"
]
```

**main.ts**

```javascript main.ts
import { Component, provideZonelessChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { CfButton } from 'design-system/angular';

@Component({
  selector: 'app-root',
  imports: [CfButton],
  template: `
    <div class="cf-cluster">
      <cf-button (click)="save()">Save</cf-button>
      <cf-button variant="secondary" (click)="cancel()">Cancel</cf-button>
    </div>
  `,
})
class App {
  save() {
    console.log('Saved');
  }
  cancel() {
    console.log('Cancelled');
  }
}

bootstrapApplication(App, { providers: [provideZonelessChangeDetection()] }).catch(console.error);
```

</details>

<details class="confection-fold">
<summary>React</summary>

Import the components you use from `design-system/react`. In `main.jsx`, use `<CfButton>` for both buttons and pass each click handler with `onClick`.

**main.jsx**

```javascript main.jsx
import 'design-system/styles.css';
import { createRoot } from 'react-dom/client';
import { CfButton } from 'design-system/react';

const save = () => console.log('Saved');
const cancel = () => console.log('Cancelled');

const App = () => (
  <div className="cf-cluster">
    <CfButton onClick={save}>Save</CfButton>
    <CfButton variant="secondary" onClick={cancel}>
      Cancel
    </CfButton>
  </div>
);

createRoot(document.getElementById('app')).render(<App />);
```

</details>

<details class="confection-fold">
<summary>Vue</summary>

Load `design-system/styles.css` in `main.js`. In `App.vue`, import `CfButton` from `design-system/vue` and use `<cf-button>` in the template.

**main.js**

```javascript main.js
import 'design-system/styles.css';
import { createApp } from 'vue';
import App from './App.vue';

createApp(App).mount('#app');
```

**App.vue**

```markup App.vue
<template>
  <div class="cf-cluster">
    <cf-button @click="save">Save</cf-button>
    <cf-button variant="secondary" @click="cancel">Cancel</cf-button>
  </div>
</template>

<script setup>
import { CfButton } from 'design-system/vue';

const save = () => console.log('Saved');
const cancel = () => console.log('Cancelled');
</script>
```

</details>

<div class="confection-request">
<h3>A component for your app</h3>
<p>If your app needs another component, tell BlueRival where you'd use it. Describe what the component should do there.</p>
<p><a class="br-button br-button--primary" href="mailto:support@bluerival.com?subject=Custom%20component%3A%20confection%20page%2C%20after%20the%20instructions">Request a custom component</a></p>
</div>
