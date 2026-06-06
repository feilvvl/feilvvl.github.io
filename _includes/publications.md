<section class="section-block" id="publications">
  <div class="section-heading">
    <h2>Publications</h2>
  </div>

  <div class="publications">
    {% for link in site.data.publications.main %}
    <article class="publication-card">
      {% if link.image %}
      <a class="publication-media" href="{{ link.page | default: link.pdf }}" target="_blank" rel="noopener" aria-label="{{ link.title | escape }}">
        <img src="{{ link.image }}" alt="" loading="lazy">
      </a>
      {% endif %}

      <div class="publication-body">
        <h3>
          <a href="{{ link.pdf }}" target="_blank" rel="noopener">{{ link.title }}</a>
        </h3>
        <p class="authors">{{ link.authors }}</p>
        <p class="venue">
          {% if link.ccf_rank %}
          <span class="publication-rank">{{ link.ccf_rank | escape }}</span>
          {% endif %}
          <span>{{ link.conference }}</span>
        </p>

        <div class="publication-links">
          {% if link.pdf %}
          <a href="{{ link.pdf }}" target="_blank" rel="noopener">PDF</a>
          {% endif %}
          {% if link.code %}
          <a href="{{ link.code }}" target="_blank" rel="noopener">Code</a>
          {% endif %}
          {% if link.page %}
          <a href="{{ link.page }}" target="_blank" rel="noopener">Page</a>
          {% endif %}
          {% if link.bibtex %}
          <a href="{{ link.bibtex }}" target="_blank" rel="noopener">BibTeX</a>
          {% endif %}
          {% if link.notes %}
          <span class="publication-note">{{ link.notes }}</span>
          {% endif %}
          {% if link.others %}
          {{ link.others }}
          {% endif %}
        </div>
      </div>
    </article>
    {% endfor %}
  </div>
</section>
