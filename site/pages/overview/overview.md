## Overview {#points}

### What confection is

confection builds a component library from your brand settings. A component library is a set of ready-made parts, such as menus, dialogs and charts, that developers put together to make web apps and pages.

### What it is for

You can find a library you like and still have buttons and menus that look out of place in your app. With confection, your team sets the look once and uses the same parts in every app.

### How it works

Write your colors, fonts, corner radius and line thickness in a file, or click through the [brand builder](/oss/confection/brand-builder) to make one. Run confection with your file, then install the library in your apps.

### What you get

The library has over 150 components and layouts for plain JavaScript, Vue, React, Angular, Astro, Ember and SolidJS. confection works out the light and dark colors from your brand colors.

[The documentation: how to install confection, set up your brand and use the components](https://github.com/BlueRival/confection#readme)

## Design once, deploy everywhere {#frameworks}

You find the form controls you want for a Vue app. Then you open the install guide and see that the library requires React.

Set the look of confection's components in one brand file. Build once and use your branded library in plain HTML, React, Vue, Angular, Astro, Ember or SolidJS. Native libraries for Android and iOS are planned.

<div class="confection-frameworks" role="group" aria-label="Supported and planned frameworks">
<ul class="confection-frameworks-row">
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTML"><svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path fill="#e44d26" d="M8 4H56L51.6 53L32 60L12.4 53Z"/><path fill="#f16529" d="M32 8H51.6L47.9 50.1L32 55.8Z"/><path fill="none" stroke="#fff" stroke-width="5" d="M45 18.5H21.5L22.6 31.5H42.5L41.3 43.3L32 46.3L22.9 43.3L22.5 38"/></svg><span>HTML and JavaScript</span></a></li>
<li><a href="https://react.dev/"><svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle cx="32" cy="32" r="5.5" fill="#61dafb"/><g fill="none" stroke="#61dafb" stroke-width="3"><ellipse cx="32" cy="32" rx="28" ry="11"/><ellipse cx="32" cy="32" rx="28" ry="11" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="28" ry="11" transform="rotate(120 32 32)"/></g></svg><span>React</span></a></li>
<li><a href="https://vuejs.org/"><svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path fill="#41b883" d="M2 8H14.5L32 38.5L49.5 8H62L32 60Z"/><path fill="#5d7690" d="M14.5 8H25.5L32 19.5L38.5 8H49.5L32 38.5Z"/></svg><span>Vue</span></a></li>
<li><a href="https://angular.dev/"><svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path fill="#dd0031" d="M32 3L59 12.5L54.9 47.5L32 61L9.1 47.5L5 12.5Z"/><path fill="#c3002f" d="M32 3L59 12.5L54.9 47.5L32 61Z"/><path fill="#fff" fill-rule="evenodd" d="M32 10L15 48H21.5L25 39.5H39L42.5 48H49ZM32 22.5L36.7 34H27.3Z"/></svg><span>Angular</span></a></li>
<li><a href="https://astro.build/"><svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path fill="currentColor" fill-rule="evenodd" d="M27 4H37L53 48C46.5 44.5 39.5 43 32 43C24.5 43 17.5 44.5 11 48ZM32 17L25.5 37.5C29.800 36.800 34.200 36.800 38.5 37.5Z"/><path fill="#ff5d01" d="M22 47.5C28.5 50 35.5 50 42 47.5C43.5 54 38 55.5 36 61C34.5 58.5 34.5 56.5 32.5 54.5C32 57 30.5 58 30.5 60.5C25 58.5 21 53 22 47.5Z"/></svg><span>Astro</span></a></li>
<li><a href="https://emberjs.com/"><svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><rect x="3" y="3" width="58" height="58" rx="13" fill="#e04e39"/><path fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="M11 40C24 41 42 32 40 21C38 12 24 17 23 34C22 52 38 52 53 39"/></svg><span>Ember</span></a></li>
<li><a href="https://www.solidjs.com/"><svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path fill="#76b3e1" d="M13 17C23 8 42 9 60 22L54 32C38 23 24 22 7 27Z"/><path fill="#2c4f7c" d="M7 29C24 24 40 26 54 35C58 38 58 43 54 47C44 56 24 54 4 41L10 32C26 41 38 43 48 40C36 33 22 33 7 38Z"/></svg><span>SolidJS</span></a></li>
<li><a href="https://kotlinlang.org/"><svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path fill="#7f52ff" d="M6 6H58L32 32L58 58H6Z"/><path fill="#e24462" d="M6 6H34L6 35Z"/><path fill="#c711e1" d="M34 6H58L6 58V35Z"/></svg><span>Kotlin for Android <small>Planned</small></span></a></li>
<li><a href="https://www.swift.org/"><svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><rect x="3" y="3" width="58" height="58" rx="13" fill="#f05138"/><path fill="#fff" d="M38 13C50 22 52.5 32 49.6 40C53.5 45 53.5 49.5 52.5 51.5C50 47.5 46.5 48 44 49C33 54 18.5 50 11 38.5C19 44 28 45.5 34.5 42C26 35.5 19 27 14.5 20.5C20.5 25.5 27 30.5 31.5 33C27 28 22 21.5 19 17C26 23.5 34.5 30.5 41 34.5C43 28 42 20 38 13Z"/></svg><span>Swift for iOS <small>Planned</small></span></a></li>
</ul>
</div>
