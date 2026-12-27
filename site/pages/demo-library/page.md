## Find a component for your app {#about}

confection reads a brand file that sets a company's colors, fonts and corners. It builds a component library, a set of ready-made components for web apps and pages. Teams keep one look across their apps and do not build the same buttons and tables again.

This page shows that library in five themes: Harbor, Orchard, Voltage, Android and iOS. A theme is the look that one brand file gives to every component, from the colors and fonts to the corners and lines.

All five have the same components and layouts, over 300 of them. Each theme has its own brand file. Every confection library comes with its own catalog.

Developers can browse by group or search by name. Find a data table, read when to use it and try it with your own data. You can change a sample's settings, data or HTML, see the result as you edit and read the sample code.

Designers can see how each component looks in light and dark mode, and look up 506 tokens (named values such as colors and sizes) and 184 icons.

<div class="confection-request">
<h3>Ask for a component to be changed or made</h3>
<p>If you have looked through several component libraries, you have seen good ones that were not quite right for your app. You can ask BlueRival to change a confection component or make a new one.</p>
<p><a class="br-button br-button--primary" href="mailto:support@bluerival.com?subject=Custom%20component%3A%20Demo%20library%20page%2C%20under%20the%20introduction">Request a custom component</a></p>
</div>

## Browse the library {#library}

Choose a theme. The brand file and the library below change with it. To build a library of your own, download a brand file, change it to match your brand and use it with confection.

<div class="confection-app-bar"><fieldset class="confection-segments" hidden><legend>Theme</legend><label><input type="radio" name="confection-choice" value="harbor" data-page="/oss/confection/demo-library/_assets/library/harbor/index" checked><span>Harbor</span></label><label><input type="radio" name="confection-choice" value="orchard" data-page="/oss/confection/demo-library/_assets/library/orchard/index"><span>Orchard</span></label><label><input type="radio" name="confection-choice" value="voltage" data-page="/oss/confection/demo-library/_assets/library/voltage/index"><span>Voltage</span></label><label><input type="radio" name="confection-choice" value="android" data-page="/oss/confection/demo-library/_assets/library/android/index"><span>Android</span></label><label><input type="radio" name="confection-choice" value="ios" data-page="/oss/confection/demo-library/_assets/library/ios/index"><span>iOS</span></label></fieldset><button type="button" class="confection-theme" aria-pressed="true" hidden>Dark mode</button></div>

<div class="confection-chosen" data-brand="harbor">

<details class="confection-fold">
<summary>View the brand file, harbor.json</summary>

```javascript harbor.json
{
  "schema": 1,
  "name": "Harbor",
  "color": {
    "seeds": { "from": "keys", "keys": [{ "hex": "#0B2545" }, { "hex": "#B8860B" }] }
  },
  "type": {
    "headings": { "family": "Source Serif 4" },
    "body": { "family": "Inter" },
    "plain": { "family": "Fira Code" }
  },
  "shape": { "corners": 4, "lines": "fine" }
}
```

</details>

<p class="confection-brand-links"><a class="br-button br-button--primary" href="/oss/confection/overview/_assets/brands/harbor.json" download="harbor.json">Download the Harbor Brand File</a> <a href="/oss/confection/demo-library/_assets/library/harbor/index">Open the library in Harbor style on its own page</a></p>

</div>

<div class="confection-chosen" data-brand="orchard" hidden>

<details class="confection-fold">
<summary>View the brand file, orchard.json</summary>

```javascript orchard.json
{
  "schema": 1,
  "name": "Orchard",
  "color": {
    "seeds": { "from": "keys", "keys": [{ "hex": "#2E7D32" }, { "hex": "#EF6C00" }] }
  },
  "type": {
    "headings": { "family": "Poppins" },
    "body": { "family": "DM Sans" },
    "plain": { "family": "Atkinson Hyperlegible Mono" }
  },
  "shape": { "corners": 24, "lines": "regular" }
}
```

</details>

