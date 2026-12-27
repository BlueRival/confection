## Try confection {#try}

confection is a free, open source tool that builds a component library from one brand file. The file sets the colors, fonts, corner radius and line thickness for 350 ready-made web app parts, including buttons, forms, tables, charts and maps.

<p class="confection-intro">Harbor, Orchard and Voltage are companies we made up to show how different the same components and apps can look. We built a library for each by changing only the brand file. Pick any of the three in each section below.</p>

<ul class="confection-companies">
<li class="confection-company confection-look-harbor">
<ul class="confection-company-colors"><li><strong>Primary</strong><span>Navy</span><span>#0B2545</span></li><li><strong>Secondary</strong><span>Gold</span><span>#B8860B</span></li></ul>
<h4>Harbor</h4>
<p class="confection-company-type">A made-up wealth management firm</p>
<p>A sober look with navy and gold, Source Serif 4 headings, 4px corners and fine lines.</p>
<p>The look could suit a company like Northwestern Mutual or Chubb.</p>
<dl class="confection-company-fonts">
<div><dt>Headings</dt><dd class="confection-font-heading">Source Serif 4</dd></div>
<div><dt>Text</dt><dd class="confection-font-text">Inter</dd></div>
<div><dt>Code</dt><dd class="confection-font-code">Fira Code</dd></div>
</dl>
<div class="confection-company-shape"><span>4px corners</span><span>1px outline</span></div>
<div class="confection-company-line"><span>2px accent line</span></div>
</li>
<li class="confection-company confection-look-orchard">
<ul class="confection-company-colors"><li><strong>Primary</strong><span>Green</span><span>#2E7D32</span></li><li><strong>Secondary</strong><span>Orange</span><span>#EF6C00</span></li></ul>
<h4>Orchard</h4>
<p class="confection-company-type">A made-up grocery delivery service</p>
<p>A friendly look with green and orange, Poppins headings, 24px corners and regular lines.</p>
<p>The look could suit a company like Instacart or Sprouts.</p>
<dl class="confection-company-fonts">
<div><dt>Headings</dt><dd class="confection-font-heading">Poppins</dd></div>
<div><dt>Text</dt><dd class="confection-font-text">DM Sans</dd></div>
<div><dt>Code</dt><dd class="confection-font-code">Atkinson Hyperlegible Mono</dd></div>
</dl>
<div class="confection-company-shape"><span>24px corners</span><span>1px outline</span></div>
<div class="confection-company-line"><span>4px accent line</span></div>
</li>
<li class="confection-company confection-look-voltage">
<ul class="confection-company-colors"><li><strong>Primary</strong><span>Purple</span><span>#7A1FA2</span></li><li><strong>Secondary</strong><span>Pink</span><span>#D81B60</span></li></ul>
<h4>Voltage</h4>
<p class="confection-company-type">A made-up live events company</p>
<p>A bold look with purple and pink, Montserrat headings, square corners and strong lines.</p>
<p>The look could suit a company like <span class="confection-whole">T-Mobile</span> or Yahoo.</p>
<dl class="confection-company-fonts">
<div><dt>Headings</dt><dd class="confection-font-heading">Montserrat</dd></div>
<div><dt>Text</dt><dd class="confection-font-text">Work Sans</dd></div>
<div><dt>Code</dt><dd class="confection-font-code">JetBrains Mono</dd></div>
</dl>
<div class="confection-company-shape"><span>Square corners</span><span>2px outline</span></div>
<div class="confection-company-line"><span>6px accent line</span></div>
</li>
</ul>

<p class="confection-note">The real companies are examples of a similar style. They have no connection with confection.</p>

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
