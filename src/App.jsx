import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import ImageUploader from './components/ImageUploader';
import Controls from './components/Controls';
import { applyPooling } from './utils/pooling';
import { Layers, ArrowRight, RefreshCw } from 'lucide-react';

function App() {
  const [imageSrc, setImageSrc] = useState(null);
  const [settings, setSettings] = useState({
    type: 'max',
    kernel: 2,
    stride: 2
  });
  const [processing, setProcessing] = useState(false);
  const [originalDimensions, setOriginalDimensions] = useState({ width: 0, height: 0 });
  const [outputDimensions, setOutputDimensions] = useState({ width: 0, height: 0 });

  const originalCanvasRef = useRef(null);
  const outputCanvasRef = useRef(null);

  // Load image when uploaded
  useEffect(() => {
    if (imageSrc && originalCanvasRef.current) {
      const img = new Image();
      img.onload = () => {
        // Limit max size for performance
        const maxWidth = 600;
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          const ratio = maxWidth / width;
          width = maxWidth;
          height = height * ratio;
        }

        setOriginalDimensions({ width: Math.floor(width), height: Math.floor(height) });

        const canvas = originalCanvasRef.current;
        canvas.width = Math.floor(width);
        canvas.height = Math.floor(height);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Trigger processing
        processImage();
      };
      img.src = imageSrc;
    }
  }, [imageSrc]);

  // Re-run processing when settings change
  useEffect(() => {
    if (imageSrc) {
      processImage();
    }
  }, [settings]);

  const processImage = () => {
    if (!originalCanvasRef.current || !outputCanvasRef.current) return;

    setProcessing(true);

    // customizable delay to better visualize the "processing" state
    setTimeout(() => {
      try {
        const originalCtx = originalCanvasRef.current.getContext('2d', { willReadFrequently: true });
        const { width, height } = originalCanvasRef.current;
        const imageData = originalCtx.getImageData(0, 0, width, height);

        const pooledImageData = applyPooling(imageData, settings.type, settings.kernel, settings.stride);

        const outputCanvas = outputCanvasRef.current;
        outputCanvas.width = pooledImageData.width;
        outputCanvas.height = pooledImageData.height;
        setOutputDimensions({ width: pooledImageData.width, height: pooledImageData.height });

        const outputCtx = outputCanvas.getContext('2d');
        outputCtx.putImageData(pooledImageData, 0, 0);
      } catch (error) {
        console.error("Pooling failed:", error);
      } finally {
        setProcessing(false);
      }
    }, 10);
  };

  const handleReset = () => {
    setImageSrc(null);
    setSettings({ type: 'max', kernel: 2, stride: 2 });
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="container header-content">
          <div className="logo-wrapper">
            <div className="logo-icon">
              <Layers size={24} />
            </div>
            <h1 className="header-title">
              Pooling <span className="title-gradient">Explorer</span>
            </h1>
          </div>
          {imageSrc && (
            <button onClick={handleReset} className="btn btn-secondary">
              <RefreshCw size={14} /> New Image
            </button>
          )}
        </div>
      </header>

      <main className="container main-content">
        {!imageSrc ? (
          <div className="hero-section">
            <h2 className="hero-title">Visualize Pooling Layers</h2>
            <p className="hero-subtitle">
              Understand how Max Pooling and Average Pooling affect feature maps and image resolution in Convolutional Neural Networks.
            </p>
            <ImageUploader onImageUpload={setImageSrc} />
          </div>
        ) : (
          <div className="visualizer-container">
            {/* Controls Sidebar */}
            <Controls settings={settings} onSettingsChange={setSettings} />

            {/* Visualization Area */}
            <div className="images-display">
              {/* Input */}
              <div className="card image-card">
                <div className="image-header">
                  <div className="image-title">Input Image</div>
                  <div className="image-meta">{originalDimensions.width} × {originalDimensions.height} px</div>
                </div>
                <div className="canvas-wrapper">
                  <canvas ref={originalCanvasRef} className="canvas-element" />
                </div>
              </div>

              {/* Arrow */}
              <div className="arrow-container">
                <ArrowRight size={32} />
              </div>

              {/* Output */}
              <div className="card image-card output-card">
                <div className="image-header">
                  <div className="image-title output-title">
                    {settings.type === 'max' ? 'Max' : 'Average'} Pooled Output
                  </div>
                  <div className="output-meta-group">
                    {processing && <span className="processing-badge">Processing...</span>}
                    <div className="image-meta output-meta">
                      {outputDimensions.width} × {outputDimensions.height} px
                    </div>
                  </div>
                </div>
                <div className="canvas-wrapper relative">
                  <canvas
                    ref={outputCanvasRef}
                    className={`canvas-element ${processing ? 'processing' : ''}`}
                  />
                  {processing && (
                    <div className="loading-overlay">
                      <RefreshCw size={32} className="loading-spinner" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Interactive Pooling Logic Demonstration</p>
      </footer>
    </div>
  );
}

export default App;