<p class="confection-brand-links"><a class="br-button br-button--primary" href="/oss/confection/overview/_assets/brands/orchard.json" download="orchard.json">Download the Orchard Brand File</a> <a href="/oss/confection/demo-library/_assets/library/orchard/index">Open the library in Orchard style on its own page</a></p>

</div>

<div class="confection-chosen" data-brand="voltage" hidden>

<details class="confection-fold">
<summary>View the brand file, voltage.json</summary>

```javascript voltage.json
{
  "schema": 1,
  "name": "Voltage",
  "color": {
    "seeds": { "from": "keys", "keys": [{ "hex": "#7A1FA2" }, { "hex": "#D81B60" }] }
  },
  "type": {
    "headings": { "family": "Montserrat" },
    "body": { "family": "Work Sans" },
    "plain": { "family": "JetBrains Mono" }
  },
  "shape": { "corners": 0, "lines": "strong" }
}
```

</details>

<p class="confection-brand-links"><a class="br-button br-button--primary" href="/oss/confection/overview/_assets/brands/voltage.json" download="voltage.json">Download the Voltage Brand File</a> <a href="/oss/confection/demo-library/_assets/library/voltage/index">Open the library in Voltage style on its own page</a></p>

</div>

<div class="confection-chosen" data-brand="android" hidden>

<details class="confection-fold">
<summary>View the brand file, android.json</summary>

```javascript android.json
{
  "schema": 1,
  "name": "Android",
  "color": {
    "seeds": { "from": "keys", "keys": [{ "hex": "#6750A4" }, { "hex": "#625B71" }, { "hex": "#B3261E" }] },
    "roles": { "error": "seed:3" },
    "neutral": { "hue": "primary", "tint": "medium" }
  },
  "type": {
    "headings": { "family": "System UI" },
    "body": { "family": "System UI" },
    "plain": { "family": "System Mono" }
  },
  "shape": { "corners": 24, "lines": "fine" },
  "signature": { "band": { "style": "none" } }
}
```

</details>

<p class="confection-brand-links"><a class="br-button br-button--primary" href="/oss/confection/overview/_assets/brands/android.json" download="android.json">Download the Android Brand File</a> <a href="/oss/confection/demo-library/_assets/library/android/index">Open the library in Android style on its own page</a></p>

</div>

<div class="confection-chosen" data-brand="ios" hidden>

<details class="confection-fold">
<summary>View the brand file, ios.json</summary>

```javascript ios.json
{
  "schema": 1,
  "name": "iOS",
  "color": {
    "seeds": { "from": "keys", "keys": [{ "hex": "#0088FF" }, { "hex": "#34C759" }, { "hex": "#FF383C" }] },
    "roles": { "error": "seed:3", "success": "seed:2" },
    "neutral": { "hue": "cool", "tint": "low" }
  },
  "type": {
    "headings": { "family": "System UI" },
    "body": { "family": "System UI" },
    "plain": { "family": "System Mono" }
  },
  "shape": { "corners": 24, "lines": "fine", "elevation": "flat" },
  "signature": { "band": { "style": "none" } }
}
```

</details>

<p class="confection-brand-links"><a class="br-button br-button--primary" href="/oss/confection/overview/_assets/brands/ios.json" download="ios.json">Download the iOS Brand File</a> <a href="/oss/confection/demo-library/_assets/library/ios/index">Open the library in iOS style on its own page</a></p>

</div>

<div class="confection-frames"><iframe class="confection-library" name="demo" title="Component library" src="/oss/confection/demo-library/_assets/library/harbor/index"></iframe></div>

<div class="confection-request">
<h3>A component your app still needs</h3>
<p>This library may have most of what your app needs and still lack one thing. You can ask BlueRival to make that component to match your brand.</p>
<p><a class="br-button br-button--primary" href="mailto:support@bluerival.com?subject=Custom%20component%3A%20Demo%20library%20page%2C%20under%20the%20browser">Request a custom component</a></p>
</div>
