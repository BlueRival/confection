## How to use confection {#use}

Three commands build a component library from `brand.json` and connect it to your app. Follow every step in one sample app with complete files for plain HTML, React, Vue, Angular and Astro. The guide also covers Git, build servers, several apps and a CDN.

### 1. Describe your brand

Save a file from the [brand builder](/oss/confection/brand-builder) as `brand.json`, or use the example below. It sets two brand colors, fonts for headings, body text and code, the corner radius and the line thickness.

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

### 2. Build the library and connect it

From `brand.json`, confection builds one npm package with the same components for plain JavaScript, Angular, React, Vue, Astro, Ember and SolidJS. The package includes your fonts, colors, icons and one style file, `styles.css`.

```shell Build the library and connect it to your app
npm install --save-dev confection
npx confection build brand.json --out packages/design-system
npm install ./packages/design-system
```

<p><a class="br-button br-button--primary" href="/oss/confection/how-to-use">Read the confection guide</a></p>

<p class="confection-intro">Every version of confection before <code>1.0.0</code> is a beta. A minor update such as <code>0.2.0</code> to <code>0.3.0</code> may require changes to your app. The change log lists them.</p>
