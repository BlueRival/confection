## Find and test a component {#about}

confection built this component library browser and everything in it from the single Harbor brand file below. You can test every component and look up 506 tokens (named values) and 184 icons. Your own library comes with the same browser.

Developers can browse 22 groups or search by name. Find a data table, check when to use it and try your own rows. You can change a sample's settings, data or HTML, see the result as you edit and read the sample code.

Designers can browse the elements and see how each looks in light and dark. Harbor uses navy and gold, fine lines and a 4-pixel corner radius. Headings use Source Serif 4, body text uses Inter and code uses Fira Code.

## The Harbor brand file {#brand}

Copy or download the complete Harbor brand file. Change the settings to match your brand, then use confection to build your own library for plain HTML, React, Vue and Angular.

<details class="confection-fold">
<summary>View harbor.json</summary>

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

<p><a href="/oss/confection/overview/_assets/brands/harbor.json" download="harbor.json">Download harbor.json</a></p>

## Browse the library {#library}

<div class="confection-theme-bar"><button type="button" class="confection-theme" aria-pressed="false" hidden>Dark mode</button></div>

<iframe class="confection-library" title="Harbor component library in Storybook" src="/oss/confection/harbor-demo-library/_assets/library/index"></iframe>

[Full-size Harbor component library](/oss/confection/harbor-demo-library/_assets/library/index)
