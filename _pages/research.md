---
title: "Research"
permalink: /research/
---

<!-- The papers, their topics and their links are in _data/research.yml -->

{% for t in site.data.research.topics %}
<h2 id="{{ t.key }}">{{ t.title }}</h2>
{% include topic-papers.html topic=t.key %}
{% endfor %}
<h2 id="policy-and-other-writing">Policy and other writing</h2>
{% include policy-papers.html %}
