## Try confection {#try}

confection is a free, open source tool that builds a component library from one brand file. The file sets the colors, fonts, corner radius and line thickness for 350 ready-made web app parts, including buttons, forms, tables, charts and maps.

<p class="confection-intro">Harbor, Orchard and Voltage are companies we made up to show how different the same components and apps can look. We built a library for each by changing only the brand file. Pick any of the three in each section below.</p>

<ul class="confection-looks">
<li class="confection-look-harbor"><strong>Harbor</strong><span>A sober look with navy and gold, Source Serif 4 headings, 4px corners and fine lines.</span></li>
<li class="confection-look-orchard"><strong>Orchard</strong><span>A friendly look with green and orange, Poppins headings, 24px corners and regular lines.</span></li>
<li class="confection-look-voltage"><strong>Voltage</strong><span>A bold look with purple and pink, Montserrat headings, square corners and strong lines.</span></li>
</ul>

<div class="confection-part">
<h4 class="confection-heading">Explore the component library</h4>
<p>The component browser is a catalog with a page for each of the library's 350 components and layouts. Change a component's settings, read its code, look up design tokens (the named colors, sizes and fonts), and copy or download the brand file.</p>
</div>

<div class="confection-browsers">
<a class="confection-browser confection-look-harbor" href="/oss/confection/harbor-demo-library"><strong>Harbor component browser</strong><em>Open component browser</em></a>
<a class="confection-browser confection-look-orchard" href="/oss/confection/orchard-demo-library"><strong>Orchard component browser</strong><em>Open component browser</em></a>
<a class="confection-browser confection-look-voltage" href="/oss/confection/voltage-demo-library"><strong>Voltage component browser</strong><em>Open component browser</em></a>
</div>

<div class="confection-part">
<h4 class="confection-heading">Explore the parcel app</h4>
<p>The parcel app is a sample app for the office staff of a delivery company, with seven screens and made-up data. Search the shipments, point at a state on the map to see its deliveries, and approve a request.</p>
</div>

<div class="confection-browsers">
<a class="confection-browser confection-look-harbor" href="/oss/confection/harbor-demo-app"><strong>Harbor parcel app</strong><em>Open parcel app</em></a>
<a class="confection-browser confection-look-orchard" href="/oss/confection/orchard-demo-app"><strong>Orchard parcel app</strong><em>Open parcel app</em></a>
<a class="confection-browser confection-look-voltage" href="/oss/confection/voltage-demo-app"><strong>Voltage parcel app</strong><em>Open parcel app</em></a>
</div>

<div class="confection-part">
<h4 class="confection-heading">Explore the support desk app</h4>
<p>The support desk is a one-page sample app that uses the same library as the parcel app and runs right in this section. Switch the time range from Today to This week, fill out the form to save a wait-time alert, and turn on dark mode.</p>
</div>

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
