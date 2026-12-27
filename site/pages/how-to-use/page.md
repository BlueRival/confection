## What you'll build {#goal}

confection takes your company's colors, fonts, corners and line thickness and builds a component library: over 300 ready-made parts for web apps and pages. Your apps share one look, and your team doesn't build the same buttons and tables again for each app.

Start with an app that doesn't use the library. Follow the steps for plain HTML, React, Vue or Angular to show Save and Cancel buttons in your company's colors and font. The guide ends with answers to questions about the library's files.

The examples use a made-up app so you can see every command and file in full. The app is called `support-desk`. If you have your own app, follow the same steps in its folder.

## How the library fits into your app {#what}

Put `brand.json` in your app's folder. This brand file sets the colors and fonts, how round the corners are and how thick the lines are. The `confection build` command reads it and writes the library to `packages/design-system` inside that folder.

Connect your app to the library folder once. Your app's own build then takes the parts you use from that folder and puts them in the files you publish.

The drawing shows where to find the brand file, the library folder and the example app's own code after you build the library.

```shell The files of support-desk
support-desk/
|-- brand.json               # You write this file.
|-- packages/design-system/  # confection writes this folder. Never edit it.
|-- src/                     # Your app's code.
`-- package.json             # Your app's dependencies and scripts.
```

## Before you start {#before}

You'll need an app and Node.js 22.18.0 or newer. If you already have an app, use the folder with its `package.json` wherever this guide says `support-desk`.

```shell Check Node.js in support-desk or in its parent folder before creating the app
node --version
```

If you need a new app, choose one of the next three commands. Run it in the folder where you want to create `support-desk`.

**React**

```shell Create a React app from the parent folder of support-desk
npm create vite@latest support-desk -- --template react
```

**Vue**

```shell Create a Vue app from the parent folder of support-desk
npm create vite@latest support-desk -- --template vue
```

**Angular**

```shell Create an Angular app from the parent folder of support-desk
npx @angular/cli@latest new support-desk
```

Once the command creates your app, enter its folder and install its dependencies.

```shell Enter support-desk from its parent folder and install dependencies
cd support-desk
npm install
```

For plain HTML, start with a folder named `support-desk` containing an `index.html` file. If the folder has no `package.json`, create one.

```shell Create package.json in support-desk
npm init -y
```

## Build and use the support-desk library {#steps}

<h3 class="confection-step">Step 1. Install confection</h3>

Install confection as a development tool. You use it to generate the library. The deployed `support-desk` app runs without the tool.

```shell Install confection in support-desk
npm install --save-dev confection
```

<h3 class="confection-step">Step 2. Create brand.json</h3>

Create `brand.json` next to `package.json` in `support-desk`. Paste the following into the new file.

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

<h3 class="confection-step">Step 3. Build the component library</h3>

The build takes half a minute. The `--out` option names the output folder, and confection creates it for you.

```shell Build the library in support-desk
npx confection build brand.json --out packages/design-system
```

Inside `support-desk/packages/design-system/` you'll find these files and folders.

- `styles.css` defines the library's colors, fonts and spacing.
- `fonts/` holds the font files.
- `html/` holds components you can use as HTML tags.
- `react/` and `vue/` hold the components you can import in React and Vue.
- `angular/` holds the Angular components. It appears only when you run the library build inside an Angular app.
- `package.json` makes the folder an npm package. Its name, `design-system`, comes from the folder name.

<h3 class="confection-step">Step 4. Connect the library to your app</h3>

Run this once in `support-desk`. The leading `./` tells npm to use the folder on your disk and skip the online registry for this package.

```shell Connect the local library in support-desk
npm install ./packages/design-system
```

- In the app's `package.json`, npm adds `"design-system": "file:packages/design-system"` to `dependencies`.
- In `node_modules/`, npm creates a link named `design-system` that points to `packages/design-system/`. Nothing is copied.

An import such as `import ... from 'design-system/react'` now follows that link into the library's `react/` folder. After you rebuild the library, the same link gives `support-desk` the new version.

<h3 class="confection-step">Step 5. Use a component</h3>

Open the section for your framework or plain HTML. Replace the contents of the named files in `support-desk`, then start the app and open it in your browser.

<details class="confection-fold">
<summary>VanillaJS</summary>

Create `index.html` next to `package.json`. It loads `styles.css` and one script from `packages/design-system`. `loadConfection()` lets the browser recognize every library element, including `<cf-button>`. For plain HTML, skip the `npm install` in step 4.

**index.html**

```markup index.html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Support desk</title>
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

```shell Start a local web server in support-desk
npx vite
```

In `support-desk`, run `npx vite` to start a small local web server. Open `http://localhost:5173` to see Save and Cancel in your brand's colors and font. Opening `index.html` from disk fails because browsers block module scripts at `file://` addresses.

</details>

<details class="confection-fold">
<summary>Angular</summary>

Build the library inside your Angular app because confection writes the Angular files only when Angular is installed there. If `packages/design-system/angular` is missing, rerun the build from step 3 in `support-desk`.

In `angular.json`, find `build`, then `options`, then the `styles` list. Add the first style entry shown below at the start of that list.

**angular.json**

```javascript angular.json
"styles": [
  "design-system/styles.css",
  "src/styles.css"
]
```

For a first try, replace everything in `src/main.ts` with the code below. It starts the app with a small component that imports `CfButton` from `design-system/angular`. In your own app, import `CfButton` in the component that shows the button.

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

```shell Start the Angular app in support-desk
npm start
```

In `support-desk`, run `npm start`, then open `http://localhost:4200` in your browser. The Save and Cancel buttons use your brand's colors and font. Click Save to log `Saved` or Cancel to log `Cancelled` in the browser console.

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

