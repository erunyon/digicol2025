---
layout: feature
title: Image Set
id: image-set
caniuse: https://caniuse.com/mdn-css_types_image_image-set
css: 'image-set.css'
---
The <span class="term">image-set()</span> CSS function provides a set of images from which the browser can choose, depending on the device capabilities.

<div class="d-flex">
<div>

## srcset

<pre><code class="language-html">&lt;img src="photo-800.jpg" alt=""
	srcset="photo-800.jpg 800w,
		      photo-1400.jpg 1400w,
		      photo-2000.jpg 2000w">
</pre></code>
</div>
<div>

## picture

<pre><code class="language-html">&lt;picture>
	&lt;source srcset="photo.avif" type="image/avif">
	&lt;source srcset="photo.webp" type="image/webp">
	&lt;img src="photo.jpg" alt="photo">
&lt;/picture></pre></code>
</div>
</div>

---

## Image density

<div class="grid grid-2">
<pre><code class="language-css">background-image: image-set(
	url("brass-dragon-wyrmling.webp") 1x,
	url("brass-dragon.webp") 2x
);
</code></pre>
<div class="image-set image-set-density"></div>
</div>

---

## Image format

<pre><code class="language-css">background-image: image-set(
	"feature.avif" type("image/avif"),
	"feature.webp" type("image/webp"),
	"feature.png" type("image/png")
);
</code></pre>

---

## Combination format and resolution

<pre><code class="language-css">.div {
	background-image: url("png-sm.png); // for older browsers
	background-image: image-set(
		"webp-sm.webp" type("image/webp") 1x,
		"webp-lg.webp" type("image/webp") 2x,
		"png-sm.png" type("image/png") 1x,
		"png-lg.png" type("image/png") 2x
	);
}
</code></pre>

<!-- <div class="image-set image-set-combo"></div> -->