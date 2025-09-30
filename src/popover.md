---
layout: feature
title: Popover
id: popover
css: popover.css
caniuse: https://caniuse.com/mdn-api_htmlelement_popover
---
The <span class="term">popover</span> HTML attribute creates an overlay to display content on top of other page content.

<button popovertarget="mypopover">Toggle the popover</button>
<div id="mypopover" popover class="popover">Popover 1 content</div>

<pre><code class="language-html">&lt;button popovertarget="thepopover">Toggle the popover&lt;/button>
&lt;div id="thepopover" popover>Popover 1 content&lt;/div>
</code></pre>

---

<div class="grid grid-2 align-items-center">
	<h2>command and commandfor</h2>
	<baseline-status class="baseline-status" featureId="invoker-commands"></baseline-status>
</div>

<div class="note">Available in Safari Technology Preview</div>

The <span class="term">command</span> and <span class="term">commandfor</span> attributes for the <span class="term">&lt;button></span> element dispatch an action to an element when the button is invoked.

- show-popover
- hide-popover
- toggle-popover

<pre><code class="language-html">&lt;button commandfor="popover2" command="show-popover">Open Popover&lt;/button>
&lt;div id="popover2" popover>Popover 2 content&lt;/div>
</code></pre>

<button commandfor="popover2" command="show-popover">Open Popover</button>
<div id="popover2" popover class="popover no-backdrop">Popover 2 content</div>

<pre><code class="language-html">&lt;button commandfor="popover" command="toggle-popover">Toggle Popover&lt;/button>
&lt;div id="popover" popover class="popover no-backdrop">
	&lt;p>Popover content&lt;/p>
	&lt;button commandfor="popover" command="hide-popover">Close Popover&lt;/button>
&lt;/div>
</code></pre>

<button commandfor="popover3" command="toggle-popover">Toggle Popover</button>
<div id="popover3" popover class="popover no-backdrop">
	<p>Popover 3 content</p>
	<button commandfor="popover3" command="hide-popover">Close Popover</button>
</div>

---

### Dialog

- show-modal
- close

<button commandfor="confirm-dialog" command="show-modal">Delete Record</button>
<dialog id="confirm-dialog" class="confirm-dialog">
	<header>
		<h1>Delete Record?</h1>
		<button commandfor="confirm-dialog" command="close" aria-label="Close" value="close" class="close">×</button>
	</header>
	<p>Are you sure? This action cannot be undone.</p>
	<footer>
		<button commandfor="confirm-dialog" command="close" value="cancel">Cancel</button>
		<button commandfor="confirm-dialog" command="close" value="delete">Delete</button>
	</footer>
</dialog>

<script>
document.getElementById('confirm-dialog').addEventListener("close", (event) => {
	alert("The return value = " + event.target.returnValue);
});
</script>

<pre><code class="language-html">&lt;button commandfor="confirm-dialog" command="show-modal">Delete Record&lt;/button>

&lt;dialog id="confirm-dialog">
	&lt;header>
		&lt;h1>Delete Record?&lt;/h1>
		&lt;button commandfor="confirm-dialog" command="close" value="close">×&lt;/button>
	&lt;/header>
	&lt;p>Are you sure? This action cannot be undone.&lt;/p>
	&lt;footer>
		&lt;button commandfor="confirm-dialog" command="close" value="cancel">Cancel&lt;/button>
		&lt;button commandfor="confirm-dialog" command="close" value="delete">Delete&lt;/button>
	&lt;/footer>
&lt;/dialog>
</code></pre>
<pre><code class="language-javascript">document.getElementById('confirm-dialog').addEventListener("close", (event) => {
	alert("The return value = " + event.target.returnValue);
});
</code></pre>