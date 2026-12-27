## How to use confection {#use}

Three commands build a component library from `brand.json` and connect it to your app. Follow every step in one sample app with complete files for plain HTML, React, Vue and Angular. The guide also covers Git, build servers, several apps and a CDN.

### 1. Describe your brand

Create `brand.json`. This example sets two brand colors, fonts for headings, text and code, the corner radius and the line thickness.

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

### 2. Build the library and connect it

From `brand.json`, confection builds one npm package with the same components for plain JavaScript, Angular, React and Vue. The package includes your fonts, colors, icons and one style file, `styles.css`.

```shell Build the library and connect it to your app
npm install --save-dev confection
npx confection build brand.json --out packages/design-system
npm install ./packages/design-system
```

<p><a class="br-button br-button--primary" href="/oss/confection/how-to-use">Read the confection guide</a></p>

<p class="confection-intro">Every version of confection before <code>1.0.0</code> is a beta. A minor update such as <code>0.2.0</code> to <code>0.3.0</code> may require changes to your app. The change log lists them.</p>

<div class="confection-request">
<h3>A component for your app</h3>
<p>If your app needs another component, tell BlueRival where you'd use it. Describe what the component should do there.</p>
<p><a class="br-button br-button--primary" href="mailto:support@bluerival.com?subject=Custom%20component%3A%20confection%20page%2C%20after%20the%20instructions">Request a custom component</a></p>
</div>
