import React from 'react';
import { Settings, Sliders, Grid } from 'lucide-react';

const Controls = ({ settings, onSettingsChange }) => {
    const handleChange = (key, value) => {
        onSettingsChange({ ...settings, [key]: value });
    };

    return (
        <div className="card controls-panel">
            <div className="controls-header">
                <Settings size={20} />
                <h2>Configuration</h2>
            </div>

            <div className="control-group">
                <label className="control-label">Pooling Type</label>
                <div className="switch-group">
                    <div
                        className={`switch-option ${settings.type === 'max' ? 'active' : ''}`}
                        onClick={() => handleChange('type', 'max')}
                    >
                        Max Pooling
                    </div>
                    <div
                        className={`switch-option ${settings.type === 'avg' ? 'active' : ''}`}
                        onClick={() => handleChange('type', 'avg')}
                    >
                        Average Pooling
                    </div>
                </div>
                <p className="control-description">
                    {settings.type === 'max'
                        ? "Selects the maximum value in the kernel window. Preserves sharp features."
                        : "Calculates the average value in the kernel window. Smooths the image."}
                </p>
            </div>

            <div className="control-group">
                <div className="control-label">
                    <span className="label-with-icon"><Grid size={14} /> Kernel Size</span>
                    <span className="value-display">{settings.kernel}x{settings.kernel}</span>
                </div>
                <input
                    type="range"
                    min="2"
                    max="20"
                    value={settings.kernel}
                    onChange={(e) => handleChange('kernel', parseInt(e.target.value))}
                    className="input-range"
                />
                <div className="range-labels">
                    <span>2px</span>
                    <span>20px</span>
                </div>
            </div>

            <div className="control-group">
                <div className="control-label">
                    <span className="label-with-icon"><Sliders size={14} /> Stride</span>
                    <span className="value-display">{settings.stride}</span>
                </div>
                <input
                    type="range"
                    min="1"
                    max="20"
                    value={settings.stride}
                    onChange={(e) => handleChange('stride', parseInt(e.target.value))}
                    className="input-range"
                />
                <div className="range-labels">
                    <span>1px</span>
                    <span>20px</span>
                </div>
            </div>

            <div className="formula-box">
                <p><strong>Output Size Formula:</strong></p>
                <p className="formula-text">
                    Floor((Input - Kernel) / Stride) + 1
                </p>
            </div>
        </div>
    );
};

export default Controls;
