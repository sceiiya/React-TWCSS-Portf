/* eslint-disable react/prop-types */
import { useRef } from 'react';

const Inputs = ({
  topText,
  bottomText,
  extraText,
  fontSize,
  fillColor,
  outlineColor,
  outlineWidth,
  uppercase,
  templatesReady,
  exporting,
  onTextChange,
  onStyleChange,
  onNewMemeImage,
  onUpload,
  onClearText,
  onDownload,
  onCopy,
  onShare,
}) => {
  const fileInputRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) onUpload(file);
    event.target.value = '';
  };

  return (
    <section className="meme-panel">
      <div className="meme-panel-heading">
        <h2>Edit meme</h2>
        <p>Text updates instantly on the preview.</p>
      </div>

      <div className="meme-text-grid">
        <label className="meme-field">
          <span>Top text</span>
          <input
            type="text"
            placeholder="Top Text"
            name="topText"
            maxLength="80"
            value={topText}
            onChange={onTextChange}
          />
        </label>
        <label className="meme-field">
          <span>Bottom text</span>
          <input
            type="text"
            placeholder="Bottom Text"
            name="bottomText"
            maxLength="80"
            value={bottomText}
            onChange={onTextChange}
          />
        </label>
        <label className="meme-field meme-field-full">
          <span>Custom / middle text</span>
          <input
            type="text"
            placeholder="Optional middle caption"
            name="extraText"
            maxLength="80"
            value={extraText}
            onChange={onTextChange}
          />
        </label>
      </div>

      <div className="meme-style-grid">
        <label className="meme-field">
          <span>Font size ({fontSize})</span>
          <input
            type="range"
            min="24"
            max="84"
            name="fontSize"
            value={fontSize}
            onChange={onStyleChange}
          />
        </label>
        <label className="meme-field">
          <span>Outline ({outlineWidth})</span>
          <input
            type="range"
            min="0"
            max="16"
            name="outlineWidth"
            value={outlineWidth}
            onChange={onStyleChange}
          />
        </label>
        <label className="meme-field meme-color-field">
          <span>Text color</span>
          <input
            type="color"
            name="fillColor"
            value={fillColor}
            onChange={onStyleChange}
          />
        </label>
        <label className="meme-field meme-color-field">
          <span>Outline color</span>
          <input
            type="color"
            name="outlineColor"
            value={outlineColor}
            onChange={onStyleChange}
          />
        </label>
      </div>

      <label className="meme-toggle">
        <input
          type="checkbox"
          name="uppercase"
          checked={uppercase}
          onChange={onStyleChange}
        />
        Uppercase meme text
      </label>

      <div className="meme-actions">
        <button
          type="button"
          className="meme-btn meme-btn-primary"
          onClick={onNewMemeImage}
          disabled={!templatesReady}
        >
          Generate Random Meme Image
        </button>
        <button
          type="button"
          className="meme-btn meme-btn-secondary"
          onClick={() => fileInputRef.current?.click()}
        >
          Upload custom image
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="sr-only"
          onChange={handleFileChange}
        />
        <button type="button" className="meme-btn meme-btn-ghost" onClick={onClearText}>
          Clear text
        </button>
      </div>

      <div className="meme-actions meme-export-actions">
        <button
          type="button"
          className="meme-btn meme-btn-download"
          onClick={onDownload}
          disabled={exporting}
        >
          {exporting ? 'Preparing PNG…' : 'Download Meme'}
        </button>
        <button
          type="button"
          className="meme-btn meme-btn-secondary"
          onClick={onCopy}
          disabled={exporting}
        >
          Copy image
        </button>
        <button
          type="button"
          className="meme-btn meme-btn-secondary"
          onClick={onShare}
          disabled={exporting}
        >
          Share
        </button>
      </div>
    </section>
  );
};

export default Inputs;
