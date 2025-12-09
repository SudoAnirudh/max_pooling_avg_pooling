import React, { useRef } from 'react';
import { Upload } from 'lucide-react';

const ImageUploader = ({ onImageUpload }) => {
    const fileInputRef = useRef(null);

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (event) => onImageUpload(event.target.result);
            reader.readAsDataURL(file);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (event) => onImageUpload(event.target.result);
            reader.readAsDataURL(file);
        }
    };

    return (
        <div
            className="card uploader-container"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current.click()}
        >
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                style={{ display: 'none' }}
            />
            <div className="uploader-icon-wrapper">
                <Upload size={32} />
            </div>
            <h3 className="uploader-title">Upload an Image</h3>
            <p className="uploader-subtitle">Drag and drop or click to browse</p>
            <div className="uploader-tags">
                <span className="tag">PNG</span>
                <span className="tag">JPG</span>
                <span className="tag">WEBP</span>
            </div>
        </div>
    );
};

export default ImageUploader;
