## Find a component for your app {#about}

confection reads a brand file that sets a company's colors, fonts and corners. It builds a component library, a set of ready-made components for web apps and pages. Teams keep one look across their apps and do not build the same buttons and tables again.

This page shows that library in nine themes: Harbor, Orchard, Voltage, Gazette, Lagoon, Android, iOS, Material and Nebular. A theme is the look that one brand file gives to every component, from the colors and fonts to the corners and lines.

All nine have the same components and layouts, over 150 of them. Each theme has its own brand file. Every confection library comes with its own catalog.

Developers can browse by group or search by name. Find a data table, read when to use it and try it with your own data. You can change a sample's settings, data or HTML, see the result as you edit and read the sample code.

Designers can see how each component looks in light and dark mode, and look up 506 tokens (named values such as colors and sizes) and 184 icons.

<div class="confection-request">
<h3>Ask for a component to be changed or made</h3>
<p>If you have looked through several component libraries, you have seen good ones that were not quite right for your app. You can ask BlueRival to change a confection component or make a new one.</p>
<p><a class="br-button br-button--primary" href="mailto:support@bluerival.com?subject=Custom%20component%3A%20Demo%20library%20page%2C%20under%20the%20introduction">Request a custom component</a></p>
</div>

## Browse the library {#library}

Choose a theme. The brand file and the library below change with it. To build a library of your own, download a brand file, change it to match your brand and use it with confection.

<div class="confection-app-bar"><fieldset class="confection-segments" hidden><legend>Theme</legend><label><input type="radio" name="confection-choice" value="harbor" data-mode="light" data-page="/oss/confection/demo-library/_assets/library/harbor/index" checked><span>Harbor</span></label><label><input type="radio" name="confection-choice" value="orchard" data-mode="light" data-page="/oss/confection/demo-library/_assets/library/orchard/index"><span>Orchard</span></label><label><input type="radio" name="confection-choice" value="voltage" data-mode="dark" data-page="/oss/confection/demo-library/_assets/library/voltage/index"><span>Voltage</span></label><label><input type="radio" name="confection-choice" value="gazette" data-mode="light" data-page="/oss/confection/demo-library/_assets/library/gazette/index"><span>Gazette</span></label><label><input type="radio" name="confection-choice" value="lagoon" data-mode="light" data-page="/oss/confection/demo-library/_assets/library/lagoon/index"><span>Lagoon</span></label><label><input type="radio" name="confection-choice" value="android" data-mode="light" data-page="/oss/confection/demo-library/_assets/library/android/index"><span>Android</span></label><label><input type="radio" name="confection-choice" value="ios" data-mode="light" data-page="/oss/confection/demo-library/_assets/library/ios/index"><span>iOS</span></label><label><input type="radio" name="confection-choice" value="material" data-mode="light" data-page="/oss/confection/demo-library/_assets/library/material/index"><span>Material</span></label><label><input type="radio" name="confection-choice" value="nebular" data-mode="dark" data-page="/oss/confection/demo-library/_assets/library/nebular/index"><span>Nebular</span></label></fieldset><button type="button" class="confection-theme" aria-pressed="true" hidden>Dark mode</button></div>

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

<p class="confection-brand-links"><a class="br-button br-button--primary" href="/oss/confection/overview/_assets/brands/harbor.json" download="harbor.json">Download the Harbor Brand File</a> <a href="/oss/confection/brand-builder?theme=harbor" target="_blank">Customize this Theme</a> <a href="/oss/confection/demo-library/_assets/library/harbor/index">Open the library in Harbor style on its own page</a></p>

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

<p class="confection-brand-links"><a class="br-button br-button--primary" href="/oss/confection/overview/_assets/brands/orchard.json" download="orchard.json">Download the Orchard Brand File</a> <a href="/oss/confection/brand-builder?theme=orchard" target="_blank">Customize this Theme</a> <a href="/oss/confection/demo-library/_assets/library/orchard/index">Open the library in Orchard style on its own page</a></p>

</div>

<div class="confection-chosen" data-brand="voltage" hidden>

<details class="confection-fold">
<summary>View the brand file, voltage.json</summary>

