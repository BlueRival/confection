## Try the same app with different brands {#try}

We built this support desk app with confection. For each brand, we changed the brand file and rebuilt the library. Try dark mode, switch from Today to This week, then fill out the form and save a wait-time alert.

<div class="confection-theme-bar"><button type="button" class="confection-theme" aria-pressed="false" hidden>Dark mode</button></div>

```oss-demo
choice: Brand
prefix: brand
items:
  - name: Harbor
    page: demo/harbor
    title: An app built with confection, brand Harbor
    says: Navy and gold, a serif font for headings, corners of 4 pixels and fine lines.
    file: brands/harbor.json
  - name: Orchard
    page: demo/orchard
    title: An app built with confection, brand Orchard
    says: Green and orange, Poppins for headings, corners of 24 pixels and regular lines.
    file: brands/orchard.json
  - name: Voltage
    page: demo/voltage
    title: An app built with confection, brand Voltage
    says: Purple and pink, Montserrat for headings, square corners and strong lines.
    file: brands/voltage.json
```

<p class="confection-more">Each brand in the demo app has a full component library you can browse and test: <a href="/oss/confection/harbor-demo-library">Harbor component library</a>, <a href="/oss/confection/orchard-demo-library">Orchard component library</a> and <a href="/oss/confection/voltage-demo-library">Voltage component library</a>.</p>
