import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './App.css';
import Header from './components/Header';
import Image from './components/Image';
import Inputs from './components/Inputs';
import TemplatePicker from './components/TemplatePicker';
import {
  buildMemeFilename,
  canvasToPngBlob,
  downloadBlob,
} from './utils/canvasExport';
import { readFileAsObjectUrl, revokeObjectUrl } from './utils/loadImage';
import {
  DEFAULT_TEMPLATE,
  fetchMemeTemplates,
  getFallbackTemplates,
  pickRandomTemplate,
} from './utils/templates';

const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;

const MemeApp = () => {
  const [templates, setTemplates] = useState([]);
  const [templatesLoading, setTemplatesLoading] = useState(true);
  const [templatesError, setTemplatesError] = useState('');
  const [usingFallback, setUsingFallback] = useState(false);
  const [query, setQuery] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [exporting, setExporting] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const canvasRef = useRef(null);
  const customUrlRef = useRef('');

  const [memeData, setMemeData] = useState({
    topText: '',
    bottomText: '',
    extraText: '',
    randomImage: DEFAULT_TEMPLATE.url,
    imageName: DEFAULT_TEMPLATE.name,
    fontSize: 48,
    fillColor: '#ffffff',
    outlineColor: '#000000',
    outlineWidth: 6,
    uppercase: true,
  });

  const {
    topText,
    bottomText,
    extraText,
    randomImage,
    imageName,
    fontSize,
    fillColor,
    outlineColor,
    outlineWidth,
    uppercase,
  } = memeData;

  const showFeedback = useCallback((type, message) => {
    setFeedback({ type, message });
  }, []);

  useEffect(() => {
    if (!feedback) return undefined;
    const timer = window.setTimeout(() => setFeedback(null), 3200);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadTemplates() {
      setTemplatesLoading(true);
      setTemplatesError('');
      try {
        const memes = await fetchMemeTemplates(controller.signal);
        setTemplates(memes);
        setUsingFallback(false);
      } catch (error) {
        if (error.name === 'AbortError') return;
        const fallback = getFallbackTemplates();
        setTemplates(fallback);
        setUsingFallback(true);
        setTemplatesError(
          'Live templates could not be loaded. Showing the built-in fallback set.',
        );
      } finally {
        if (!controller.signal.aborted) {
          setTemplatesLoading(false);
        }
      }
    }

    loadTemplates();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    return () => {
      revokeObjectUrl(customUrlRef.current);
    };
  }, []);

  const templatesReady = templates.length > 0;

  const handleCanvasReady = useCallback((canvas) => {
    canvasRef.current = canvas;
  }, []);

  const handleImageError = useCallback(
    (message) => {
      showFeedback('error', message);
    },
    [showFeedback],
  );

  const applyTemplate = useCallback((template) => {
    if (!template) return;
    revokeObjectUrl(customUrlRef.current);
    customUrlRef.current = '';
    setMemeData((prev) => ({
      ...prev,
      randomImage: template.url,
      imageName: template.name,
    }));
  }, []);

  const handleNewMemeImage = () => {
    const next = pickRandomTemplate(templates, randomImage);
    if (!next) {
      showFeedback('error', 'Templates are still loading. Try again in a moment.');
      return;
    }
    applyTemplate(next);
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    const nextValue =
      type === 'checkbox'
        ? checked
        : type === 'range'
          ? Number(value)
          : value;

    setMemeData((prev) => ({
      ...prev,
      [name]: nextValue,
    }));
  };

  const handleClearText = () => {
    setMemeData((prev) => ({
      ...prev,
      topText: '',
      bottomText: '',
      extraText: '',
    }));
  };

  const handleUpload = (file) => {
    if (!file.type.startsWith('image/')) {
      showFeedback('error', 'Please choose a PNG, JPG, WEBP, or GIF image.');
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      showFeedback('error', 'That image is larger than 8 MB. Try a smaller file.');
      return;
    }

    revokeObjectUrl(customUrlRef.current);
    const objectUrl = readFileAsObjectUrl(file);
    customUrlRef.current = objectUrl;
    setMemeData((prev) => ({
      ...prev,
      randomImage: objectUrl,
      imageName: file.name,
    }));
    showFeedback('success', 'Custom image loaded.');
  };

  const exportPng = async () => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.width) {
      throw new Error('The preview is not ready yet.');
    }
    return canvasToPngBlob(canvas);
  };

  const handleDownload = async () => {
    setExporting(true);
    try {
      const blob = await exportPng();
      downloadBlob(blob, buildMemeFilename(imageName));
      showFeedback('success', 'Meme downloaded as PNG.');
    } catch (error) {
      showFeedback('error', error.message || 'Download failed.');
    } finally {
      setExporting(false);
    }
  };

  const handleCopy = async () => {
    setExporting(true);
    try {
      const blob = await exportPng();
      if (!navigator.clipboard || !window.ClipboardItem) {
        throw new Error('Copying images is not supported in this browser.');
      }
      await navigator.clipboard.write([
        new window.ClipboardItem({ 'image/png': blob }),
      ]);
      showFeedback('success', 'Meme copied to the clipboard.');
    } catch (error) {
      showFeedback('error', error.message || 'Copy failed.');
    } finally {
      setExporting(false);
    }
  };

  const handleShare = async () => {
    setExporting(true);
    try {
      const blob = await exportPng();
      const file = new File([blob], buildMemeFilename(imageName), {
        type: 'image/png',
      });

      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: imageName || 'Meme',
          text: [topText, extraText, bottomText].filter(Boolean).join(' / '),
        });
        showFeedback('success', 'Share sheet opened.');
        return;
      }

      if (navigator.share) {
        await navigator.share({
          title: imageName || 'Meme',
          text: 'I made a meme.',
        });
        showFeedback('success', 'Share sheet opened.');
        return;
      }

      downloadBlob(blob, buildMemeFilename(imageName));
      showFeedback('success', 'Sharing is unavailable here, so the PNG was downloaded.');
    } catch (error) {
      if (error?.name === 'AbortError') {
        showFeedback('info', 'Share cancelled.');
      } else {
        showFeedback('error', error.message || 'Share failed.');
      }
    } finally {
      setExporting(false);
    }
  };

  const retryTemplates = async () => {
    setTemplatesLoading(true);
    setTemplatesError('');
    try {
      const memes = await fetchMemeTemplates();
      setTemplates(memes);
      setUsingFallback(false);
    } catch {
      setTemplates(getFallbackTemplates());
      setUsingFallback(true);
      setTemplatesError(
        'Live templates could not be loaded. Showing the built-in fallback set.',
      );
    } finally {
      setTemplatesLoading(false);
    }
  };

  const handleUploadRef = useRef(handleUpload);
  handleUploadRef.current = handleUpload;

  const dropHandlers = useMemo(
    () => ({
      onDragEnter: (event) => {
        event.preventDefault();
        setDragActive(true);
      },
      onDragOver: (event) => {
        event.preventDefault();
        setDragActive(true);
      },
      onDragLeave: (event) => {
        event.preventDefault();
        if (event.currentTarget.contains(event.relatedTarget)) return;
        setDragActive(false);
      },
      onDrop: (event) => {
        event.preventDefault();
        setDragActive(false);
        const file = event.dataTransfer.files?.[0];
        if (file) handleUploadRef.current(file);
      },
    }),
    [],
  );

  return (
    <div
      className={`meme-app ${dragActive ? 'is-dragging' : ''}`}
      {...dropHandlers}
    >
      <Header />

      <main className="meme-main">
        <h1 className="sr-only">Meme Generator</h1>
        {(templatesError || usingFallback) && (
          <div className="meme-banner" role="status">
            <p>{templatesError}</p>
            <button type="button" onClick={retryTemplates}>
              Retry
            </button>
          </div>
        )}

        <div className="meme-layout">
          <div className="meme-preview-column">
            <Image
              imageSrc={randomImage}
              imageName={imageName}
              topText={topText}
              bottomText={bottomText}
              extraText={extraText}
              fontSize={fontSize}
              fillColor={fillColor}
              outlineColor={outlineColor}
              outlineWidth={outlineWidth}
              uppercase={uppercase}
              onCanvasReady={handleCanvasReady}
              onImageError={handleImageError}
            />
            <p className="meme-drop-hint">
              Tip: drop an image anywhere on this page to use it as a custom template.
            </p>
          </div>

          <div className="meme-controls-column">
            <Inputs
              topText={topText}
              bottomText={bottomText}
              extraText={extraText}
              fontSize={fontSize}
              fillColor={fillColor}
              outlineColor={outlineColor}
              outlineWidth={outlineWidth}
              uppercase={uppercase}
              templatesReady={templatesReady}
              exporting={exporting}
              onTextChange={handleChange}
              onStyleChange={handleChange}
              onNewMemeImage={handleNewMemeImage}
              onUpload={handleUpload}
              onClearText={handleClearText}
              onDownload={handleDownload}
              onCopy={handleCopy}
              onShare={handleShare}
            />
            <TemplatePicker
              templates={templates}
              selectedUrl={randomImage}
              query={query}
              onQueryChange={setQuery}
              onSelect={applyTemplate}
              loading={templatesLoading}
            />
          </div>
        </div>
      </main>

      {feedback && (
        <div className={`meme-toast is-${feedback.type}`} role="status">
          {feedback.message}
        </div>
      )}
    </div>
  );
};

export default MemeApp;
