---
layout: feature
title: If
id: if
css: if.css
caniuse: https://caniuse.com/css-if
---
The <span class="term">if()</span> CSS function is an inline conditional that returns the **first valid value** based on a set of conditions.

<pre><code class="language-css">property: if(
	condition1: value1;
	condition2: value2;
	condition3: value3;
	else: value4
);
</code></pre>

<span class="term">if()</span> currently works with three different types of queries:

- style(): Style queries
- media(): Media queries
- supports(): Supports queries

---

## style()

<pre><code class="language-html">&lt;div class="light-dark bg-light">Light background&lt;/div>
&lt;div class="light-dark bg-dark">Dark background&lt;/div>
</code></pre>
<pre><code class="language-css">.bg-dark { --bg-color: black; }
.bg-light { --bg-color: white; }

.light-dark {
	background-color: var(--bg-color);
	color: if(
		style(--bg-color: white): black;
		else: white
	);
}
</code></pre>

<div class="d-flex">
	<div class="light-dark bg-light">Light background</div>
	<div class="light-dark bg-dark">Dark background</div>
</div>

<!--
---

<pre><code class="language-html">&lt;li class="card" data-alignment="lawful-good">…&lt;/li>
&lt;li class="card" data-alignment="neutral">…&lt;/li>
&lt;li class="card" data-alignment="chaotic-evil">…&lt;/li>
</code></pre>

<pre><code class="language-css">.card {
	--alignment: attr(data-alignment type(<custom-ident>));

	background-color: if(
		style(--alignment: lawful-good): PaleGreen;
		style(--alignment: neutral): Cornsilk;
		style(--alignment: chaotic-evil): LightCoral;
		else: #f7f7f7);

	color: if(
		style(--alignment: lawful-good): black;
		style(--alignment: neutral): black;
		style(--alignment: chaotic-evil): white;
		else: black);
}
</code></pre>

<ul class="alignments card-group list--unstyled">
	<li class="card" data-alignment="lawful-good">
		<div class="card-body">
			<p class="card-title"><a class="card-link" href="#">Aspect of Bahamut</a></p>
			<div class="card-content">Known as the Platinum Dragon, Bahamut is the patron and progenitor of metallic dragons.</div>
		</div>
	</li>
	<li class="card" data-alignment="neutral">
		<div class="card-body">
			<p class="card-title"><a class="card-link" href="#">Lowarnizel</a></p>
			<div class="card-content">Lowarnizel is a young amethyst dragon, and his companion is a lawful neutral human mage named Gossa.</div>
		</div>
	</li>
	<li class="card" data-alignment="chaotic-evil">
		<div class="card-body">
			<p class="card-title"><a class="card-link" href="#">Nurvureem</a></p>
			<div class="card-content">Nurvureem was a draa'zekyl shadow dragon with a fell reputation among the inhabitants of the Dessarin River Valley.</div>
		</div>
	</li>
</ul>
-->
---

## media()

<div class="grid grid-2">
<div><h3>Using Media Queries</h3>
<pre><code class="language-css">.custom-heading {
	font-size: 2rem;
}
@media (width >= 1000px) {
	.custom-heading { font-size: 4rem; }
}
@media (width >= 1400px) {
	.custom-heading { font-size: 6rem; }
}
</code></pre>
</div>
<div><h3>Using if()</h3>
<pre><code class="language-css">.custom-heading {
	font-size: if(
		media(width >= 1400px): 6rem;
		media(width >= 1000px): 4rem;
		else: 2rem
	);
}
</code></pre>
</div>
</div>

<h2 class="custom-heading">How would you like to do this?</h2>

## Simple grid

<pre><code class="language-css">.grid {
	display: grid;
	grid-template-columns:
		if(
			media(width >= 1600px): repeat(auto-fit, minmax(250px, 1fr));
			media(width >= 1200px): repeat(3, 1fr);
			media(width >= 800px): repeat(2, 1fr);
			else: 1fr;
		);
}</code></pre>

---
<!--
## @media (pointer: fine)

<pre><code class="language-css">.btn {
	aspect-ratio: 1;
	width: 44px;
}

@media (pointer: fine) {
	.btn {
		width: 32px;
	}
}</code></pre>

is equivalent to…

<pre><code class="language-css">.btn {
	aspect-ratio: 1;
	width: if(
		media(pointer: fine): 32px;
		else: 44px
	);
}</code></pre>

---
-->
## supports()

<pre><code class="language-css">.heading {
	color: #333;
}
@supports(color: light-dark(red, red)){
	.heading { color: light-dark(#333, #fff); }
}
</code></pre>

is equivalent to…

<pre><code class="language-css">.heading {
	color: #333;
	color: if(
		supports(color: light-dark(red, red): light-dark(#333, #fff));
	);
}</code></pre>