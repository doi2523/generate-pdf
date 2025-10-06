const sharp = require("sharp");
const axios = require("axios");
const path = require("path");

async function urlToBase64(
  url,
  size = 80,
  borderWidth = 4,
  borderColor = "#FFD700",
  overlaySize = 24
) {
  try {
    // Lấy buffer từ URL chính
    const response = await axios.get(url, { responseType: "arraybuffer" });
    if (!response.data) throw new Error("Image not found at main URL");
    const buffer = Buffer.from(response.data, "binary");

    const newSize = size + borderWidth * 2;

const overlayPath = path.join(__dirname, "../images/badge.png");
    // Overlay từ file local
    let overlayBuffer = null;
    if (overlayPath) {
      overlayBuffer = await sharp(overlayPath)
        .resize(overlaySize, overlaySize, { fit: "cover" })
        .png()
        .toBuffer();
    }

    const pngBuffer = await sharp({
      create: {
        width: newSize,
        height: newSize,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      },
    })
      .composite([
        // Viền tròn vàng
        {
          input: Buffer.from(
            `<svg width="${newSize}" height="${newSize}">
              <circle cx="${newSize / 2}" cy="${newSize / 2}" r="${
              size / 2 + borderWidth / 2
            }" fill="none" stroke="${borderColor}" stroke-width="${borderWidth}"/>
            </svg>`
          ),
          blend: "over",
        },
        // Ảnh chính tròn
        {
          input: await sharp(buffer)
            .resize(size, size, { fit: "cover" })
            .composite([
              {
                input: Buffer.from(
                  `<svg width="${size}" height="${size}">
                    <circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" />
                  </svg>`
                ),
                blend: "dest-in",
              },
            ])
            .png()
            .toBuffer(),
          top: borderWidth,
          left: borderWidth,
        },
        // Overlay góc dưới phải
        overlayBuffer
          ? {
              input: overlayBuffer,
              top: newSize - overlaySize - 2,
              left: newSize - overlaySize - 2,
            }
          : null,
      ].filter(Boolean))
      .png()
      .toBuffer();

    return `data:image/png;base64,${pngBuffer.toString("base64")}`;
  } catch (err) {
    console.error("❌ urlToBase64 failed:", err.message);
    return `data:image/png;base64,${Buffer.from("").toString("base64")}`;
  }
}

module.exports = { urlToBase64 };
