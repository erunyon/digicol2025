---
layout: feature
title: Scope
id: scope
css: 'scope.css'
caniuse: https://caniuse.com/css-cascade-scope
---

The <span class="term">@scope</span> CSS at-rule enables you to select elements in specific DOM subtrees, targeting elements precisely without writing overly-specific selectors that are hard to override, and without coupling your selectors too tightly to the DOM structure.

<div class="note">Interop 2025 focus area. Firefox Nightly 93% complete.</div>

<pre><code class="language-css">@scope (scope root) to (scope limit) {
	/* … */
}
</code></pre>

## Nested CSS

Adding styles to the selector…

<pre><code class="language-css">.card {
	& {}
	& .element { }
}
</code></pre>

## Scoped CSS

<span class="term">&</span> would also work, but inherits the specificity of the <span class="term">@scope</span> selector.

<div class="grid grid-2">
<pre><code class="language-css">@scope (.card) {
	.child-element { }
}
</code></pre>
<pre><code class="language-css">@scope (.card) {
	:scope {}
	:scope .child-element { }
}
</code></pre>
</div>

---

<pre><code class="language-html">&lt;div class="card">
	&lt;figure class="card-image">&lt;/figure>
	&lt;div class="card-body">
		&lt;p class="card-title">
			&lt;a href="#">Faerie Dragon&lt;/a>
		&lt;/p>
		&lt;div class="card-content">
			&lt;p>Like many dragons…&lt;/p>
		&lt;/div>
		&lt;p class="card-footer">
			&lt;a href="#">Read more about Faerie Dragon&lt;/a>
		&lt;/p>
	&lt;/div>
&lt;/div>
</code></pre>

<pre><code class="language-css">.card {
	a { color:red; }
}
</code></pre>

{% assign group_class = 'card-group-1' %}
{% include '_card_group_basic.html' %}

---

## Using @scope

<pre><code class="language-css">@scope (.card) {
	a { color:red; }
}
</code></pre>

{% assign group_class = 'card-group-2' %}
{% include '_card_group_basic.html' %}

---

## Add @scope boundary

<div class="grid grid-2">
<pre><code class="language-css">@scope (.card) to (.card-content) {
	a { color:red; }
}
</code></pre>
<pre><code class="language-html">&lt;div class="card">
	&lt;div class="card-body">
		&lt;p class="card-title">…&lt;/p>
		&lt;div class="card-content">…&lt;/div>
		&lt;p class="card-footer">…&lt;/p>
	&lt;/div>
&lt;/div>
</code></pre>
</div>

{% assign group_class = 'card-group-3' %}
{% include '_card_group_basic.html' %}

---

## Nested navs

<pre><code class="language-html">&lt;nav class="nav--subnav">
	&lt;ul class="nav-level-1">
		&lt;li class="active">&lt;a href="">Level 1&lt;/a>
			&lt;ul class="nav-level-2">
				&lt;li class="active">&lt;a href="">Level 2&lt;/a>
					&lt;ul class="nav-level-3">
						&lt;li class="active">&lt;a href="">Level 3&lt;/a>
							&lt;ul class="nav-level-4">
								&lt;li class="active">&lt;a href="" class="current">Level 4&lt;/a>&lt;/li>
							&lt;/ul>
						&lt;/li>
					&lt;/ul>
				&lt;/li>
			&lt;/ul>
		&lt;/li>
	&lt;/ul>
&lt;/nav>
</code></pre>

### Applies to links at all levels

<pre><code class="language-css">.nav--subnav {
	.nav-level-1 a { /* some styles */ }
}
</code></pre>

### Scope to a single level

<div class="grid grid-2">
	<pre><code class="language-css">.nav--subnav {
	@scope (.nav-level-1) to (ul) {
		a { font-weight: bold; }
	}
	@scope (.nav-level-3) to (ul) {
		/* Does not inherit bold */
		a { text-transform: uppercase; }
	}
}</code></pre>
	<nav class="nav--subnav">
		<ul class="nav-level-1">
			<li class="active"><a href="">Level 1</a>
				<ul class="nav-level-2">
					<li class="active"><a href="">Level 2</a>
						<ul class="nav-level-3">
							<li class="active"><a href="">Level 3</a>
								<ul class="nav-level-4">
									<li class="active"><a href="" class="current">Level 4</a></li>
								</ul>
							</li>
						</ul>
					</li>
				</ul>
			</li>
		</ul>
	</nav>
</div>