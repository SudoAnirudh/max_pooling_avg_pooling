# Pooling Explorer

A modern, interactive React application designed to help users visualize and understand **Max Pooling** and **Average Pooling** operations—fundamental concepts in Convolutional Neural Networks (CNNs).

## 🚀 Overview

This tool allows you to upload any image and apply pooling operations in real-time. By adjusting parameters like **Kernel Size** and **Stride**, you can instantly see how these operations affect the feature map dimensions and visual appearance of the image.

## ✨ Features

-   **Interactive Visualization**: Upload your own images and see immediate results.
-   **Dual Pooling Modes**:
    -   **Max Pooling**: Preserves sharp features and edges by selecting the maximum value in the kernel window.
    -   **Average Pooling**: Smooths the image by calculating the average value in the kernel window.
-   **Dynamic Controls**:
    -   Adjust **Kernel Size** (window size).
    -   Adjust **Stride** (step size).
-   **Real-Time Feedback**: View input vs. output dimensions instantaneously.
-   **Client-Side Processing**: All image processing happens in your browser using the HTML5 Canvas API—no images are uploaded to a server.
-   **Premium UI**: Built with a sleek, dark-mode aesthetic for a focused user experience.

## 🛠️ Tech Stack

-   **Frontend**: React (v19)
-   **Build Tool**: Vite
-   **Styling**: Vanilla CSS (Modern, Responsive, Dark Mode)
-   **Icons**: Lucide React
-   **Image Processing**: HTML5 Canvas API

## 📦 Getting Started

Follow these steps to run the project locally:

1.  **Clone the repository**
    ```bash
    git clone https://github.com/SudoAnirudh/max_pooling_avg_pooling.git
    cd max_pooling_avg_pooling
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Start the Development Server**
    ```bash
    npm run dev
    ```

4.  **Open in Browser**
    Visit the URL shown in your terminal (usually `http://localhost:5173`).

## 📖 How to Use

1.  **Upload**: Click the upload box or drag & drop an image to start.
2.  **Select Type**: Choose between "Max" and "Average" pooling from the controls.
3.  **Tune Parameters**:
    -   Increase **Kernel Size** to see a stronger downsampling effect.
    -   Change **Stride** to control how the window moves across the image.
4.  **Observe**: Watch how the output image resolution changes and compare details with the original.

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request if you have suggestions for improvements.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
