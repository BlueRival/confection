## How to use it {#use}

confection is in pre-release: every version before 1.0.0 is a beta. A version that raises the second number, as in 0.2.0 to 0.3.0, may need a change in your app, and the change log says which.

### 1. Describe your brand

Write one file, brand.json. It names two brand colors, a font for headings, one for text and one for code, how round the corners are, and how thick the lines are.

confection works out every other color from your two, for a light theme and a dark theme. Corners are 0 to 24 pixels. Lines are fine, regular or strong.

Element names start with cf, as in \<cf-button\>. To use your own letters, add a prefix: "prefix": "acme" gives \<acme-button\>.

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

Install confection, and build. confection reads brand.json and writes the folder design-system. It holds the same components for plain HTML, React, Vue and Angular, with your fonts, colors and icons. Add the folder to your app like any other package:

```shell Build the library and add it to your app
npm install --save-dev confection
npx confection build brand.json
npm install ./design-system
```

Build again after each change to brand.json. Run the build inside an Angular app to get the parts that Angular needs.

### 3. Use a component

Load the four style files once, where your app starts. Then use the components like any other part of your framework. Each example shows a Save button and a Cancel button.

```oss-choices
choice: Framework
prefix: use
items:
  - name: HTML
    files:
      - { heading: "HTML: index.html", file: html/index.html }
  - name: React
    files:
      - { heading: "React: main.jsx", file: react/main.jsx }
  - name: Vue
    files:
      - { heading: "Vue: main.js", file: vue/main.js }
      - { heading: "Vue: App.vue", file: vue/App.vue }
  - name: Angular
    files:
      - { heading: "Angular: angular.json", file: angular/angular.json }
      - { heading: "Angular: main.ts", file: angular/main.ts }
```
