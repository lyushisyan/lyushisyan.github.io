---
title: Publications
description: "Research papers and preprints by Shixian Liu on phonon transport, thermal physics, and computational materials science."
permalink: /publications/
hide_title: true
figures: true
citations: true
extra_css:
  - /assets/css/components/listing.css
  - /assets/css/components/publications.css
---
{% assign published = "" | split: "," %}
{% assign preprints = "" | split: "," %}
{% for paper in site.data.publications %}
  {% assign venue = paper.journal | downcase %}
  {% if venue contains "preprint" or venue == "arxiv" %}
    {% assign preprints = preprints | push: paper %}
  {% else %}
    {% assign published = published | push: paper %}
  {% endif %}
{% endfor %}
{% assign year_groups = published | group_by: "year" %}
{% assign preprint_group = preprints | group_by_exp: "paper", "'preprints'" %}
{% assign publication_groups = preprint_group | concat: year_groups %}
{% assign lead_publications = site.data.publications | where: "self_lead", true %}
{% assign stats = site.data.site_stats %}
<header class="listing-hero publication-hero">
  <h1>Publications</h1>
  <a class="text-link" href="{{ '/assets/bibliography/publications-download.bib' | relative_url }}" download="publications.bib">{% include link-icon.html name='download' %} Download BibTeX</a>
</header>
<dl class="publication-overview">
  <div><dt>Journal articles</dt><dd>{{ published.size }}</dd></div>
  <div><dt>Preprints</dt><dd>{{ preprints.size }}</dd></div>
  <div><dt>Citations</dt><dd>{{ stats.citations }}</dd></div>
  <div><dt>h-index</dt><dd>{{ stats.h_index }}</dd></div>
</dl>
<div class="publication-source">
  <span>First or corresponding author on {{ lead_publications.size }} of {{ site.data.publications.size }} works</span>
  <span><a href="{{ stats.scholar_url }}" target="_blank" rel="noopener noreferrer">Google Scholar ↗</a> · Updated <time datetime="{{ stats.updated }}">{{ stats.updated | date: "%d %b %Y" }}</time></span>
</div>

<div class="publication-filters" hidden>
  <div role="group" aria-label="Filter by year or preprint status" class="publication-years">
    <button class="pub-btn" type="button" data-publication-year="all" aria-pressed="true">All</button>
    {% if preprints.size > 0 %}
      <button class="pub-btn" type="button" data-publication-year="preprints" aria-pressed="false">Preprints <span>{{ preprints.size }}</span></button>
    {% endif %}
    {% for group in year_groups %}
      <button class="pub-btn" type="button" data-publication-year="{{ group.name }}" aria-pressed="false">{{ group.name }} <span>{{ group.items.size }}</span></button>
    {% endfor %}
  </div>
  <label class="publication-role"><input type="checkbox" data-publication-filter="lead"> First or corresponding author</label>
  <label class="publication-search">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
    <input type="search" placeholder="Search papers, DOI or arXiv ID" aria-label="Search titles, authors, journals, abstracts, DOI or arXiv ID">
  </label>
</div>
<div class="publication-legend">
  <span><b>#</b> Equal contribution &nbsp; <b>*</b> Corresponding author</span>
  <span role="status" class="publication-results"></span>
</div>
<div class="publication-list">
  {% for group in publication_groups %}
    <section id="publications-{{ group.name }}" class="publication-year-group" aria-labelledby="publications-{{ group.name }}-heading">
      <div class="publication-year-heading-row">
        <h2 id="publications-{{ group.name }}-heading">{{ group.name | capitalize }}</h2>
        <span class="publication-year-count">{{ group.items.size }} {% if group.items.size == 1 %}paper{% else %}papers{% endif %}</span>
      </div>
      {% for publication in group.items %}
        {% include publication-card.html publication=publication %}
      {% endfor %}
    </section>
  {% endfor %}
  <p class="publication-empty" hidden>No results. Try a different search or <button class="pub-btn" type="button">Clear filters</button></p>
</div>
{% include publication-metadata.html %}
