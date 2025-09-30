---
layout: feature
title: Anchor Positioning
id: anchor-positioning
css: anchor-positioning.css
caniuse: https://caniuse.com/css-anchor-positioning
---
Anchor positioning places an element based on the position of another element.

<div class="note">Interop 2025 focus area. Newly available in Safari 26 (2025-09-15).</div>

<div class="anchor-guide">
	<div>Top Left</div>
	<div>Top Center</div>
	<div>Top Right</div>
	<div>Left Center</div>
	<div>⚓️</div>
	<div>Right Center</div>
	<div>Bottom Right</div>
	<div>Bottom Center</div>
	<div>Bottom Right</div>
</div>

<pre><code class="language-css">button { anchor-name: --user-menu; }
popover {
	position-anchor: --user-menu;
	position-area: bottom;
}
</code></pre>

<div class="ui">
	<select id="user-menu-select" class="user-menu-select">
		<option value="bottom" selected>bottom</option>
		<option value="top">top</option>
		<option value="right center">right center</option>
		<option value="left center">left center</option>
		<option value="bottom left">bottom left</option>
		<option value="top right">top right</option>
		<option value="bottom span-right">bottom span-right</option>
		<option value="left span-bottom">left span-bottom</option>
	</select>
	<button commandfor="user-menu" command="toggle-popover" class="user-button"><img src="/images/creatures/icons/mimic.webp" width="24" height="24" alt="Mimic"></button>
	<div id="user-menu" class="user-menu" popover="modal">
		<ul>
			<li><a href="#">Profile</a></li>
			<li><a href="#">Issues</a></li>
			<li><a href="#">Messages</a></li>
		</ul>
	</div>
</div>
<script>
let menu = document.getElementById('user-menu');
document.getElementById('user-menu-select').addEventListener('change', function(){
	menu.style.positionArea = this.value;
});
</script>

---

## Getting back to our "hints"

<pre><code class="language-html">&lt;a href="" class="the-link" interestfor="the-popover">The link&lt;/a>
&lt;div id="the-popover" class="the-popover" popover="hint">&lt;/div>
</code></pre>
<pre><code class="language-css">.the-link {
	anchor-name: --the-anchor-name;
}
.the-popover {
	position-anchor: --the-anchor-name;
	position-area: bottom span-right;
	position-try-fallbacks: flip-block;
}
</code></pre>

{% include '_stats_mimic.html' %}

---

### Provide multiple fallbacks

<pre><code class="language-css">
.the-popover {
	position-try-fallbacks: flip-block, flip-inline, flip-inline flip-block;
}
</code></pre>
<label><input id="multi-fallback" type="checkbox">Enable multiple fallbacks</label>
<script>
let stats = document.querySelector('.stat-block');
document.getElementById('multi-fallback').addEventListener('change', function(){
	stats.classList.toggle('multi-fallback');
});
</script>
---

## Animating anchored elements

<pre><code class="language-html">&lt;div class="anchor-grid">
	&lt;div class="sword-block">&lt;div class="sword">🗡️&lt;/div>&lt;/div>
	&lt;div class="creature">&lt;img src="…">&lt;/div>
	&lt;div class="creature">&lt;img src="…">&lt;/div>
&lt;/div>
</code></pre>

<div class="anchor-grid">
	<div class="sword-block"><div class="sword">🗡️</div></div>
	<div class="creature"><img src="/images/creatures/icons/mimic.webp" width="100" height="100" alt="Close-up of a Mimic. A treasure chest creature with sharp many teeth."></div>
	<div class="creature"><img src="/images/creatures/icons/flumph.webp" width="100" height="100" alt="Close-up of a Flumph. A jelly-fish-like creature with eye stalks."></div>
	<div class="creature"><img src="/images/creatures/icons/displacer-beast.webp" width="100" height="100" alt="Close-up of a Displacer Beast. A sleek black panther."></div>
	<div class="creature"><img src="/images/creatures/icons/beholder.webp" width="100" height="100" alt="Close-up of a Beholder. A red creature with one large eye on its body, and a dozen smaller on stalks."></div>
	<div class="creature"><img src="/images/creatures/icons/abyssal-chicken.webp" width="100" height="100" alt="Close-up of an Abyssal Chicken. A pink creature with armor plates and sharp teeth."></div>
	<div class="creature"><img src="/images/creatures/icons/hollyphant.webp" width="100" height="100" alt="Close-up of a Hollyphant. An orange elephant-like creature."></div>
	<div class="creature"><img src="/images/creatures/icons/cragcat.webp" width="100" height="100" alt="Close-up of a Cragcat. A large white cat with long fur."></div>
	<div class="creature"><img src="/images/creatures/icons/modron.webp" width="100" height="100" alt="Close-up of a Modron. A robot/creature hybrid with one large eye and gold plating."></div>
</div>

<pre><code class="language-css">.anchor-grid {
	.creature:hover {
		anchor-name: --hovered;
	}
	.sword-block {
		anchor-name: --hovered;
	}
	.sword {
		position: fixed;
		position-anchor: --hovered;
		top: anchor(top); /* alternative to position-area */
		left: anchor(left);
		transition: top 0.5s ease, left 0.5s ease;
	}
}
</code></pre>

<!--
---

## Action bar - &quot;follow the leader&quot; magnifying lens by Una Kravets

