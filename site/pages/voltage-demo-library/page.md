## Find a part for your app {#about}

confection reads a brand file that sets a company's colors, fonts and corners. It builds a component library, a set of ready-made parts for web apps and pages. Teams can keep a consistent look across apps without building the same buttons and tables again.

This page is a catalog of the library of Voltage, a made-up company. Try all 349 parts and layouts and change their settings to see which fit your app. You can also read the brand file used to build them. Every confection library comes with its own catalog.

You can also look up 506 tokens (named values such as colors and sizes) and 184 icons.

Developers can browse 22 groups or search by name. Find a data table, check when to use it and try your own rows. You can change a sample's settings, data or HTML, see the result as you edit and read the sample code.

Designers can browse the elements and see how each looks in light and dark. Voltage uses purple and pink, strong lines and square corners. Headings use Montserrat, body text uses Work Sans and code uses JetBrains Mono.

<div class="confection-request">
<h3>On next sprint's list again</h3>
<p>The scheduler has been on the list since spring, and people still keep the bookings in a spreadsheet. A scheduler in your library could handle the bookings in this app and in the next one.</p>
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
<h3>The sketch showed more</h3>
<p>The design had a seat map. The release had a dropdown of seat numbers, because the library had no seat map. A component made from the original sketch could show which seats are side by side.</p>
<p><a class="br-button br-button--primary" href="mailto:support@bluerival.com?subject=Custom%20component%3A%20Voltage%20library%20page%2C%20under%20the%20browser">Request a custom component</a></p>
</div>