```javascript voltage.json
{
  "schema": 1,
  "name": "Voltage",
  "theme": { "default": "dark" },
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

<p class="confection-brand-links"><a class="br-button br-button--primary" href="/oss/confection/overview/_assets/brands/voltage.json" download="voltage.json">Download the Voltage Brand File</a> <a href="/oss/confection/brand-builder?theme=voltage" target="_blank">Customize this Theme</a> <a href="/oss/confection/demo-library/_assets/library/voltage/index">Open the library in Voltage style on its own page</a></p>

</div>

<div class="confection-chosen" data-brand="gazette" hidden>

<details class="confection-fold">
<summary>View the brand file, gazette.json</summary>

```javascript gazette.json
{
  "schema": 1,
  "name": "Gazette",
  "color": {
    "palette": {
      "light": { "page": "#FFFFFF", "brand": "#111111", "text": "#111111", "primary": "#111111", "onPrimary": "#FFFFFF", "accent": "#C8102E" },
      "dark": { "page": "#111111", "brand": "#1C1C1C", "text": "#FFFFFF", "primary": "#FFFFFF", "onPrimary": "#111111", "accent": "#FF6B7A" }
    }
  },
  "type": {
    "headings": { "family": "Aleo" },
    "body": { "family": "Jost" },
    "plain": { "family": "Courier Prime" }
  },
  "shape": { "corners": 0, "lines": "fine" }
}
```

</details>

<p class="confection-brand-links"><a class="br-button br-button--primary" href="/oss/confection/overview/_assets/brands/gazette.json" download="gazette.json">Download the Gazette Brand File</a> <a href="/oss/confection/brand-builder?theme=gazette" target="_blank">Customize this Theme</a> <a href="/oss/confection/demo-library/_assets/library/gazette/index">Open the library in Gazette style on its own page</a></p>

</div>

<div class="confection-chosen" data-brand="lagoon" hidden>

<details class="confection-fold">
<summary>View the brand file, lagoon.json</summary>

```javascript lagoon.json
{
  "schema": 1,
  "name": "Lagoon",
  "color": {
    "seeds": { "from": "keys", "keys": [{ "hex": "#00757F" }, { "hex": "#FF7A66" }] }
  },
  "type": {
    "headings": { "family": "Manrope" },
    "body": { "family": "Atkinson Hyperlegible Next" },
    "plain": { "family": "Fira Code" }
  },
  "shape": { "corners": 16, "lines": "fine", "elevation": "soft" }
}
```

</details>

<p class="confection-brand-links"><a class="br-button br-button--primary" href="/oss/confection/overview/_assets/brands/lagoon.json" download="lagoon.json">Download the Lagoon Brand File</a> <a href="/oss/confection/brand-builder?theme=lagoon" target="_blank">Customize this Theme</a> <a href="/oss/confection/demo-library/_assets/library/lagoon/index">Open the library in Lagoon style on its own page</a></p>

</div>

<div class="confection-chosen" data-brand="android" hidden>

<details class="confection-fold">
<summary>View the brand file, android.json</summary>

```javascript android.json
{
  "schema": 1,
  "name": "Android",
  "color": {
    "palette": {
      "light": {
        "page": "#FAF8FF",
        "surface": "#FAF8FF",
        "raised": "#EEEDF4",
        "quiet": "#EEEDF4",
        "brand": "#EEEDF4",
        "text": "#1A1B20",
        "mutedText": "#44464F",
        "line": "#C5C6D0",
        "outline": "#757780",
        "primary": "#475D92",
        "onPrimary": "#FFFFFF",
        "selected": "#DCE2F9",
        "accent": "#575E71",
        "error": "#BA1A1A"
      },
      "dark": {
        "page": "#121318",
        "surface": "#121318",
        "raised": "#1E1F25",
        "quiet": "#1E1F25",
        "brand": "#1E1F25",
        "text": "#E2E2E9",
        "mutedText": "#C5C6D0",
        "line": "#44464F",
        "outline": "#8F9099",
        "primary": "#B0C6FF",
        "onPrimary": "#152E60",
        "selected": "#404659",
        "accent": "#C0C6DC",
        "error": "#FFB4AB"
      }
    }
  },
  "type": {
    "headings": { "family": "Roboto" },
    "body": { "family": "Roboto" },
    "plain": { "family": "System Mono" }
  },
  "shape": { "corners": 12, "lines": "regular" }
}
```

</details>

<p class="confection-brand-links"><a class="br-button br-button--primary" href="/oss/confection/overview/_assets/brands/android.json" download="android.json">Download the Android Brand File</a> <a href="/oss/confection/brand-builder?theme=android" target="_blank">Customize this Theme</a> <a href="/oss/confection/demo-library/_assets/library/android/index">Open the library in Android style on its own page</a></p>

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
    "palette": {
      "light": {
        "page": "#F2F2F7",
        "surface": "#FFFFFF",
        "raised": "#FFFFFF",
        "quiet": "#F9F9FB",
        "brand": "#F2F2F7",
        "text": "#000000",
        "mutedText": "#6C6C70",
        "line": "#D1D1D6",
        "outline": "#8E8E93",
        "primary": "#0088FF",
        "onPrimary": "#FFFFFF",
        "selected": "#E5E5EA",
        "accent": "#6155F5",
        "success": "#34C759",
        "error": "#FF383C"
      },
      "dark": {
        "page": "#000000",
        "surface": "#1C1C1E",
        "raised": "#2C2C2E",
        "quiet": "#2C2C2E",
        "brand": "#000000",
        "text": "#FFFFFF",
        "mutedText": "#AEAEB2",
        "line": "#3A3A3C",
        "outline": "#8E8E93",
        "primary": "#0091FF",
        "onPrimary": "#FFFFFF",
        "selected": "#3A3A3C",
        "accent": "#6D7CFF",
        "success": "#30D158",
        "error": "#FF4245"
      }
    }
  },
  "type": {
    "headings": { "family": "System UI" },
    "body": { "family": "System UI" },
    "plain": { "family": "System Mono" }
  },
  "shape": { "corners": 24, "lines": "fine", "elevation": "flat" }
}
```

