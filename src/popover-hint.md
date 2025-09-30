---
layout: feature
title: Popover Hint
id: popover-hint
css: popover.css
caniuse: https://caniuse.com/mdn-api_htmlelement_popover_hint
---
The <span class="term">popover="hint"</span> global HTML attribute creates a popover that is subordinate to popovers with a <span class="term">popover="auto"</span> attribute. You can use this to create tooltips that don't dismiss <span class="term">auto</span> popovers.

<pre><code class="language-html">&lt;a href="#" interestfor="a-hint-popover">The link text&lt;/a>

&lt;div id="a-hint-popover" popover="hint">
	…
&lt;/div>
</code></pre>

<div id="a-hint-popover" class="popover no-backdrop" popover="hint">
	I'm a popover!
</div>
<a href="#" interestfor="a-hint-popover" class="hover-link">Hover me!</a>

<!--
<pre><code class="language-css">/* Speed up the interest interaction; Does not work yet */
[interestfor] {
	interest-show-delay: 0.1s;
	interest-hide-delay: 0.1s;
}</code></pre>

-->
---

{% include '_stats_mimic.html' %}
