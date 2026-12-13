---
title: News
description: "Research highlights, awards, seminars and invited talks by Shixian Liu."
permalink: /news/
hide_title: true
figures: true
extra_css:
  - /assets/css/components/listing.css
  - /assets/css/components/news.css
---
{% assign sorted_news = site.data.news | sort: "date" | reverse %}

<section class="listing-hero news-hero" aria-labelledby="news-heading">
  <div>
    <h1 id="news-heading">News</h1>
    <p class="listing-hero-summary">Research highlights, awards, seminars and invited talks.</p>
  </div>
</section>

{% assign news_years = sorted_news | group_by_exp: "item", "item.date | date: '%Y'" %}
{% for group in news_years %}
<section class="news-year" aria-labelledby="news-{{ group.name }}">
  <h2 id="news-{{ group.name }}">{{ group.name }}</h2>
  <ol class="news-timeline">
  {% for item in group.items %}
    {% assign news_text = item.text | default: item.title %}
    {% assign research_highlight = false %}
    {% if item.highlight_key %}
      {% assign research_highlight = site.data.research_highlights | where: "publication_key", item.highlight_key | first %}
    {% endif %}
    {% assign news_link_label = item.link_label | default: "View detail" %}
    <li class="news-timeline-item{% if research_highlight %} is-highlight{% endif %}">
      <time class="news-timeline-date" datetime="{{ item.date }}">{{ item.date | date: "%b %-d" }}</time>
      <article class="news-card">
        {% if item.type %}
          <header class="news-card-header">
            <span class="news-type{% if research_highlight %} news-type-highlight{% endif %}">{{ item.type }}</span>
          </header>
        {% endif %}
        <p class="news-card-title">{{ news_text }}</p>
        {% if research_highlight %}
          <a class="news-card-link text-link" href="{{ research_highlight.url }}" target="_blank" rel="noopener noreferrer">{{ news_link_label }}</a>
        {% elsif item.detail %}
          <a class="news-card-link text-link" href="{{ item.detail | relative_url }}"{% if item.detail contains "/assets/pdf/news/" %} data-figure="{{ news_text | escape }}"{% endif %} target="_blank" rel="noopener noreferrer">{{ news_link_label }}</a>
        {% elsif item.link %}
          {% if item.link contains '://' %}
            <a class="news-card-link text-link" href="{{ item.link }}" target="_blank" rel="noopener noreferrer">{{ news_link_label }}</a>
          {% else %}
            <a class="news-card-link text-link" href="{{ item.link | relative_url }}" target="_blank" rel="noopener noreferrer">{{ news_link_label }}</a>
          {% endif %}
        {% endif %}
      </article>
    </li>
  {% endfor %}
  </ol>
</section>
{% endfor %}
