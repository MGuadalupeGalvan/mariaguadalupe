---
title: "Research"
permalink: /research/
---

<p class="page-intro">I study how firms organize themselves, and how they adapt when the world around them changes. I work with large firm-level datasets and run field experiments with organizations. The papers below are grouped by topic, with published and unpublished work together.</p>

<!-- The papers, their topics and their links are in _data/research.yml -->

{% for t in site.data.research.topics %}
<h2 id="{{ t.key }}">{{ t.title }}</h2>
<p class="lead">{{ t.about }}</p>
{% include topic-papers.html topic=t.key %}
{% endfor %}
<h2 id="policy-and-other-writing">Policy and other writing</h2>
{% include policy-papers.html %}
<h2 id="insead-knowledge">INSEAD Knowledge articles</h2>
<ul>
{% for k in site.data.research.knowledge %}<li><a href="{{ k.url }}">{{ k.title }}</a>{% if k.with %}, with {{ k.with }}{% endif %}, {{ k.year }}</li>
{% endfor %}</ul>
