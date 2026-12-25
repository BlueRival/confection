## Find and test a component {#about}

confection built this component library browser and everything in it from the single Voltage brand file below. You can test every component and look up 506 tokens (named values) and 184 icons. Your own library comes with the same browser.

Developers can browse 22 groups or search by name. Find a data table, check when to use it and try your own rows. You can change a sample's settings, data or HTML, see the result as you edit and read the sample code.

Designers can browse the elements and see how each looks in light and dark. Voltage uses purple and pink, strong lines and square corners. Headings use Montserrat, body text uses Work Sans and code uses JetBrains Mono.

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