```shell Start the React app in support-desk
npm run dev
```

In `support-desk`, run `npm run dev`, then open `http://localhost:5173` in your browser. The Save and Cancel buttons use your brand's colors and font. Click Save to log `Saved` or Cancel to log `Cancelled` in the browser console.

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

```shell Start the Vue app in support-desk
npm run dev
```

In `support-desk`, run `npm run dev`, then open `http://localhost:5173` in your browser. The Save and Cancel buttons use your brand's colors and font. Click Save to log `Saved` or Cancel to log `Cancelled` in the browser console.

</details>

If you already have an app, keep your files. Copy only the line that loads the styles, the component import, and the button tag from the example.

<h3 class="confection-step">Step 6. Change the brand</h3>

Change a color in `support-desk/brand.json`, save the file and build the library again.

```shell Rebuild the library in support-desk
npx confection build brand.json --out packages/design-system
```

Reload the page to see the new color. The existing link gives your app the updated library without another npm install or a change to your app's code.

## Questions about the library folder {#questions}

<h3 class="confection-step">Do I copy the output into my app?</h3>

No. `support-desk` reads the generated folder through the link in `node_modules/`. The app's build includes the parts you use in the files you deploy.

<h3 class="confection-step">Does the folder have to be there?</h3>

Yes while you develop and build `support-desk`. The server that runs the built app only needs the build output.

```shell Build the app in support-desk
npm run build
```

Deploy `dist/`, or the output folder your framework writes. It holds everything the built app needs. If you serve plain HTML without a build, the library files must be available at the addresses in `index.html`, either on your server or on a CDN.

<h3 class="confection-step">Does the folder go into git?</h3>

Either way works. A simple setup is to commit only `brand.json` for the library and add `packages/design-system/` to `.gitignore`. Keep the app's `package.json` and `package-lock.json` in Git as usual.

To generate the library on every app build, add the following to `scripts` in `support-desk/package.json` alongside your existing `build` script.

```javascript package.json
"design-system": "confection build brand.json --out packages/design-system",
"prebuild": "npm run design-system",
```

npm runs `prebuild` automatically before `build`. These two commands are enough on the build server, even when `packages/design-system/` is missing at the start of the install.

```shell Install dependencies and build on the server in support-desk
npm ci
npm run build
```

After you clone the app, run `npm run design-system` once before you start it.

You can also commit `packages/design-system/` and skip the `prebuild` entry. The folder takes 48 MB on disk. Other machines can then build `support-desk` without rebuilding the library.

<h3 class="confection-step">Can several apps use one library?</h3>

Yes. To share the library you built for `support-desk`, enter the generated folder and pack it into an npm archive.

```shell Pack the library starting in support-desk
cd packages/design-system
npm pack
```

This writes `design-system-0.0.0.tgz` (9 MB) in `support-desk/packages/design-system/`. Copy the archive next to `package.json` in the other app, then install it there.

```shell Install the support-desk archive in the other app's folder
npm install ./design-system-0.0.0.tgz
```

In one repository, each app can install the shared folder using its own relative path. For example, if the library is at `packages/design-system/` and the app is at `apps/support-desk/`, install it from the app folder.

```shell Install the shared library in apps/support-desk
npm install ../../packages/design-system
```

<h3 class="confection-step">Can I serve the library from a CDN, apart from my app?</h3>

Yes, for plain HTML and for any page that uses the components as HTML tags. Upload the whole `support-desk/packages/design-system/` folder so its contents sit under a versioned address such as `https://cdn.example.com/design-system/1.0.0/`.

Before you change the page, run the next command. It prints a checksum of `packages/design-system/styles.css` that starts with `sha384-`. Copy it. With this value in your page, the browser refuses to load `styles.css` if someone changes it on the CDN.

```shell Print the checksum, in support-desk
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

The CDN must send the `Access-Control-Allow-Origin` header with your app's address, such as `https://support-desk.example.com`, or `*`. Without the header, browsers block the styles, scripts and fonts.

Upload each new library version to a new path. `support-desk` moves to that version when you change the address in the page.

The React, Vue and Angular wrappers need no separate CDN. The app's build puts them in its own files, which you can serve from a CDN with the rest of `support-desk`.

<h3 class="confection-step">How do I load only the components a page uses?</h3>

With React, Vue and Angular, the app's build includes the components you use. In plain HTML, `loadConfection()` registers every component and makes more than 300 requests. Import one file for each component your `support-desk` page uses.

```markup index.html
<script type="module">
  import { defineCustomElement as defineButton } from './packages/design-system/html/cf-button.js';
  defineButton();
</script>
```

<h3 class="confection-step">How do I remove it?</h3>

Uninstall the library and the build tool from `support-desk`.

```shell Uninstall both packages in support-desk
npm uninstall design-system confection
```

Delete `packages/design-system/` and `brand.json`. Remove the library's imports, tags and stylesheet links from your app. If you added a `prebuild` entry for confection, remove it from `package.json`.

<div class="confection-request">
<h3>When your app needs one more component</h3>
<p>An app can need something that no ready-made library has. You can ask BlueRival for a custom component that works with your confection library.</p>
<p><a class="br-button br-button--primary" href="mailto:support@bluerival.com?subject=Custom%20component%3A%20How%20to%20use%20page%2C%20after%20the%20questions">Request a custom component</a></p>
</div>

## Next steps {#next}

- [Demo component library in seven styles](/oss/confection/demo-library)
- [Parcel app, a sample back office app](/oss/confection/parcel-demo-app)
- [Full confection documentation](https://github.com/BlueRival/confection#readme)
