---
title: NEP-kappa Papers
description: "Software, method, and application papers associated with the NEP-kappa phonon-transport framework."
permalink: /software/nep-kappa-papers/
hide_title: true
extra_css:
  - /assets/css/components/software-papers.css
---
<header class="software-papers-header">
  <a class="software-papers-back text-link" href="{{ '/software/' | relative_url }}">← Software</a>
  <h1>NEP-kappa Papers</h1>
</header>

{% assign paper_groups = "software,applications" | split: "," %}
{% for group_name in paper_groups %}
  {% assign paper_items = site.data.nepkappa_papers[group_name] | sort: "number" | reverse %}
  <section class="software-paper-section" aria-labelledby="paper-group-{{ group_name }}-heading">
    {% if group_name == "software" %}
      <h2 id="paper-group-{{ group_name }}-heading">Software and method papers</h2>
    {% else %}
      <h2 id="paper-group-{{ group_name }}-heading">Research using NEP-kappa</h2>
    {% endif %}

    <ol class="software-paper-list" reversed>
      {% for item in paper_items %}
        {% assign paper = nil %}
        {% if item.publication_key %}
          {% assign paper = site.data.publications | where: "key", item.publication_key | first %}
        {% endif %}
        {% assign citation_authors = item.authors_html | default: paper.authors_html %}
        {% assign citation_title = item.title | default: paper.title %}
        {% assign citation_journal = item.journal | default: paper.journal %}
        {% assign citation_volume = item.volume | default: paper.volume %}
        {% assign citation_pages = item.pages | default: paper.pages %}
        {% assign citation_year = item.year | default: paper.year %}
        {% assign citation_doi = item.doi | default: paper.doi %}
        {% if citation_title %}
          <li value="{{ item.number }}"{% if item.publication_key %} id="{{ item.publication_key }}"{% endif %}>
            <h3><a class="title-link" href="https://doi.org/{{ citation_doi }}" target="_blank" rel="noopener noreferrer">{{ citation_title }}</a></h3>
            <p>{{ citation_authors }}</p>
            <em>{{ citation_journal }}</em>{% if citation_volume and citation_volume != "" %} <strong>{{ citation_volume }}</strong>{% endif %}{% if citation_pages and citation_pages != "" %}, {{ citation_pages }}{% endif %} ({{ citation_year }}).
            <a class="software-paper-doi" href="https://doi.org/{{ citation_doi }}" target="_blank" rel="noopener noreferrer">DOI ↗</a>
          </li>
        {% endif %}
      {% endfor %}
    </ol>
  </section>
{% endfor %}
