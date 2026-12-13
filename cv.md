---
title: CV
description: "Academic experience and education of Shixian Liu. Download the full curriculum vitae as a PDF."
permalink: /cv/
hide_title: true
extra_css:
  - /assets/css/components/listing.css
  - /assets/css/components/cv.css
---
{% assign cv = site.data.cv %}
<header class="listing-hero cv-header">
  <div>
    <h1>Curriculum vitae</h1>
    <p class="listing-hero-summary">{{ site.data.about.hero.name }}</p>
  </div>
  <a class="download-link" href="{{ cv.pdf | relative_url }}" download>{% include link-icon.html name='download' %} Download CV (PDF)</a>
</header>
{% assign sections = "experience,education" | split: "," %}
{% for section in sections %}
  <section class="cv-section" aria-labelledby="cv-{{ section }}">
    <h2 id="cv-{{ section }}">{{ section | capitalize }}</h2>
    <dl class="cv-records">
      {% for record in cv[section] %}
        <div>
          <dt>{{ record.time }}</dt>
          <dd><strong>{{ record.title }}</strong>{{ record.institution }}</dd>
        </div>
      {% endfor %}
    </dl>
  </section>
{% endfor %}
