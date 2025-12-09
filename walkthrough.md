# Max & Average Pooling Visualizer - User Guide

## Overview
This application allows you to interactively explore the concepts of Max Pooling and Average Pooling, which are fundamental operations in Convolutional Neural Networks (CNNs).

## Features
- **Interactive Visualization**: Upload any image and immediately see the pooled output.
- **Real-time Configuration**: Adjust Kernel Size and Stride to see how they affect the output dimensions and image quality.
- **Dual Modes**: Switch between **Max Pooling** (feature preservation) and **Average Pooling** (smoothing).
- **Responsive Design**: Works on desktop and mobile devices.

## How to Use
1. **Upload an Image**: Click the upload area or drag and drop an image file (PNG, JPG, WEBP).
2. **Observe the Result**: The application processes the image and displays the result side-by-side.
3. **Adjust Parameters**:
   - **Pooling Type**: Toggle between 'Max' and 'Average'.
     - *Max Pooling*: Picks the brightest pixel in the window. Good for edge usage.
     - *Average Pooling*: Averages pixels. Good for noise reduction/smoothing.
   - **Kernel Size**: Size of the sliding window (e.g., 2x2, 3x3). Larger kernels reduce size more aggressively.
   - **Stride**: How many pixels the window moves each step. Larger stride reduces dimensions significantly.
4. **View Dimensions**: Check the "Input Image" and "Output Image" labels to see the exact pixel dimensions change.

## Technical Details
- Built with **React** and **Vite**.
- Uses **Canvas API** for client-side image processing (no server uploads needed).
- Custom **vanilla CSS** for a premium, dark-mode aesthetic.
