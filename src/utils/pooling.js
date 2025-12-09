export const applyPooling = (imageData, type, kernelSize, stride) => {
  const { width, height, data } = imageData;
  
  // Calculate output dimensions (valid padding)
  const outputWidth = Math.floor((width - kernelSize) / stride) + 1;
  const outputHeight = Math.floor((height - kernelSize) / stride) + 1;
  const outputData = new Uint8ClampedArray(outputWidth * outputHeight * 4);

  for (let y = 0; y < outputHeight; y++) {
    for (let x = 0; x < outputWidth; x++) {
      // Calculate the window in the original image
      const startX = x * stride;
      const startY = y * stride;

      // Initialize channel values
      let rVal, gVal, bVal, aVal;

      if (type === 'max') {
        rVal = -1; gVal = -1; bVal = -1; aVal = -1;
      } else {
        rVal = 0; gVal = 0; bVal = 0; aVal = 0;
      }

      let count = 0;

      for (let ky = 0; ky < kernelSize; ky++) {
        for (let kx = 0; kx < kernelSize; kx++) {
          const px = startX + kx;
          const py = startY + ky;

          // Boundary check (though logic above should ensure we are within bounds for valid padding)
          if (px < width && py < height) {
            const index = (py * width + px) * 4;
            const r = data[index];
            const g = data[index + 1];
            const b = data[index + 2];
            const a = data[index + 3];

            if (type === 'max') {
              if (r > rVal) rVal = r;
              if (g > gVal) gVal = g;
              if (b > bVal) bVal = b;
              if (a > aVal) aVal = a;
            } else { // average
              rVal += r;
              gVal += g;
              bVal += b;
              aVal += a;
              count++;
            }
          }
        }
      }

      if (type === 'avg' && count > 0) {
        rVal = Math.floor(rVal / count);
        gVal = Math.floor(gVal / count);
        bVal = Math.floor(bVal / count);
        aVal = Math.floor(aVal / count);
      }

      // Set output pixel
      const outIndex = (y * outputWidth + x) * 4;
      outputData[outIndex] = rVal;
      outputData[outIndex + 1] = gVal;
      outputData[outIndex + 2] = bVal;
      outputData[outIndex + 3] = aVal; // Alpha
    }
  }

  return new ImageData(outputData, outputWidth, outputHeight);
};
