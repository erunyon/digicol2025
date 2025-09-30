---
layout: feature
title: Function
id: function
css: function.css
caniuse: https://caniuse.com/mdn-css_at-rules_function
---
The <span class="term">@function</span> CSS at-rule defines a custom function that takes CSS values or custom properties as arguments, and returns a CSS value.

<pre><code class="language-css">@function --my-function(){
	result: value;
}</code></pre>
<pre><code class="language-css">selector: --my-function();</code></pre>

---

## Last valid value is returned

<pre><code class="language-css">@function --pi-val() {
	result: 3.14;
	result: 3.14159;
}
</code></pre>

---

## Convert length to negative value

<pre><code class="language-css">@function --negative(--value &lt;length>) {
	result: calc(-1 * var(--value));
}

html {
	margin: --negative(1rem); /* Returns "-1rem" */
}
</code></pre>

---

## Opacity

Courtesy Una Kravets

<pre><code class="language-css">@function --opacity(--color &lt;color>, --opacity &lt;percentage>) {
	result: rgb(from var(--color) r g b / var(--opacity));
}
h2 {
	color: --opacity(#bc0f0f, 50%);
}
</code></pre>

<div class="demo"><h2>Adventure awaits</h2></div>

---

### Media queries are allowed

<pre><code class="language-css">@function --grid-gap() {
	result: 1rem;

	@media (width > 1000px) {
		result: 2rem;
	}
}
.grid {
	gap: --grid-gap();
}
</code></pre>

---

### Default values

<pre><code class="language-css">@function --opacity(--color: #000, --opacity &lt;percentage>: 80%) {
	result: rgb(from var(--color) r g b / var(--opacity));
}
h2 {
	color: --opacity(#bc0f0f);
}
</code></pre>

---

### Empty values not supported *yet*

<pre><code class="language-css">@function --border(--size: 1px, --style: solid, --color: #000) {
	result: --size --style --color;
}
h2 {
	border: --border(, , #bc0f0f);
}
</code></pre>

<div class="demo-border"><h2>Border demo fails</h2></div>

---

## Combining @function with if()

Simplification of styles in our design system.

<pre><code class="language-css">:root {
	--grid-gap-sm: 0.5rem;
	--grid-gap: 1.75rem;
	--grid-gap-lg: 2.5rem;
}
@media (width > 80em) {
	:root {
		--grid-gap-sm: 1.25rem;
		--grid-gap: 2.75rem;
		--grid-gap-lg: 4.5rem;
	}
}

.container {
	display: grid;
	gap: var(--grid-gap-sm);
}
</code></pre>

Alternative using @function

<pre><code class="language-css">@function --grid-gap(--size: md) {
	--gap: if(
		style(--size: sm): 0.5rem;
		style(--size: md): 1.75rem;
		style(--size: lg): 2.5rem;
	);
	@media (width > 80em) {
		--gap: if(
			style(--size: sm): 1.25rem;
			style(--size: md): 2.75rem;
			style(--size: lg): 4.5rem;
		);
	}
	result: var(--gap);
}

.container {
	display: grid;
	gap: --grid-gap() /* or */ --grid-gap(sm);
}
</code></pre>

<select class="size-select">
	<option value="sm">Small (sm)</option>
	<option value="md" selected>Medium (md)</option>
	<option value="lg">Large (lg)</option>
</select>
<div class="grid-gap-demo">

- Barbarian
- Bard
- Cleric
- Druid
- Fighter
- Monk
- Paladin
- Ranger
- Rogue
- Sorcerer
- Warlock
- Wizard

</div>
<script>
let list = document.querySelector('.grid-gap-demo ul');
let select = document.querySelector('.size-select');
document.addEventListener('DOMContentLoaded', () => {
	select.addEventListener('change', function(){
		list.style.gap = `--grid-gap(${this.value})`;
	});
});
</script>