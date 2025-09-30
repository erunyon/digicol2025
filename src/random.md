---
layout: feature
title: Random
css: random.css
---
Return random values from a range or list. **Safari 26 only!**

<ul class="graph list--unstyled">
	<li></li>
	<li></li>
	<li></li>
	<li></li>
	<li></li>
	<li></li>
	<li></li>
</ul>

<pre><code class="language-css">height: random(20px, 200px);
background: rgb(
	random(0, 255),
	random(0, 255),
	random(0, 255)
);
</code></pre>

---

## random with step

<ul class="graph graph-step list--unstyled">
	<li></li>
	<li></li>
	<li></li>
	<li></li>
	<li></li>
	<li></li>
	<li></li>
</ul>

<pre><code class="language-css">height: random(50px, 200px, 50px);
</code></pre>

---

## random with animation

<ul class="graph graph-animation list--unstyled">
	<li></li>
	<li></li>
	<li></li>
	<li></li>
	<li></li>
	<li></li>
	<li></li>
</ul>

<pre><code class="language-css">animation: grow-bar random(0.2s, 2s) ease;
@keyframes grow-bar {
	from { height: 0; }
	to { height: random(50px, 200px); }
}
</code></pre>

---

## Random width/height

<pre><code class="language-css">div {
	width: random(20px, 100px);
	height: random(20px, 100px);
	top: random(0%, 80%);
	left: random(0%, 80%);
}
</code></pre>

<div class="circles">
	<div></div>
	<div></div>
	<div></div>
	<div></div>
</div>

---

## Random with custom ident

<pre><code class="language-css">div {
	width: random(--diameter, 20px, 100px);
	height: random(--diameter, 20px, 100px);
}
</code></pre>

<div class="circles circles2">
	<div></div>
	<div></div>
	<div></div>
	<div></div>
</div>

---

## Value shared across items

<pre><code class="language-css">div {
	background:rgb(
		random(element-shared, 0, 255),
		random(element-shared, 0, 255),
		random(element-shared, 0, 255)
	);
}
</code></pre>

<div class="circles circles3">
	<div></div>
	<div></div>
	<div></div>
	<div></div>
</div>

### Combine custom ident and element-shared

<pre><code class="language-css">div {
	width:random(--diameter element-shared, 20px, 100px);
	height:random(--diameter element-shared, 20px, 100px);
}
</code></pre>

---

## Brand color varations

<pre><code class="language-css">.alt-hsl {
	--bg-color: hsl(from var(--brand-blue) h s random(20%, 80%)); /* valid range: 0-100% */
	background-color: var(--bg-color);
	color: contrast-color(var(--bg-color));
}
</code></pre>

<div class="brand">
	<div class="primary">Brand Color</div>
	<div class="alt-hsl">HSL Random Lightness</div>
	<div class="alt-lch">LCH Random Lightness</div>
	<div class="alt-hsl-s">HSL Random Saturation</div>
	<div class="alt-lch-c">LCH Random Chroma</div>
</div>

---

## Would be fun… but alas

<pre><code class="language-css">/* Random background */
--string: "random-" random(1, 2, 1) ".webp";
background-image: url(var(--string));

/* Display random number */
element:after {
	--val: random(1, 20, 1);
	content: "You rolled a " var(--val) "!";
}

/* Display random content */
--random-img: random(1, 3, 1);
img { display: none; }
img:nth-child(var(--random-img)) { display: block; }
</code></pre>

<div class="test">
	<img src="/images/creatures/beholder.webp">
	<img src="/images/creatures/flumph.webp">
	<img src="/images/creatures/mimic.webp">
</div>