</details>

<p class="confection-brand-links"><a class="br-button br-button--primary" href="/oss/confection/overview/_assets/brands/ios.json" download="ios.json">Download the iOS Brand File</a> <a href="/oss/confection/brand-builder?theme=ios" target="_blank">Customize this Theme</a> <a href="/oss/confection/demo-library/_assets/library/ios/index">Open the library in iOS style on its own page</a></p>

</div>

<div class="confection-chosen" data-brand="material" hidden>

<details class="confection-fold">
<summary>View the brand file, material.json</summary>

```javascript material.json
{
  "schema": 1,
  "name": "Material",
  "color": {
    "palette": {
      "light": {
        "page": "#FFFFFF",
        "surface": "#FFFFFF",
        "raised": "#FFFFFF",
        "quiet": "#F5F5F5",
        "brand": "#1976D2",
        "text": "#212121",
        "mutedText": "#666666",
        "line": "#E0E0E0",
        "primary": "#1976D2",
        "onPrimary": "#FFFFFF",
        "selected": "#EDF4FB",
        "accent": "#9C27B0",
        "success": "#2E7D32",
        "warning": "#ED6C02",
        "error": "#D32F2F",
        "info": "#0288D1"
      },
      "dark": {
        "page": "#121212",
        "surface": "#121212",
        "raised": "#383838",
        "quiet": "#252525",
        "brand": "#272727",
        "text": "#FFFFFF",
        "mutedText": "#B8B8B8",
        "line": "#2E2E2E",
        "primary": "#90CAF9",
        "onPrimary": "#131A20",
        "selected": "#263038",
        "accent": "#CE93D8",
        "success": "#66BB6A",
        "warning": "#FFA726",
        "error": "#F44336",
        "info": "#29B6F6"
      }
    }
  },
  "type": {
    "headings": { "family": "Roboto" },
    "body": { "family": "Roboto" },
    "plain": { "family": "System Mono" }
  },
  "shape": { "corners": 4, "lines": "fine", "elevation": "soft" }
}
```

</details>

<p class="confection-brand-links"><a class="br-button br-button--primary" href="/oss/confection/overview/_assets/brands/material.json" download="material.json">Download the Material Brand File</a> <a href="/oss/confection/brand-builder?theme=material" target="_blank">Customize this Theme</a> <a href="/oss/confection/demo-library/_assets/library/material/index">Open the library in Material style on its own page</a></p>

</div>

<div class="confection-chosen" data-brand="nebular" hidden>

<details class="confection-fold">
<summary>View the brand file, nebular.json</summary>

```javascript nebular.json
{
  "schema": 1,
  "name": "Nebular",
  "theme": { "default": "dark" },
  "color": {
    "palette": {
      "light": {
        "page": "#EDF1F7",
        "surface": "#FFFFFF",
        "raised": "#FFFFFF",
        "quiet": "#F7F9FC",
        "brand": "#FFFFFF",
        "text": "#222B45",
        "line": "#E4E9F2",
        "primary": "#3366FF",
        "onPrimary": "#FFFFFF",
        "selected": "#D9E4FF",
        "accent": "#0095FF",
        "success": "#00D68F",
        "warning": "#FFAA00",
        "error": "#FF3D71",
        "info": "#0095FF"
      },
      "dark": {
        "page": "#151A30",
        "surface": "#222B45",
        "raised": "#222B45",
        "quiet": "#192038",
        "brand": "#222B45",
        "text": "#FFFFFF",
        "line": "#101426",
        "primary": "#3366FF",
        "onPrimary": "#FFFFFF",
        "accent": "#0095FF",
        "success": "#00D68F",
        "warning": "#FFAA00",
        "error": "#FF3D71",
        "info": "#0095FF"
      }
    }
  },
  "type": {
    "headings": { "family": "Open Sans" },
    "body": { "family": "Open Sans" },
    "plain": { "family": "System Mono" }
  },
  "shape": { "corners": 4, "lines": "fine", "elevation": "soft" }
}
```

</details>

<p class="confection-brand-links"><a class="br-button br-button--primary" href="/oss/confection/overview/_assets/brands/nebular.json" download="nebular.json">Download the Nebular Brand File</a> <a href="/oss/confection/brand-builder?theme=nebular" target="_blank">Customize this Theme</a> <a href="/oss/confection/demo-library/_assets/library/nebular/index">Open the library in Nebular style on its own page</a></p>

</div>

<div class="confection-frames"><iframe class="confection-library" name="demo" title="Component library" src="/oss/confection/demo-library/_assets/library/harbor/index"></iframe></div>

<p class="confection-note">Android, iOS, Material and Nebular are brands of their owners, who have no connection with confection or BlueRival. The four themes imitate the look of these systems.</p>

<div class="confection-request">
<h3>A component your app still needs</h3>
<p>This library may have most of what your app needs and still lack one thing. You can ask BlueRival to make that component to match your brand.</p>
<p><a class="br-button br-button--primary" href="mailto:support@bluerival.com?subject=Custom%20component%3A%20Demo%20library%20page%2C%20under%20the%20browser">Request a custom component</a></p>
</div>
