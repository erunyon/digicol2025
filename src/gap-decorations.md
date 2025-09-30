---
layout: feature
title: Gap decorations
id: gap-decorations
css: 'gap-decorations.css'
---

The <span class="term">column-rule</span> and <span class="term">row-rule</span> CSS properties display decorative lines between columns and rows of a flex, grid, or multi-column layout.

### Adding lines

- column-rule
- row-rule

## Cards

<div class="grid grid-2">
<pre><code class="language-html">&lt;div class="card-body">
	&lt;p class="card-title">…&lt;/p>
	&lt;div class="card-content">…&lt;/div>
	&lt;p class="card-footer">…&lt;/p>
&lt;/div>
</code></pre>
<pre><code class="language-css">.card-body {
	display: flex;
	row-rule: 5px solid gray;
}
</code></pre>
</div>

<ul class="card-group card-group-1 list--unstyled">
	{% card "faerie-dragon.webp" "Faerie Dragon" "Like many dragons, they tended to be pranksters, but faerie dragons were especially mischievous." %}
	{% card "flumph.webp" "Flumph" "Flumphs were wise and possessed advanced knowledge of philosophy and other subjects." %}
	{% card "hollyphant.webp" "Hollyphant" "Hollyphants loved helping good creatures, did not care much for those of a neutral bent." %}
</ul>

---

<div class="grid grid-2">
<pre><code class="language-html">&lt;div class="card-body">
	&lt;p class="card-title">…&lt;/p>
	&lt;div class="card-content">…&lt;/div>
	&lt;p class="card-footer">…&lt;/p>
&lt;/div>
</code></pre>
<pre><code class="language-css">.card-body {
	row-rule: 5px solid DarkRed,
						4px dashed DarkSlateGray;
}
</code></pre>
</div>

<ul class="card-group card-group-2 list--unstyled">
	{% card "faerie-dragon.webp" "Faerie Dragon" "Like many dragons, they tended to be pranksters, but faerie dragons were especially mischievous." %}
	{% card "flumph.webp" "Flumph" "Flumphs were wise and possessed advanced knowledge of philosophy and other subjects." %}
	{% card "hollyphant.webp" "Hollyphant" "Hollyphants loved helping good creatures, did not care much for those of a neutral bent." %}
</ul>

---

## Using "repeat" with row/column rules

<pre><code class="language-css">row-rule:
	repeat(2, 10px dotted DarkRed),
	10px solid DarkOrange,
	repeat(auto, 10px dashed DarkGreen);
</code></pre>

<ul class="row-rule-repeat">
	<li><strong>Barbarian:</strong> A fierce warrior who channels primal fury into a state of rage to become a powerful, unarmored combatant.</li>
	<li><strong>Bard:</strong> A master of music, art, and storytelling, a bard's magic inspires allies and manipulates foes.</li>
	<li><strong>Cleric:</strong> A devout servant of a god or divine force, who can heal allies, bolster their party, and smite enemies with divine power.</li>
	<li><strong>Druid:</strong> A protector of the natural world, a druid can shapeshift into animals and wield the forces of nature through their magic.</li>
	<li><strong>Fighter:</strong> A master of all weapons and armor, a fighter is a versatile and effective combatant, capable of adapting to any situation on the battlefield.</li>
	<li><strong>Monk:</strong> A disciplined martial artist who perfects their body and mind to channel a magical energy called ki, allowing for supernatural feats.</li>
	<li><strong>Paladin:</strong> A holy warrior bound by a sacred oath, a paladin uses their divine power to protect the innocent and vanquish evil.</li>
	<li><strong>Ranger:</strong> A master of the wilderness, a ranger is a skilled hunter and tracker who uses a blend of martial prowess and primal magic.</li>
	<li><strong>Rogue:</strong> A stealthy and dexterous expert in subterfuge and cunning, a rogue excels at finding and exploiting enemy weaknesses.</li>
	<li><strong>Wizard:</strong> A scholarly magic-user who studies and memorizes spells from a spellbook, a wizard has access to a vast and versatile arsenal of arcane power.</li>
</ul>

---

## Breaks and Outsets

The <span class="term">rule-break</span>, <span class="term">rule-outset</span>, and <span class="term">rule-paint-order</span> properties control the appearance of these lines.

- column/row-rule-break: none/intersection/spanning-item
- column/row-rule-outset: length value

<pre><code class="language-css">.stats {
	column-rule-outset: 0;
	column-rule-break: intersection;
}</code></pre>

<ul class="stats">
	<li class="stat-item">
		<span class="stat-value">75</span><span class="stat-label">undergraduate majors</span>
	</li>
	<li class="stat-item">
		<span class="stat-value">8</span><span class="stat-label">colleges and schools</span>
	</li>
	<li class="stat-item">
		<span class="stat-value">1/71</span><span class="stat-label">AAU members</span>
	</li>
	<li class="stat-item">
		<span class="stat-value">8,923</span><span class="stat-label">undergraduate students</span>
	</li>
	<li class="stat-item">
		<span class="stat-value">4,206</span><span class="stat-label">graduate/professional students</span>
	</li>
	<li class="stat-item">
		<span class="stat-value">1,526</span><span class="stat-label">instructional faculty</span>
	</li>
	<li class="stat-item">
		<span class="stat-value">#12</span><span class="stat-label">university in the nation (College Consensus, 2025, average rating from Forbes, Money, U.S. News &amp; World Report)</span>
	</li>
	<li class="stat-item">
		<span class="stat-value">Top 10</span><span class="stat-label">collegiate workplace (The Chronicle of Higher Education, 2025)</span>
	</li>
	<li class="stat-item">
		<span class="stat-value">#1</span><span class="stat-label">America’s Best Large Employer. <em>Forbes, 2025</em></span>
	</li>
</ul>

---

## Interactive Demo

Microsoft's interactive demo showcases the features of the CSS Gaps Decorations Module Level 1.

[CSS Gap Decorations playground](https://microsoftedge.github.io/Demos/css-gap-decorations/playground.html)

### Paint order

<span class="term">rule-paint-order</span>: row-over-column | column-over-row