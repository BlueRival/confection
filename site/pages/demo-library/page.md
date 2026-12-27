## Find a component for your app {#about}

confection reads a brand file that sets a company's colors, fonts and corners. It builds a component library, a set of ready-made components for web apps and pages. Teams can keep a consistent look across apps without building the same buttons and tables again.

This page shows that library in three styles. Harbor, Orchard and Voltage are made-up companies. All three have the same 350 components and layouts, each built from its own brand file. Every confection library comes with its own catalog.

Developers can browse 21 groups or search by name. Find a data table, read when to use it and try it with your own data. You can change a sample's settings, data or HTML, see the result as you edit and read the sample code.

Designers can see how each component looks in light and dark mode, and look up 506 tokens (named values such as colors and sizes) and 184 icons.

<div class="confection-request">
<h3>On next sprint's list again</h3>
<p>The scheduler has been on the list since spring, and people still keep the bookings in a spreadsheet. A scheduler in your library could handle the bookings in this app and in the next one.</p>
<p><a class="br-button br-button--primary" href="mailto:support@bluerival.com?subject=Custom%20component%3A%20Demo%20library%20page%2C%20under%20the%20introduction">Request a custom component</a></p>
</div>

## Browse the library {#library}

Choose a sample brand. The brand file and the library below change with it. To build a library of your own, download a brand file, change it to match your brand and use it with confection.

<div class="confection-app-bar"><fieldset class="confection-segments" hidden><legend>Sample brand</legend><label><input type="radio" name="confection-brand" value="harbor" checked><span>Harbor</span></label><label><input type="radio" name="confection-brand" value="orchard"><span>Orchard</span></label><label><input type="radio" name="confection-brand" value="voltage"><span>Voltage</span></label></fieldset><button type="button" class="confection-theme" aria-pressed="true" hidden>Dark mode</button></div>

<div class="confection-brand" data-brand="harbor">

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
    "display": { "family": "Source Serif 4" },
    "text": { "family": "Inter" },
    "mono": { "family": "Fira Code" }
  },
  "shape": { "corners": 4, "lines": "fine" }
}
```

</details>

<p class="confection-brand-links"><a href="/oss/confection/overview/_assets/brands/harbor.json" download="harbor.json">Download harbor.json</a> <a class="confection-full" href="/oss/confection/demo-library/_assets/library/harbor/index">Open the Harbor library on its own page</a></p>

</div>

<div class="confection-brand" data-brand="orchard" hidden>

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
    "display": { "family": "Poppins" },
    "text": { "family": "DM Sans" },
    "mono": { "family": "Atkinson Hyperlegible Mono" }
  },
  "shape": { "corners": 24, "lines": "regular" }
}
```

</details>

<p class="confection-brand-links"><a href="/oss/confection/overview/_assets/brands/orchard.json" download="orchard.json">Download orchard.json</a> <a class="confection-full" href="/oss/confection/demo-library/_assets/library/orchard/index">Open the Orchard library on its own page</a></p>

</div>

<div class="confection-brand" data-brand="voltage" hidden>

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
    "display": { "family": "Montserrat" },
    "text": { "family": "Work Sans" },
    "mono": { "family": "JetBrains Mono" }
  },
  "shape": { "corners": 0, "lines": "strong" }
}
```

</details>

<p class="confection-brand-links"><a href="/oss/confection/overview/_assets/brands/voltage.json" download="voltage.json">Download voltage.json</a> <a class="confection-full" href="/oss/confection/demo-library/_assets/library/voltage/index">Open the Voltage library on its own page</a></p>

</div>

<iframe class="confection-library" name="demo-library" title="Harbor component library" src="/oss/confection/demo-library/_assets/library/harbor/index"></iframe>

<div class="confection-request">
<h3>The sketch showed more</h3>
<p>The design had a seat map. The release had a dropdown of seat numbers, because the library had no seat map. A component made from the original sketch could show which seats are side by side.</p>
<p><a class="br-button br-button--primary" href="mailto:support@bluerival.com?subject=Custom%20component%3A%20Demo%20library%20page%2C%20under%20the%20browser">Request a custom component</a></p>
</div>
