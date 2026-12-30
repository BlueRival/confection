## What you'll build {#goal}

confection takes your company's colors, fonts, corners and line thickness and builds a component library: over 150 ready-made parts for web apps and pages. Your apps share one look, and your team doesn't build the same buttons and tables again for each app.

The guide starts with what is the same for every app: the brand file and the build. Then choose the path that fits. On the first two you choose your build target, which is the framework of your app, and see only its steps.

- [Start a new project](/oss/confection/how-to-use#new) creates an app that uses the library from its first page.
- [Add confection to an existing project](/oss/confection/how-to-use#existing) keeps the app you have and adds the library to it.
- [Build for several targets](/oss/confection/how-to-use#many) gives apps in different frameworks one library from one brand file.

## How the library fits into your app {#what}

A file named `brand.json` sets the colors and fonts, how round the corners are and how thick the lines are. The `confection build` command reads it and writes the library to a folder inside your app.

Your app's own build takes the parts you use from that folder and puts them in the files you publish.

```shell The files in your app's folder
my-app/
|-- brand.json               # You write this file.
|-- packages/design-system/  # confection writes this folder. Never edit it.
|-- src/                     # Your app's code.
`-- package.json             # Your app's dependencies and scripts.
```

## Write your brand file {#brand}

You'll need Node.js 22.18.0 or newer. This command prints the version you have.

```shell Check the version of Node.js
node --version
```

Try your colors and fonts on sample components in the [brand builder](/oss/confection/brand-builder), then save the file as `brand.json`.

You can also write the file by hand. This is a complete brand file, and it works as it is. For your own brand, replace `Acme` with your company's name, the `hex` values with its colors, and each `family` with a font from [confection's collection](https://github.com/BlueRival/confection/tree/main/builder/stock/fonts).

```javascript brand.json
{
  "schema": 1,
  "name": "Acme",
  "color": {
    "seeds": { "from": "keys", "keys": [{ "hex": "#0B2545" }, { "hex": "#B8860B" }] }
  },
  "type": {
    "headings": { "family": "Source Serif 4" },
    "body": { "family": "Work Sans" },
    "plain": { "family": "JetBrains Mono" }
  },
  "shape": { "corners": 4, "lines": "fine" }
}
```

- `color` sets the colors your components use.
- `type` sets the fonts for headings, body text and plain text. Plain text is any block of aligned text, code or not.
- `shape` sets the corner radius (0, 2, 4, 8, 12, 16 or 24) and line weight (`fine`, `regular` or `strong`).
- `formats` sets how dates, times and numbers look. Add `"formats": { "preset": "uk" }` for 30/10/2026 and 14:30. Without it, they follow the language of the page.

## Build the library {#commands}

The build is the same for every target. Run these commands in your app's folder, with `brand.json` next to `package.json`. For plain HTML, the first two are enough.

If you have no app yet, create it first with step 1 of [Start a new project](/oss/confection/how-to-use#new). If several apps will share the library, follow [Build for several targets](/oss/confection/how-to-use#many).

```shell Install confection, build the library and connect it to your app
npm install --save-dev confection
npx confection build brand.json --out packages/design-system
npm install ./packages/design-system
```

<h3 class="confection-step">npm install --save-dev confection</h3>

This installs confection as a development tool. You use it to generate the library. The app you publish runs without the tool.

<h3 class="confection-step">npx confection build</h3>

This reads `brand.json` and builds the library, which takes half a minute. The `--out` option names the output folder, and confection creates it for you.

Inside `packages/design-system/` you'll find these files and folders.

- `styles.css` defines the library's colors, fonts and spacing.
- `fonts/` holds the font files.
- `html/` holds components you can use as HTML tags.
- `react/` and `vue/` hold the components you can import in React and Vue.
- `astro/` holds the components and the integration for Astro.
- `ember/` and `solid/` hold the components for Ember and SolidJS.
- `angular/` holds the Angular components. It appears only when Angular is installed where the build runs.
- `package.json` makes the folder an npm package. Its name, `design-system`, comes from the folder name.

<h3 class="confection-step">npm install ./packages/design-system</h3>

This connects the library to your app, and you run it once. The leading `./` tells npm to use the folder on your disk and skip the online registry for this package. Plain HTML pages read the folder directly and don't need this command.

- In the app's `package.json`, npm adds `"design-system": "file:packages/design-system"` to `dependencies`.
- In `node_modules/`, npm creates a link named `design-system` that points to `packages/design-system/`. Nothing is copied.

An import such as `import ... from 'design-system/react'` now follows that link into the library's `react/` folder. After you rebuild the library, the same link gives your app the new version.

## Start a new project {#new}

<div class="confection-target-choice" hidden><p>Choose your framework. The steps below change with it.</p><fieldset class="confection-segments"><legend>Build target</legend><label><input type="radio" name="confection-target-new" value="react"><span>React</span></label><label><input type="radio" name="confection-target-new" value="vue"><span>Vue</span></label><label><input type="radio" name="confection-target-new" value="angular"><span>Angular</span></label><label><input type="radio" name="confection-target-new" value="astro"><span>Astro</span></label><label><input type="radio" name="confection-target-new" value="ember"><span>Ember</span></label><label><input type="radio" name="confection-target-new" value="solid"><span>SolidJS</span></label><label><input type="radio" name="confection-target-new" value="html"><span>Plain HTML</span></label></fieldset></div>

<h3 class="confection-step">Step 1. Create the app</h3>

<div class="confection-target" data-target="react vue angular astro html">

Run the commands in the folder where you keep your projects. They create a folder named `my-app` and enter it. To use another name, replace `my-app` in each command. If a tool offers to start the app at once, choose no.

</div>

<div class="confection-target" data-target="react">
<p class="confection-target-name"><strong>React</strong></p>

```shell Create a React app
npm create vite@latest my-app -- --template react
cd my-app
npm install
```

</div>

<div class="confection-target" data-target="vue">
<p class="confection-target-name"><strong>Vue</strong></p>

```shell Create a Vue app
npm create vite@latest my-app -- --template vue
cd my-app
npm install
```

</div>

<div class="confection-target" data-target="angular">
<p class="confection-target-name"><strong>Angular</strong></p>

```shell Create an Angular app
npx @angular/cli@latest new my-app
cd my-app
```

</div>

<div class="confection-target" data-target="astro">
<p class="confection-target-name"><strong>Astro</strong></p>

```shell Create an Astro app
npm create astro@latest my-app -- --template minimal --install --no-git
cd my-app
```

</div>

<div class="confection-target" data-target="ember">
<p class="confection-target-name"><strong>Ember</strong></p>

Create the app with [Ember's quick start](https://guides.emberjs.com/release/getting-started/quick-start/). Then go on with step 1 of [Add confection to an existing project](/oss/confection/how-to-use#existing), which has the steps for Ember.

</div>

<div class="confection-target" data-target="solid">
<p class="confection-target-name"><strong>SolidJS</strong></p>

Create the app with [the SolidJS quick start](https://docs.solidjs.com/quick-start). Then go to step 1 of [Add confection to an existing project](/oss/confection/how-to-use#existing).

</div>

<div class="confection-target" data-target="html">
<p class="confection-target-name"><strong>Plain HTML</strong></p>

```shell Create a folder for plain HTML pages
mkdir my-app
cd my-app
npm init -y
```

</div>

<div class="confection-target" data-target="react vue angular astro html">

<h3 class="confection-step">Step 2. Build the library in the app</h3>

Save [the brand file](/oss/confection/how-to-use#brand) as `brand.json` in `my-app`. Then run the commands of [Build the library](/oss/confection/how-to-use#commands) there.

<h3 class="confection-step">Step 3. Show the first buttons</h3>

Work in the folder `my-app`. If the start command prints another address than the one below, open that one.

</div>

<div class="confection-target" data-target="react">
<p class="confection-target-name"><strong>React</strong></p>

Replace everything in `src/main.jsx` with the code below. The first line loads your brand's styles once for the whole app. The button component comes from `design-system/react`.

**src/main.jsx**

```javascript src/main.jsx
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

createRoot(document.getElementById('root')).render(<App />);
```

Then start the app.

```shell Start the React app
npm run dev
```

Open `http://localhost:5173` in your browser. The Save and Cancel buttons use your brand's colors and font. Click Save to log `Saved` or Cancel to log `Cancelled` in the browser console.

</div>

<div class="confection-target" data-target="vue">
<p class="confection-target-name"><strong>Vue</strong></p>

Replace everything in `src/main.js` with the code below. It loads your brand's styles once for the whole app.

**src/main.js**

```javascript src/main.js
import 'design-system/styles.css';
import { createApp } from 'vue';
import App from './App.vue';

createApp(App).mount('#app');
```

Replace everything in `src/App.vue` with the code below. It imports the button component from `design-system/vue` and uses it for Save and Cancel.

**src/App.vue**

```markup src/App.vue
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

Then start the app.

```shell Start the Vue app
npm run dev
```

Open `http://localhost:5173` in your browser. The Save and Cancel buttons use your brand's colors and font. Click Save to log `Saved` or Cancel to log `Cancelled` in the browser console.

</div>

<div class="confection-target" data-target="angular">
<p class="confection-target-name"><strong>Angular</strong></p>

Build the library inside your Angular app because confection writes the Angular files only when Angular is installed there. If `packages/design-system/angular` is missing, run the `npx confection build` command again in your app's folder.

In `angular.json`, find `build`, then `options`, then the `styles` list. Add the first style entry shown below at the start of that list.

**angular.json**

```javascript angular.json
"styles": [
  "design-system/styles.css",
  "src/styles.css"
]
```

Replace everything in `src/main.ts` with the code below. It starts the app with a small component that imports `CfButton` from `design-system/angular`.

**src/main.ts**

```javascript src/main.ts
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

Then start the app.

```shell Start the Angular app
npm start
```

Open `http://localhost:4200` in your browser. The Save and Cancel buttons use your brand's colors and font. Click Save to log `Saved` or Cancel to log `Cancelled` in the browser console.

</div>

<div class="confection-target" data-target="astro">
<p class="confection-target-name"><strong>Astro</strong></p>

Replace everything in `astro.config.mjs` with the code below. It makes Astro write the finished components into each page, so visitors see them before any script runs.

**astro.config.mjs**

```javascript astro.config.mjs
import { defineConfig } from 'astro/config';
import confection from 'design-system/astro';

export default defineConfig({ integrations: [confection()] });
```

Replace everything in `src/pages/index.astro` with the code below. It loads your brand's styles and takes the button component from `design-system/astro/components`.

**src/pages/index.astro**

```markup src/pages/index.astro
---
import 'design-system/styles.css';
import { CfButton } from 'design-system/astro/components';
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>My app</title>
  </head>
  <body>
    <div class="cf-cluster">
      <CfButton id="save">Save</CfButton>
      <CfButton id="cancel" variant="secondary">Cancel</CfButton>
    </div>
    <script>
      document.querySelector('#save')?.addEventListener('click', () => console.log('Saved'));
      document.querySelector('#cancel')?.addEventListener('click', () => console.log('Cancelled'));
    </script>
  </body>
</html>
```

Then start the app.

```shell Start the Astro app
npm run dev
```

Open `http://localhost:4321` in your browser. The Save and Cancel buttons use your brand's colors and font. Click Save to log `Saved` or Cancel to log `Cancelled` in the browser console.

</div>

<div class="confection-target" data-target="html">
<p class="confection-target-name"><strong>Plain HTML</strong></p>

Create `index.html` next to `package.json`. It loads `styles.css` and one script from `packages/design-system`. `loadConfection()` lets the browser recognize every library element, including `<cf-button>`.

**index.html**

```markup index.html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>My app</title>
    <link rel="stylesheet" href="packages/design-system/styles.css" />
    <script type="module">
      import { loadConfection } from './packages/design-system/html/confection.js';
      loadConfection();
    </script>
  </head>
  <body>
    <div class="cf-cluster">
      <cf-button>Save</cf-button>
      <cf-button variant="secondary">Cancel</cf-button>
    </div>
  </body>
</html>
```

Then start a small local web server.

```shell Start a local web server
npx vite
```

Open `http://localhost:5173` to see Save and Cancel in your brand's colors and font. Opening `index.html` from disk fails because browsers block module scripts at `file://` addresses.

</div>

## Add confection to an existing project {#existing}

<div class="confection-target-choice" hidden><p>Choose the framework of your app. The steps below change with it.</p><fieldset class="confection-segments"><legend>Build target</legend><label><input type="radio" name="confection-target-existing" value="react"><span>React</span></label><label><input type="radio" name="confection-target-existing" value="vue"><span>Vue</span></label><label><input type="radio" name="confection-target-existing" value="angular"><span>Angular</span></label><label><input type="radio" name="confection-target-existing" value="astro"><span>Astro</span></label><label><input type="radio" name="confection-target-existing" value="ember"><span>Ember</span></label><label><input type="radio" name="confection-target-existing" value="solid"><span>SolidJS</span></label><label><input type="radio" name="confection-target-existing" value="html"><span>Plain HTML</span></label></fieldset></div>

<h3 class="confection-step">Step 1. Check your app</h3>

Open a terminal in your app's folder.

<div class="confection-target" data-target="react">
<p class="confection-target-name"><strong>React</strong></p>

You need React 18 or newer.

</div>

<div class="confection-target" data-target="vue">
<p class="confection-target-name"><strong>Vue</strong></p>

You need Vue 3.4.38 or newer.

</div>

<div class="confection-target" data-target="angular">
<p class="confection-target-name"><strong>Angular</strong></p>

You need Angular 22.

</div>

<div class="confection-target" data-target="astro">
<p class="confection-target-name"><strong>Astro</strong></p>

You need Astro 7.

</div>

<div class="confection-target" data-target="ember">
<p class="confection-target-name"><strong>Ember</strong></p>

You need Ember 7, Embroider with Vite, and components written in `.gjs` or `.gts` files.

</div>

<div class="confection-target" data-target="solid">
<p class="confection-target-name"><strong>SolidJS</strong></p>

You need SolidJS 2.0 or later to import from `design-system/solid`. On SolidJS 1.9, import from `design-system/solid-1`.

</div>

<div class="confection-target" data-target="html">
<p class="confection-target-name"><strong>Plain HTML</strong></p>

If the folder has no `package.json`, this command creates it.

```shell Create package.json for plain HTML
npm init -y
```

</div>

<h3 class="confection-step">Step 2. Build the library in the app</h3>

Save [the brand file](/oss/confection/how-to-use#brand) as `brand.json` next to `package.json`. Then run the commands of [Build the library](/oss/confection/how-to-use#commands). They add files and dependencies, and change none of your app's code.

<h3 class="confection-step">Step 3. Load the styles and add a button</h3>

Your files stay as they are, apart from a few new lines. The library's styles also set the page's font, colors and links, and remove the browser's margins around headings, paragraphs and lists.

Your own CSS wins wherever it sets the same thing. This also holds for CSS inside `@layer`, as long as the library's styles load first.

<div class="confection-target" data-target="react">
<p class="confection-target-name"><strong>React</strong></p>

Add this line at the top of the file that starts your app, such as `src/main.jsx` or `src/main.tsx`. It comes before the import of your own styles.

```javascript At the top of the file that starts your app
import 'design-system/styles.css';
```

Import the button in the file of the component that shows it.

```javascript At the top of your component's file
import { CfButton } from 'design-system/react';
```

Put the button in what the component returns. Define a `save` function in your component, or use one you have. It runs on a click.

```markup In your component
<CfButton onClick={save}>Save</CfButton>
```

</div>

<div class="confection-target" data-target="vue">
<p class="confection-target-name"><strong>Vue</strong></p>

Add this line at the top of the file that starts your app, such as `src/main.js` or `src/main.ts`. It comes before the import of your own styles.

```javascript At the top of the file that starts your app
import 'design-system/styles.css';
```

Import the button in the `<script setup>` of the component that shows it.

```javascript In script setup of your component
import { CfButton } from 'design-system/vue';
```

Put the button in the `<template>`. Define a `save` function in your component, or use one you have. It runs on a click.

```markup In the template of your component
<cf-button @click="save">Save</cf-button>
```

</div>

<div class="confection-target" data-target="angular">
<p class="confection-target-name"><strong>Angular</strong></p>

In `angular.json`, find `build`, then `options`, then the `styles` list. Add this entry at the start of the list, before your own styles.

```javascript In the styles list of angular.json
"design-system/styles.css",
```

Import the button in the file of the component that shows it.

```javascript At the top of your component's file
import { CfButton } from 'design-system/angular';
```

Add `CfButton` to the `imports` list of that component, or of its module if you use modules. Then put the button in the template. Define a `save()` method in your component, or use one you have. It runs on a click.

```markup In your component's template
<cf-button (click)="save()">Save</cf-button>
```

</div>

<div class="confection-target" data-target="astro">
<p class="confection-target-name"><strong>Astro</strong></p>

Add this import at the top of `astro.config.mjs`.

```javascript At the top of astro.config.mjs
import confection from 'design-system/astro';
```

Add the integration to your config. This is a config with nothing else in it. If yours already has a list of `integrations`, add `confection()` to that list.

```javascript Your config in astro.config.mjs
export default defineConfig({ integrations: [confection()] });
```

Add these lines between the two `---` lines at the top of your page. If the page has none, write both lines too. If you have a layout that every page uses, put the line with the styles there.

```javascript At the top of your page
import 'design-system/styles.css';
import { CfButton } from 'design-system/astro/components';
```

Put the button where you want it in the page. To act on a click, find the button by its `id` in a `<script>` of the page and add a `click` listener.

```markup In your page
<CfButton id="save">Save</CfButton>
```

</div>

<div class="confection-target" data-target="ember">
<p class="confection-target-name"><strong>Ember</strong></p>

Add this line at the top of the file that starts your app, before the import of your own styles.

```javascript At the top of the file that starts your app
import 'design-system/styles.css';
```

Import the button in the file of the component that shows it.

```javascript At the top of your component's file
import { on } from '@ember/modifier';
import { CfButton } from 'design-system/ember';
```

Put the button in the `<template>`. Define `save` in the same file. It runs on a click. Pass settings as arguments that start with `@`, as in `@variant="secondary"`.

```markup In the template of your component
<CfButton {{on "click" save}}>Save</CfButton>
```

</div>

<div class="confection-target" data-target="solid">
<p class="confection-target-name"><strong>SolidJS</strong></p>

Add this line at the top of the file that starts your app, before the import of your own styles.

```javascript At the top of the file that starts your app
import 'design-system/styles.css';
```

Import the button in the file of the component that shows it.

```javascript At the top of your component's file
import { CfButton } from 'design-system/solid';
```

On SolidJS 1.9, import `CfButton` from `design-system/solid-1` instead of `design-system/solid`.

Put the button in what the component returns. Define a `save` function in your component, or use one you have. It runs on a click.

```markup In your component
<CfButton onClick={save}>Save</CfButton>
```

</div>

<div class="confection-target" data-target="html">
<p class="confection-target-name"><strong>Plain HTML</strong></p>

Add these lines to the `<head>` of your page. If the page is in another folder than `package.json`, change the two paths to match.

```markup In the head of your page
<link rel="stylesheet" href="packages/design-system/styles.css" />
<script type="module">
  import { loadConfection } from './packages/design-system/html/confection.js';
  loadConfection();
</script>
```

Put the button where you want it in the `<body>`.

```markup In the body of your page
<cf-button>Save</cf-button>
```

</div>

<h3 class="confection-step">Step 4. Start your app</h3>

Start your app as you always do and open the page you changed. It shows a Save button in your brand's colors and font.

<div class="confection-target" data-target="html">
<p class="confection-target-name"><strong>Plain HTML</strong></p>

If you open a page from disk, the browser blocks its script. Start a small local web server in the folder with `package.json` and open the address it prints.

```shell Start a local web server for plain HTML
npx vite
```

</div>

## Build for several targets from one brand file {#many}

Several apps can share one library, whatever their frameworks. One build writes the components for every target, those for Angular when Angular is installed, and a change in `brand.json` reaches all of the apps.

Each app takes its part of the library.

| Target     | Where the components come from   |
| ---------- | -------------------------------- |
| React      | `design-system/react`            |
| Vue        | `design-system/vue`              |
| Angular    | `design-system/angular`          |
| Astro      | `design-system/astro/components` |
| Ember      | `design-system/ember`            |
| SolidJS    | `design-system/solid`            |
| SolidJS 1  | `design-system/solid-1`          |
| Plain HTML | `packages/design-system/html/`   |

<h3 class="confection-step">Apps in one repository</h3>

Keep the brand file and the library at the top of the repository, next to the folder with your apps. This example has a React app named `shop` and a Vue app named `admin`. Create your apps before you build.

```shell The files in the repository
my-company/
|-- brand.json               # The one brand file.
|-- package.json             # Names the folder with your apps.
|-- packages/design-system/  # confection writes this folder.
`-- apps/
    |-- shop/                # React
    `-- admin/               # Vue
```

For this setup, list the apps as [npm workspaces](https://docs.npmjs.com/cli/using-npm/workspaces) in the `package.json` at the top. npm then installs React and Vue where both the apps and the library find them. Without this, a React app shows none of the components.

```javascript package.json at the top of the repository
{
  "name": "my-company",
  "private": true,
  "workspaces": ["apps/*"]
}
```

Run these commands at the top of the repository. If one of the apps uses Angular, run `npm install` before them. The last command connects the library to both apps.

```shell Build once and connect the library to two apps
npm install --save-dev confection
npx confection build brand.json --out packages/design-system
npm install ./packages/design-system --workspace apps/shop --workspace apps/admin
```

In each app, load the styles and add a button as in step 3 of [Add confection to an existing project](/oss/confection/how-to-use#existing). Choose the framework of that app there.

If one of the apps uses Angular and `packages/design-system/angular/` is missing, run the build again in the folder of that app. Write `../../` in front of the path of the brand file and the path of the library.

<h3 class="confection-step">Apps in different repositories</h3>

Build the library in one place and pack it into an npm archive. If one of the apps uses Angular, build it in that app.

```shell Pack the library
cd packages/design-system
npm pack
```

This writes `design-system-0.0.0.tgz` (10 MB). Copy the archive next to `package.json` in each app, then install it there. For plain HTML, copy the folder `packages/design-system/` itself.

```shell Install the archive in an app's folder
npm install ./design-system-0.0.0.tgz
```

After a change of the brand, build and pack again, and install the new archive in each app. You can also publish the library to your company's own npm registry.

## Change the brand {#change}

Change a `hex` value in `brand.json` and save the file. Then build the library again, in the same folder and with the same paths as the first time.

```shell Rebuild the library
npx confection build brand.json --out packages/design-system
```

This one build updates every target. Reload the page to see the new color. The existing link gives every connected app the updated library without another npm install or a change to its code.

## Make a component of your own {#own}

You copy the contact form and its script from page to page. For an app in another framework, you rewrite both. Put the form in one folder and your usual build gives you one tag and one event for plain HTML and every supported framework.

<h3 class="confection-step">Step 1. Define the contact form</h3>

In the folder with `brand.json`, create `components/contact-us/`. Save the next three files in `contact-us/`.

```javascript component.json
{
  "description": "A contact form for questions.",
  "settings": {
    "heading": { "type": "text", "default": "Contact us", "description": "Title above the fields." }
  },
  "state": { "sent": false },
  "events": { "send": "The email address and question entered on the form." },
  "stopsEvents": true,
  "samples": [{ "name": "Support", "settings": { "heading": "Ask support" }, "html": "" }]
}
```

<h3 class="confection-step">Step 2. Add the fields and handle Send</h3>

```markup template.html
<div class="cf-stack">
  <h2 class="cf-section-heading">{heading}</h2>
  <cf-form if="!sent" on-cf-submit="submit">
    <form novalidate class="cf-stack">
      <cf-text-input name="email" label="Email address" type="email" required></cf-text-input>
      <cf-textarea name="question" label="Question" required></cf-textarea>
      <cf-button type="submit">Send</cf-button>
    </form>
  </cf-form>
  <p if="sent">Thank you.</p>
</div>
```

With `stopsEvents` set to `true`, the form's `cf-submit` event stays inside the component. The handler passes the answers to the page.

```javascript handlers.js
export function submit({ event, values, send }) {
  event.preventDefault();
  send('send', event.detail.answers);
  values.sent = true;
}
```

<h3 class="confection-step">Step 3. Include the form in the build</h3>

Insert this line after the opening `{` in `brand.json`.

```javascript In brand.json
  "components": ["./components"],
```

Run the build from the folder that holds `brand.json`.

```shell Rebuild the library
npx confection build brand.json --out packages/design-system
```

<h3 class="confection-step">Step 4. Use the form on a page</h3>

Put this in the body of a plain HTML page that already loads the library with `loadConfection()`.

```markup In the body of the page with the form
<cf-contact-us id="contact"></cf-contact-us>
<script>
  document.getElementById('contact').addEventListener('cf-send', (event) => {
    console.log(event.detail);
  });
</script>
```

Reload the page to see "Contact us" in your brand's colors and fonts. Fill in both fields and click Send. "Thank you." replaces the fields, and the browser console shows the email address and question.

In the component library, the form's page shows the sample with the heading "Ask support".

For named slots, repeated fields, styles and build checks, see the [full component reference](https://github.com/BlueRival/confection/blob/main/CUSTOM-COMPONENTS.md).

## Questions about the library folder {#questions}

<h3 class="confection-step">Do I copy the output into my app?</h3>

No. Your app reads the generated folder through the link in `node_modules/`. The app's build includes the parts you use in the files you deploy.

<h3 class="confection-step">Does the folder have to be there?</h3>

Yes while you develop and build your app. The server that runs the built app only needs the build output.

```shell Build your app
npm run build
```

Deploy `dist/`, or the output folder your framework writes. It holds everything the built app needs. If you serve plain HTML without a build, the library files must be available at the addresses in `index.html`, either on your server or on a CDN.

<h3 class="confection-step">Does the folder go into git?</h3>

Either way works. A simple setup is to commit only `brand.json` for the library and add `packages/design-system/` to `.gitignore`. Keep the app's `package.json` and `package-lock.json` in Git as usual.

To generate the library on every app build, add the following to `scripts` in your app's `package.json` alongside your existing `build` script.

```javascript package.json
"design-system": "confection build brand.json --out packages/design-system",
"prebuild": "npm run design-system",
```

npm runs `prebuild` automatically before `build`. These two commands are enough on the build server, even when `packages/design-system/` is missing at the start of the install.

```shell Install dependencies and build on the server
npm ci
npm run build
```

After you clone the app, run `npm run design-system` once before you start it.

You can also commit `packages/design-system/` and skip the `prebuild` entry. The folder takes 48 MB on disk. Other machines can then build your app without rebuilding the library.

<h3 class="confection-step">Can I serve the library from a CDN, apart from my app?</h3>

Yes, for plain HTML and for any page that uses the components as HTML tags. Upload the whole `packages/design-system/` folder so its contents sit under a versioned address such as `https://cdn.example.com/design-system/1.0.0/`.

Before you change the page, run the next command. It prints a checksum of `packages/design-system/styles.css` that starts with `sha384-`. Copy it. With this value in your page, the browser refuses to load `styles.css` if someone changes it on the CDN.

```shell Print the checksum, in your app's folder
node -p "'sha384-' + crypto.createHash('sha384').update(fs.readFileSync('packages/design-system/styles.css')).digest('base64')"
```

Replace `PASTE_THE_PRINTED_VALUE` in `integrity` with the printed value. Use your own CDN address in the page. If a new build changes `styles.css`, generate a new checksum and update `integrity`.

```markup index.html
<link rel="stylesheet" href="https://cdn.example.com/design-system/1.0.0/styles.css" integrity="PASTE_THE_PRINTED_VALUE" crossorigin="anonymous" />
<script type="module">
  import { loadConfection } from 'https://cdn.example.com/design-system/1.0.0/html/confection.js';
  loadConfection();
</script>
```

The CDN must send the `Access-Control-Allow-Origin` header with your app's address, such as `https://my-app.example.com`, or `*`. Without the header, browsers block the styles, scripts and fonts.

Upload each new library version to a new path. Your app moves to that version when you change the address in the page.

The React, Vue, Angular, Astro, Ember and SolidJS components need no separate CDN. The app's build puts them in its own files, which you can serve from a CDN with the rest of your app.

<h3 class="confection-step">How do I load only the components a page uses?</h3>

In every framework, a page loads only the components your app uses. In plain HTML, `loadConfection()` registers every component and makes more than 300 requests. To load less, import each component your page uses instead.

```markup index.html
<script type="module">
  import { defineCustomElement as defineButton } from './packages/design-system/html/cf-button.js';
  defineButton();
</script>
```

<h3 class="confection-step">How do I remove it?</h3>

Uninstall the library and the build tool from your app.

```shell Uninstall both packages
npm uninstall design-system confection
```

Delete `packages/design-system/` and `brand.json`. Remove the library's imports, tags and stylesheet links from your app. If you added the `design-system` and `prebuild` entries to `package.json`, remove them too.

<div class="confection-request">
<h3>When your app needs one more component</h3>
<p>An app can need something that no ready-made library has. You can ask BlueRival for a custom component that works with your confection library.</p>
<p><a class="br-button br-button--primary" href="mailto:support@bluerival.com?subject=Custom%20component%3A%20How%20to%20use%20page%2C%20after%20the%20questions">Request a custom component</a></p>
</div>

## Next steps {#next}

- [Demo component library in nine styles](/oss/confection/demo-library)
- [Parcel app, a sample back office app](/oss/confection/big-demo-app)
- [Full confection documentation](https://github.com/BlueRival/confection#readme)
