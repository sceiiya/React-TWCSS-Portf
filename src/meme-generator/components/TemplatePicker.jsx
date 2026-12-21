/* eslint-disable react/prop-types */
const TemplatePicker = ({
  templates,
  selectedUrl,
  query,
  onQueryChange,
  onSelect,
  loading,
}) => {
  const filtered = templates.filter((template) =>
    template.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <section className="meme-panel">
      <div className="meme-panel-heading">
        <h2>Templates</h2>
        <p>{loading ? 'Loading templates…' : `${filtered.length} available`}</p>
      </div>

      <label className="meme-field">
        <span>Search templates</span>
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Drake, Distracted Boyfriend…"
        />
      </label>

      {loading ? (
        <div className="meme-template-loading" role="status">
          <span className="meme-spinner" aria-hidden="true" />
          Fetching Imgflip templates
        </div>
      ) : filtered.length === 0 ? (
        <p className="meme-empty">No templates match that search.</p>
      ) : (
        <div className="meme-template-grid">
          {filtered.map((template) => {
            const selected = template.url === selectedUrl;
            return (
              <button
                key={template.id}
                type="button"
                className={`meme-template-card ${selected ? 'is-selected' : ''}`}
                onClick={() => onSelect(template)}
                aria-pressed={selected}
              >
                <img src={template.url} alt="" loading="lazy" />
                <span>{template.name}</span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default TemplatePicker;
