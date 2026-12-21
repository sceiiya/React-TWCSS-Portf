/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react';
import { renderMemeToCanvas } from '../utils/canvasExport';
import { loadDrawableImage } from '../utils/loadImage';

const Image = ({
  imageSrc,
  imageName,
  topText,
  bottomText,
  extraText,
  fontSize,
  fillColor,
  outlineColor,
  outlineWidth,
  uppercase,
  onCanvasReady,
  onImageError,
}) => {
  const canvasRef = useRef(null);
  const imageRef = useRef(null);
  const [status, setStatus] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!imageSrc) return;

      setStatus('loading');
      setErrorMessage('');
      imageRef.current = null;
      onCanvasReady?.(null);

      try {
        const { image } = await loadDrawableImage(imageSrc);
        if (cancelled) return;
        imageRef.current = image;
        setStatus('ready');
      } catch (error) {
        if (cancelled) return;
        const message = error?.message || 'The meme image failed to load.';
        setStatus('error');
        setErrorMessage(message);
        onCanvasReady?.(null);
        onImageError?.(message);
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [imageSrc, onCanvasReady, onImageError]);

  useEffect(() => {
    if (status !== 'ready' || !canvasRef.current || !imageRef.current) return;

    renderMemeToCanvas(canvasRef.current, imageRef.current, {
      topText,
      bottomText,
      extraText,
      fontSize,
      fillColor,
      outlineColor,
      outlineWidth,
      uppercase,
    });
    onCanvasReady?.(canvasRef.current);
  }, [
    status,
    topText,
    bottomText,
    extraText,
    fontSize,
    fillColor,
    outlineColor,
    outlineWidth,
    uppercase,
    onCanvasReady,
  ]);

  return (
    <section className="meme-preview-card" aria-live="polite">
      <div className="meme-preview-heading">
        <h2>Live preview</h2>
        <p>{imageName || 'Choose a template or upload an image'}</p>
      </div>

      <div className={`meme-canvas-frame ${status}`}>
        {status === 'loading' && (
          <div className="meme-status-overlay" role="status">
            <span className="meme-spinner" aria-hidden="true" />
            Loading image…
          </div>
        )}
        {status === 'error' && (
          <div className="meme-status-overlay is-error" role="alert">
            {errorMessage}
          </div>
        )}
        <canvas
          ref={canvasRef}
          className="meme-canvas"
          aria-label="Meme preview"
        />
      </div>
    </section>
  );
};

export default Image;