<p class="codepen" data-height="500" data-default-tab="result" data-slug-hash="ByoRXxa" data-pen-title="Action bar - &amp;quot;follow the leader&amp;quot; magnifying lens" data-user="una" style="height: 300px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; border: 2px solid; margin: 1em 0; padding: 1em;">
	<span>See the Pen <a href="https://codepen.io/una/pen/ByoRXxa">Action bar - &quot;follow the leader&quot; magnifying lens</a> by Una Kravets (<a href="https://codepen.io/una">@una</a>) on <a href="https://codepen.io">CodePen</a>.</span>
</p>
<script async src="https://public.codepenassets.com/embed/index.js"></script>
-->
---

## Positioning non-sibling elements

<pre><code class="language-html">&lt;div class="anchor-card">
	&lt;figure>&lt;img src="…">&lt;/figure>
	&lt;div class="card-content">
		&lt;span class="card-label">Card Label&lt;/span>
		&lt;h2>The Card Title&lt;/h2>
		&lt;p>The card content…&lt;/p>
	&lt;/div>
&lt;/div>
</code></pre>

<div class="grid grid-2">
	<div>
		<div class="anchor-card">
			<figure><img src="/images/lego-cobwebs.webp" width="1920" height="1440" alt="Two LEGO figures obscured by cobwebs."></figure>
			<div class="card-content">
				<span class="card-label">Card Label</span>
				<h2>The Card Title</h2>
				<p>The card content…</p>
			</div>
		</div>
	</div>
	<div class="anchor-controls">
		<label><input class="anchor-toggle" type="checkbox" data-class="absolute">Toggle absolute</label>
		<label><input class="anchor-toggle" type="checkbox" data-class="topleft">Toggle top/left</label>
		<label><input class="anchor-toggle" type="checkbox" data-class="anchored">Toggle position-anchor</label>
		<label>
			Layout
			<select id="card-layout-select">
				<option value="">Stacked</option>
				<option value="image-left">Image Left</option>
				<option value="image-right">Image Right</option>
			</select>
		</label>
<details><summary>Show styles</summary>
<pre><code class="language-css">figure { anchor-name:--card-image; }
.card-label {
	position-anchor: --card-image;
	position: absolute;
	left: anchor(left);
	top: anchor(top);
}
</code></pre>
</details>
	</div>
</div>
<script>
let anchor_card = document.querySelector('.anchor-card');
document.querySelectorAll('.anchor-toggle').forEach(function(item){
	item.addEventListener('change', function(item){
		let className = item.target.dataset.class;
		anchor_card.classList.toggle(className);
	});
});
document.getElementById('card-layout-select').addEventListener('change', function(){
	anchor_card.classList.remove('image-left', 'image-right');
	anchor_card.classList.add(this.value);
});
</script>

---

## Just because you can…

<select class="custom-select styled">
	<button>
		<selectedcontent></selectedcontent>
		<svg width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="m7 10l5 5l5-5z"/></svg>
	</button>
	<option>Select a monster</option>
	<option><img src="/images/creatures/icons/abyssal-chicken.webp"><span class="name"><a href="#" interestfor="chicken-popover" style="anchor-name:--chicken">Abyssal Chicken</a></span> <span class="size">Tiny</span></option>
	<option><img src="/images/creatures/icons/beholder.webp"><span class="name"><a href="#" interestfor="beholder-popover" style="anchor-name:--beholder">Beholder</a></span> <span class="size">Large</span></option>
	<option><img src="/images/creatures/icons/killer-rabbit.webp"><span class="name"><a href="#" interestfor="rabbit-popover" style="anchor-name:--rabbit">Rabbit of Caerbannog</a></span> <span class="size">Small</span></option>
	<option><img src="/images/creatures/icons/mimic.webp"><span class="name"><a href="#" interestfor="mimic-popover" style="anchor-name:--mimic">Mimic</a></span> <span class="size">Medium</span></option>
</select>
<div id="chicken-popover" class="popover no-backdrop popover-option" popover="hint" style="position-anchor:--chicken;">
	<div class="popover-content">
		<img src="/images/creatures/abyssal-chicken.webp">
		<div>
			<h2>Abyssal Chicken</h2>
			<p>Abyssal chickens were small creatures. They had leather wings but were not capable of sustained flight. Their wings were folded above them, giving them a tear-shaped appearance.</p>
		</div>
	</div>
</div>
<div id="beholder-popover" class="popover no-backdrop popover-option" popover="hint" style="position-anchor:--beholder;">
	<div class="popover-content">
		<img src="/images/creatures/beholder.webp">
		<div>
			<h2>Beholder</h2>
			<p>One glance at a beholder is enough to assess its foul and otherworldly nature. Aggressive, hateful, and greedy, these aberrations dismiss all other creatures as lesser beings, toying with them or destroying them.</p>
		</div>
	</div>
</div>
<div id="rabbit-popover" class="popover no-backdrop popover-option" popover="hint" style="position-anchor:--rabbit;">
	<div class="popover-content">
		<img src="/images/creatures/killer-rabbit.webp">
		<div>
			<h2>Rabbit of Caerbannog</h2>
			<p>The Rabbit of Caerbannog is a creature so foul, so cruel that no man yet has fought with it and lived! Bones of full fifty men lie strewn about its lair.</p>
		</div>
	</div>
</div>
<div id="mimic-popover" class="popover no-backdrop popover-option" popover="hint" style="position-anchor:--mimic;">
	<div class="popover-content">
		<img src="/images/creatures/mimic.webp">
		<div>
			<h2>Mimic</h2>
			<p>The mimic can use its action to polymorph into an object or back into its true, amorphous form.</p>
		</div>
	</div>
</div>