## What you'll build {#goal}

confection takes your company's colors, fonts, corners and line thickness and builds a component library: over 250 ready-made parts for web apps and pages. Your apps share one look, and your team doesn't build the same buttons and tables again for each app.

- [Start a new project](/oss/confection/how-to-use#new) creates an app that uses the library from its first page.
- [Add confection to an existing project](/oss/confection/how-to-use#existing) keeps the app you have and adds the library to it.

Both sections start with the same brand file and end with buttons in your company's colors and font on the screen. Both cover plain HTML, React, Vue, Angular and Astro. The section for an existing project also covers Ember and SolidJS.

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

## Start a new project {#new}

<h3 class="confection-step">Step 1. Create the app</h3>

Run the commands for your framework in the folder where you keep your projects. They create a folder named `my-app` and enter it. To use another name, replace `my-app` in each command.

**React**

```shell Create a React app
npm create vite@latest my-app -- --template react
cd my-app
npm install
```

**Vue**

```shell Create a Vue app
npm create vite@latest my-app -- --template vue
cd my-app
npm install
```

**Angular**

```shell Create an Angular app
npx @angular/cli@latest new my-app
cd my-app
```

**Astro**

```shell Create an Astro app
npm create astro@latest my-app -- --template minimal --install --no-git
cd my-app
```

**Plain HTML**

```shell Create a folder for plain HTML pages
mkdir my-app
cd my-app
npm init -y
```

If a tool offers to start the app at once, choose no. The app starts in step 4.

<h3 class="confection-step">Step 2. Add the brand file</h3>

Save [the brand file](/oss/confection/how-to-use#brand) as `brand.json` in `my-app`, next to `package.json`.

<h3 class="confection-step">Step 3. Build the library</h3>

Run these commands in `my-app`. [What the commands do](/oss/confection/how-to-use#commands) explains each one.

```shell Install confection, build the library and connect it to your app
npm install --save-dev confection
npx confection build brand.json --out packages/design-system
npm install ./packages/design-system
```

<h3 class="confection-step">Step 4. Show the first buttons</h3>

Open the section for your framework. Replace the contents of the named files, then start the app and open it in your browser.

<details class="confection-fold">
<summary>VanillaJS</summary>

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

```shell Start a local web server
npx vite
```

Run `npx vite` to start a small local web server. Open `http://localhost:5173` to see Save and Cancel in your brand's colors and font. Opening `index.html` from disk fails because browsers block module scripts at `file://` addresses.

</details>

<details class="confection-fold">
<summary>Angular</summary>

Build the library inside your Angular app because confection writes the Angular files only when Angular is installed there. If `packages/design-system/angular` is missing, run the `npx confection build` command from step 3 again in your app's folder.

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

```shell Start the Angular app
npm start
```

Run `npm start`, then open `http://localhost:4200` in your browser. The Save and Cancel buttons use your brand's colors and font. Click Save to log `Saved` or Cancel to log `Cancelled` in the browser console.

</details>

<details class="confection-fold">
<summary>React</summary>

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

```shell Start the React app
npm run dev
```

Run `npm run dev`, then open `http://localhost:5173` in your browser. The Save and Cancel buttons use your brand's colors and font. Click Save to log `Saved` or Cancel to log `Cancelled` in the browser console.

</details>

<details class="confection-fold">
<summary>Vue</summary>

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

```shell Start the Vue app
npm run dev
```

Run `npm run dev`, then open `http://localhost:5173` in your browser. The Save and Cancel buttons use your brand's colors and font. Click Save to log `Saved` or Cancel to log `Cancelled` in the browser console.

</details>

<details class="confection-fold">
<summary>Astro</summary>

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

```shell Start the Astro app
npm run dev
```

Run `npm run dev`, then open `http://localhost:4321` in your browser. The Save and Cancel buttons use your brand's colors and font. Click Save to log `Saved` or Cancel to log `Cancelled` in the browser console.

</details>

## Add confection to an existing project {#existing}

<h3 class="confection-step">Step 1. Open your app's folder</h3>

The library works with React 18 or newer, Vue 3.4.38 or newer, Angular 22, Astro 7, Ember 7 and SolidJS 1.9. Open a terminal in the folder that holds your app's `package.json`.

If a site of plain HTML has no `package.json`, create one.

```shell Create package.json for plain HTML
npm init -y
```

<h3 class="confection-step">Step 2. Add the brand file</h3>

Save [the brand file](/oss/confection/how-to-use#brand) as `brand.json` next to `package.json`.

<h3 class="confection-step">Step 3. Build the library</h3>

Run these commands in the same folder. They add files and dependencies, and change none of your app's code. [What the commands do](/oss/confection/how-to-use#commands) explains each one.

```shell Install confection, build the library and connect it to your app
npm install --save-dev confection
npx confection build brand.json --out packages/design-system
npm install ./packages/design-system
```

<h3 class="confection-step">Step 4. Load the styles and add a button</h3>

Your files stay as they are, apart from a few new lines. The library's styles also set the page's font, colors and links, and remove the browser's margins around headings, paragraphs and lists.

Your own CSS wins wherever it sets the same thing. This also holds for CSS inside `@layer`, as long as the library's styles load first.

Open the section for your framework.

<details class="confection-fold">
<summary>Existing VanillaJS page</summary>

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

</details>

<details class="confection-fold">
<summary>Existing Angular app</summary>

In `angular.json`, find `build`, then `options`, then the `styles` list. Add this entry at the start of the list, before your own styles.

```javascript In the styles list of angular.json
"design-system/styles.css",
```

Import the button in the file of the component that shows it.

```javascript At the top of your component's file
import { CfButton } from 'design-system/angular';
```

Add `CfButton` to the `imports` list of that component, or of its module if you use modules. Then put the button in the template. `save()` is a method of your component that runs on a click.

```markup In your component's template
<cf-button (click)="save()">Save</cf-button>
```

</details>

<details class="confection-fold">
<summary>Existing React app</summary>

Add this line at the top of the file that starts your app, such as `src/main.jsx` or `src/main.tsx`. It comes before the import of your own styles.

```javascript At the top of the file that starts your app
import 'design-system/styles.css';
```

Import the button in the file of the component that shows it.

```javascript At the top of your component's file
import { CfButton } from 'design-system/react';
```

Put the button in what the component returns. `save` is a function of your component that runs on a click.

```markup In your component
<CfButton onClick={save}>Save</CfButton>
```

</details>

<details class="confection-fold">
<summary>Existing Vue app</summary>

Add this line at the top of the file that starts your app, such as `src/main.js` or `src/main.ts`. It comes before the import of your own styles.

```javascript At the top of the file that starts your app
import 'design-system/styles.css';
```

Import the button in the `<script setup>` of the component that shows it.

```javascript In script setup of your component
import { CfButton } from 'design-system/vue';
```

Put the button in the `<template>`. `save` is a function of your component that runs on a click.

```markup In the template of your component
<cf-button @click="save">Save</cf-button>
```

</details>

<details class="confection-fold">
<summary>Existing Astro site</summary>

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

</details>

<details class="confection-fold">
<summary>Existing Ember app</summary>

Your app needs Embroider with Vite, and components written in `.gjs` or `.gts` files.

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

</details>

<details class="confection-fold">
<summary>Existing SolidJS app</summary>

Add this line at the top of the file that starts your app, before the import of your own styles.

```javascript At the top of the file that starts your app
import 'design-system/styles.css';
```

Import the button in the file of the component that shows it.

```javascript At the top of your component's file
import { CfButton } from 'design-system/solid';
```

Put the button in what the component returns. `save` is a function of your component that runs on a click.

```markup In your component
<CfButton onClick={save}>Save</CfButton>
```

</details>

<h3 class="confection-step">Step 5. Start your app</h3>

Start your app as you always do and open the page you changed. It shows a Save button in your brand's colors and font.

If you open a plain HTML page from disk, the browser blocks its script. Start a small local web server in the folder with `package.json` and open the address it prints.

```shell Start a local web server for plain HTML
npx vite
```

## What the commands do {#commands}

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
- `angular/` holds the Angular components. It appears only when you run the library build inside an Angular app.
- `package.json` makes the folder an npm package. Its name, `design-system`, comes from the folder name.

<h3 class="confection-step">npm install ./packages/design-system</h3>

This connects the library to your app, and you run it once. The leading `./` tells npm to use the folder on your disk and skip the online registry for this package. Plain HTML pages read the folder directly and don't need this command.

- In the app's `package.json`, npm adds `"design-system": "file:packages/design-system"` to `dependencies`.
- In `node_modules/`, npm creates a link named `design-system` that points to `packages/design-system/`. Nothing is copied.

An import such as `import ... from 'design-system/react'` now follows that link into the library's `react/` folder. After you rebuild the library, the same link gives your app the new version.

## Change the brand {#change}

Change a `hex` value in `brand.json`, save the file and build the library again.

```shell Rebuild the library
npx confection build brand.json --out packages/design-system
```

Reload the page to see the new color. The existing link gives your app the updated library without another npm install or a change to your app's code.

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

<h3 class="confection-step">Can several apps use one library?</h3>

Yes. To share the library you built, enter the generated folder and pack it into an npm archive. For Angular apps, build the library in an Angular app first.

```shell Pack the library, starting in your app's folder
cd packages/design-system
npm pack
```

This writes `design-system-0.0.0.tgz` (9 MB) in `packages/design-system/`. Copy the archive next to `package.json` in the other app, then install it there.

```shell Install the archive in the other app's folder
npm install ./design-system-0.0.0.tgz
```

In one repository, each app can install the shared folder using its own relative path. For example, if the library is at `packages/design-system/` and the app is at `apps/my-app/`, install it from the app folder.

```shell Install the shared library in apps/my-app
npm install ../../packages/design-system
```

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
- [Parcel app, a sample back office app](/oss/confection/parcel-demo-app)
- [Full confection documentation](https://github.com/BlueRival/confection#readme)
