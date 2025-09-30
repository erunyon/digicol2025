---
layout: default
title: Table of Contents
body_class: b-toc
---
# {{ title }}

{%- for page in collections.pages %}
	{%- if page.nav %}
- [{{ page.data.title }}]({{ page.url }})
	{%- endif %}
{%- endfor %}
