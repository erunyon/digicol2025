---
layout: feature
title: "@mixin"
---
CSS <span class="term">@mixin</span> are functions that operate at the style rule level. See [CSS Mixins & Functions Explainer](https://css.oddbird.net/sasslike/mixins-functions/) for more information.

<p class="note">Not available ANYWHERE!</p>

<pre><code class="language-css">@mixin --button {
	padding: 0.5em 2em;
	border-radius: 2rem;
	text-decoration: none;
	color: white;
	background-color: black;
}

.btn--variant { @apply --button; }
</code></pre>

## With Custom Properties

<pre><code class="language-css">@mixin --button {
	padding: 0.5em 2em;
	border-radius: 2rem;
	text-decoration: none;
	color: var(--text, white);
	background-color: var(--bg, black);
}

.btn--variant {
	@apply --button;
	--text: #eee;
	--bg: DarkSlateGray;
}
</code></pre>

## With params

<pre><code class="language-css">@mixin --button (--bg, --radius) {
	--background: var(--bg, #000);
	--color: contrast-color(var(--background));

	@result {
		padding: 0.5em 2em;
		border-radius: var(--radius, 2rem);
		background-color: var(--background);
		color: var(--color);
	}
}

button.danger { @apply --button(maroon); }
</code></pre>
