## Find a part for your app {#about}

confection reads a brand file that sets a company's colors, fonts and corners. It builds a component library, a set of ready-made parts for web apps and pages. Teams can keep a consistent look across apps without building the same buttons and tables again.

This page is a catalog of the library of Voltage, a made-up company. Try all 350 parts and layouts and change their settings to see which fit your app. You can also read the brand file used to build them. Every confection library comes with its own catalog.

You can also look up 506 tokens (named values such as colors and sizes) and 184 icons.

Developers can browse 22 groups or search by name. Find a data table, check when to use it and try your own rows. You can change a sample's settings, data or HTML, see the result as you edit and read the sample code.

Designers can browse the elements and see how each looks in light and dark. Voltage uses purple and pink, strong lines and square corners. Headings use Montserrat, body text uses Work Sans and code uses JetBrains Mono.

<div class="confection-request">
<h3>Find the behavior you need</h3>
<p>As you browse, try a component's settings to see what it can do. You can request a component if the behavior you need is missing from the library.</p>
<p><a class="br-button br-button--primary" href="mailto:support@bluerival.com?subject=Custom%20component%3A%20Voltage%20library%20page%2C%20under%20the%20introduction">Request a custom component</a></p>
</div>

## The Voltage brand file {#brand}

Copy or download the complete Voltage brand file. Change the settings to match your brand, then use confection to build your own library for plain HTML, React, Vue and Angular.

<details class="confection-fold">
<summary>View voltage.json</summary>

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

<p><a href="/oss/confection/overview/_assets/brands/voltage.json" download="voltage.json">Download voltage.json</a></p>

## Browse the library {#library}

<div class="confection-theme-bar"><button type="button" class="confection-theme" aria-pressed="false" hidden>Dark mode</button></div>

<iframe class="confection-library" title="Voltage component library in Storybook" src="/oss/confection/voltage-demo-library/_assets/library/index"></iframe>

[Full-size Voltage component library](/oss/confection/voltage-demo-library/_assets/library/index)

<div class="confection-request">
<h3>A component you couldn't find</h3>
<p>You can email BlueRival if you didn't find what you needed. If a component came close, mention what else you need it to do.</p>
<p><a class="br-button br-button--primary" href="mailto:support@bluerival.com?subject=Custom%20component%3A%20Voltage%20library%20page%2C%20under%20the%20browser">Request a custom component</a></p>
</div>
