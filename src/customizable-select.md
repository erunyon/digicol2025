---
layout: feature
title: Customizable Select
id: customizable-select
css: customizable-select.css
caniuse: https://caniuse.com/mdn-css_properties_appearance_base-select
---
The <span class="term">&lt;select&gt;</span> element's appearance, including the button, selected option, picker dropdown, and options, can be customized using CSS.

## A standard select

<select class="basic">
	<option>Select a monster</option>
	<option><img src="/images/creatures/icons/abyssal-chicken.webp"> Abyssal Chicken <span class="size">Tiny</span></option>
	<option><img src="/images/creatures/icons/beholder.webp"> Beholder <span class="size">Large</span></option>
	<option><img src="/images/creatures/icons/displacer-beast.webp"> Displacer Beast <span class="size">Large</span></option>
	<option><img src="/images/creatures/icons/flumph.webp"> Flumph <span class="size">Small</span></option>
	<option><img src="/images/creatures/icons/mimic.webp"> Mimic <span class="size">Medium</span></option>
</select>

<div class="grid grid-2">
<pre><code class="language-html">&lt;select>
	&lt;option>Select a monster&lt;/option>
	&lt;option>
		&lt;img src="…"> Abyssal Chicken
		&lt;span class="size">Tiny&lt;/span>
	&lt;/option>
&lt;/select>
</code></pre>
<pre><code class="language-css">select .size {
	font-style: italic;
}
</code></pre>
</div>

---

## appearance: base-select

<select class="custom-select mb-2">
	<option>Select a monster</option>
	<option><img src="/images/creatures/icons/abyssal-chicken.webp"> Abyssal Chicken <span class="size">Tiny</span></option>
	<option><img src="/images/creatures/icons/beholder.webp"> Beholder <span class="size">Large</span></option>
	<option><img src="/images/creatures/icons/displacer-beast.webp"> Displacer Beast <span class="size">Large</span></option>
	<option><img src="/images/creatures/icons/flumph.webp"> Flumph <span class="size">Small</span></option>
	<option><img src="/images/creatures/icons/mimic.webp"> Mimic <span class="size">Medium</span></option>
</select>

<pre><code class="language-css">select {
	&, &::picker(select) {
		appearance: base-select;
	}
}
</code></pre>

**NOTE**: Using base-select loses a number of features and behaviors:

- The <span class="term">&lt;select></span> stops taking the width of the longest &lt;option>.
- It doesn't trigger built-in mobile operating system components.

### Noteworthy details

- <span class="term">&lt;button>&lt;selectedcontent>&lt;/selectedcontent>&lt;/button></span> represents the select "button". Defaults to the option text.
- <span class="term">::picker(select)</span> pseudo-element targets the entire contents of the picker. This includes all elements inside the &lt;select> element, except the first child &lt;button>.
- <span class="term">::picker-icon</span> pseudo-element targets the icon inside the select button — the arrow that points down when the select is closed.
- <span class="term">::checkmark</span> pseudo-element targets the checkmark placed inside the currently-selected &lt;option>.
- <span class="term">:open</span> selector allows for targeting the open state.

<hr>

## Additional markup and styles

<select class="custom-select styled">
	<button>
		<selectedcontent></selectedcontent>
		<svg width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="m7 10l5 5l5-5z"/></svg>
	</button>
	<option>Select a monster</option>
	<option><img src="/images/creatures/icons/abyssal-chicken.webp"><span class="name">Abyssal Chicken</span> <span class="size">Tiny</span></option>
	<option><img src="/images/creatures/icons/beholder.webp"><span class="name">Beholder</span> <span class="size">Large</span></option>
	<option><img src="/images/creatures/icons/displacer-beast.webp"><span class="name">Displacer Beast</span> <span class="size">Large</span></option>
	<option><img src="/images/creatures/icons/flumph.webp"><span class="name">Flumph</span> <span class="size">Small</span></option>
	<option><img src="/images/creatures/icons/mimic.webp"><span class="name">Mimic</span> <span class="size">Medium</span></option>
</select>

<pre><code class="language-html">&lt;select>
	&lt;button>
		&lt;selectedcontent>&lt;/selectedcontent>
		&lt;svg width="24" height="24" viewBox="0 0 24 24">…&lt;/svg>
	&lt;/button>
	&lt;option>Select a monster&lt;/option>
	&lt;option>
		&lt;img src="abyssal-chicken.webp">
		&lt;span class="name">Abyssal Chicken&lt;/span>
		&lt;span class="size">Tiny&lt;/span>
	&lt;/option>
	…
&lt;/select></code></pre>

<!--
## Web.dev demos

<p class="codepen" data-height="500" data-default-tab="result" data-slug-hash="gbOKyRZ" data-pen-title="Custom &amp;lt;select&amp;gt; examples" data-user="web-dot-dev" style="height: 300px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; border: 2px solid; margin: 1em 0; padding: 1em;">
  <span>See the Pen <a href="https://codepen.io/web-dot-dev/pen/gbOKyRZ">
  Custom &lt;select&gt; examples</a> by web.dev (<a href="https://codepen.io/web-dot-dev">@web-dot-dev</a>)
  on <a href="https://codepen.io">CodePen</a>.</span>
</p>
<script async src="https://public.codepenassets.com/embed/index.js"></script>
-->