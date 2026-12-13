---
title: Software
description: "Open-source scientific software developed by Shixian Liu for thermal transport and computational materials research."
permalink: /software/
hide_title: true
figures: true
citations: true
extra_css:
  - /assets/css/components/listing.css
  - /assets/css/components/software.css
---
<section class="listing-hero software-hero" aria-labelledby="software-heading">
  <div>
    <h1 id="software-heading">Software</h1>
    <p class="listing-hero-summary">Open-source software for phonon calculations and thermal transport simulations.</p>
  </div>
</section>

<div class="software-grid">
  {% for project in site.data.software %}
    {% assign stats = site.data.software_stats[project.name] %}
    {% assign paper = site.data.publications | where: "key", project.citations[0] | first %}
    <article id="{{ project.id }}" class="card software-card">
      <header class="software-heading-row">
        <img class="software-logo" src="{% include thumbnail-url.html image=project.logo %}" width="64" height="60" alt="">
        <div>
          <h2>{{ project.name }}</h2>
          {% if stats %}
            <div class="software-meta">
              <a href="{{ project.link }}/releases/tag/{{ stats.version | uri_escape }}">{{ stats.version | escape }}</a>
              <time datetime="{{ stats.released }}">{{ stats.released | date: "%b %-d, %Y" }}</time>
              <a href="{{ project.link }}/stargazers">{{ stats.stars }} {% if stats.stars == 1 %}star{% else %}stars{% endif %}</a>
              <a href="{{ project.link }}/forks">{{ stats.forks }} {% if stats.forks == 1 %}fork{% else %}forks{% endif %}</a>
            </div>
          {% endif %}
        </div>
      </header>
      <div class="software-body">
        <p>{{ project.description }}</p>
        <ul class="software-tags">{% for tag in project.tags %}<li>{{ tag }}</li>{% endfor %}</ul>
        {% include software-links.html project=project paper=paper %}
      </div>
      <a class="software-figure" href="{{ paper.preview | relative_url }}" data-figure="{{ project.figure | escape }}" target="_blank" rel="noopener noreferrer">
        <img src="{% include thumbnail-url.html image=paper.preview %}" alt="{{ project.figure | escape }}" loading="lazy">
        <span>View workflow ↗</span>
      </a>
      <div class="software-actions">
        <details>
          <summary>Quick start</summary>
          <h3>{{ project.example }}</h3>
          <p>{{ project.requirements }}</p>
          <pre><code>{{ project.commands | escape }}</code></pre>
          {% if project.guide %}
            <a class="text-link" href="{{ project.link }}/blob/main/{{ project.guide }}">Setup guide ↗</a>
          {% endif %}
        </details>
        {% if paper %}
          <details>
            <summary>Cite {{ project.name }}</summary>
            {% for key in project.citations %}
              {% assign reference = site.data.publications | where: "key", key | first %}
              <p><a href="{{ reference.link }}">{{ reference.title | escape }} ↗</a></p>
              <pre data-citation>{{ reference.bibtex | escape }}</pre>
            {% endfor %}
          </details>
        {% endif %}
      </div>
    </article>
  {% endfor %}
</div>
