---
title: "Research"
permalink: /research/
---

<div class="opening research-open"><p>I study how firms organize themselves, and how they adapt when the world around them changes. I work with large firm-level datasets and run field experiments with organizations. The papers below are grouped by topic, with published and unpublished work together.</p><img src="{{ '/images/research-talk.jpg' | relative_url }}" alt="Maria Guadalupe speaking at a conference" width="1134" height="756"></div>

<!-- The papers, their topics and their links are in _data/research.yml -->

{% for t in site.data.research.topics %}
<h2 id="{{ t.key }}">{{ t.title }}</h2>
<p class="lead">{{ t.about }}</p>
{% include topic-papers.html topic=t.key %}
{% endfor %}
<h2 id="policy-and-other-writing">Policy and other writing</h2>
{% include policy-papers.html %}
