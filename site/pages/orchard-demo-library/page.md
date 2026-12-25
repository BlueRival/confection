## Find and test a component {#about}

confection built this component library browser and everything in it from the single Orchard brand file below. You can test every component and look up 506 tokens (named values) and 184 icons. Your own library comes with the same browser.

Developers can browse 22 groups or search by name. Find a data table, check when to use it and try your own rows. You can change a sample's settings, data or HTML, see the result as you edit and read the sample code.

Designers can browse the elements and see how each looks in light and dark. Orchard uses green and orange, regular lines and a 24-pixel corner radius. Headings use Poppins, body text uses DM Sans and code uses Atkinson Hyperlegible Mono.

## The Orchard brand file {#brand}

Copy or download the complete Orchard brand file. Change the settings to match your brand, then use confection to build your own library for plain HTML, React, Vue and Angular.

<details class="confection-fold">
<summary>View orchard.json</summary>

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

<p><a href="/oss/confection/overview/_assets/brands/orchard.json" download="orchard.json">Download orchard.json</a></p>

## Browse the library {#library}

<div class="confection-theme-bar"><button type="button" class="confection-theme" aria-pressed="false" hidden>Dark mode</button></div>

<iframe class="confection-library" title="Orchard component library in Storybook" src="/oss/confection/orchard-demo-library/_assets/library/index"></iframe>

[Full-size Orchard component library](/oss/confection/orchard-demo-library/_assets/library/index)
