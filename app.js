const express = require("express");
const bodyParser = require("body-parser");
const PdfPrinter = require("pdfmake");
const cors = require("cors");
const path = require("path");
const { urlToBase64 } = require("./src/utils/urlToBase64");

const app = express();
app.use(bodyParser.json({ limit: "10mb" }));

const corsOptions = {
  origin: "*", // ✅ Cho phép tất cả domain
  methods: ["GET", "POST"],
  credentials: false, // credentials không hỗ trợ khi origin = "*"
};

app.use(cors(corsOptions));

// Cấu hình font
const fonts = {
  Roboto: {
    normal: path.join(__dirname, "fonts/Roboto/Roboto-Regular.ttf"),
    bold: path.join(__dirname, "fonts/Roboto/Roboto-Medium.ttf"),
    italics: path.join(__dirname, "fonts/Roboto/Roboto-Italic.ttf"),
    bolditalics: path.join(__dirname, "fonts/Roboto/Roboto-MediumItalic.ttf"),
  },
};

const printer = new PdfPrinter(fonts);

app.post("/generate-pdf", async (req, res) => {
  try {
    console.log("📄 Generating PDF Start");
    const { data } = req.body;
    if (!data || !Array.isArray(data)) {
      return res.status(400).json({ error: "Invalid data" });
    }

    const friends = data.filter((p) => p.friendship_status === "friends");
    const notFriends = data.filter((p) => p.friendship_status !== "friends");

    const content = [];

    // --- Nhóm bạn bè đã kết bạn ---
    if (friends.length > 0) {
      content.push({
        text: "Danh sách bạn bè đã kết bạn",
        bold: true,
        fontSize: 20,
        margin: [0, 0, 0, 5],
      });

      for (const p of friends) {
        const imgData = await urlToBase64(p.profile_picture_url);
        const fullName = [p?.first_name, p?.last_name]
          .filter(Boolean)
          .join(" ");
        const userName = "@" + p?.username;

        content.push({
          columns: [
            { image: imgData, width: 50, height: 50, margin: [0, 0, 10, 0] },
            {
              stack: [
                { text: fullName, fontSize: 16, bold: true },
                { text: userName, fontSize: 14, color: "gray" },
              ],
              alignment: "left",
              margin: [0, 2, 0, 0],
            },
          ],
          columnGap: 3,
          margin: [0, 5, 0, 5],
        });
      }
    }

    // --- Nhóm chưa kết bạn ---
    if (notFriends.length > 0) {
      content.push({
        text: "Danh sách chưa kết bạn",
        bold: true,
        fontSize: 20,
        margin: [0, 0, 0, 5],
        pageBreak: "before",
      });

      for (const p of notFriends) {
        const imgData = await urlToBase64(p.profile_picture_url);
        const fullName = [p?.first_name, p?.last_name]
          .filter(Boolean)
          .join(" ");
        const userName = "@" + p?.username;

        content.push({
          columns: [
            { image: imgData, width: 50, height: 50, margin: [0, 0, 10, 0] },
            {
              stack: [
                { text: fullName, fontSize: 16, bold: true },
                { text: userName, fontSize: 14, color: "gray" },
              ],
              alignment: "left",
              margin: [0, 2, 0, 0],
            },
          ],
          columnGap: 3,
          margin: [0, 5, 0, 5],
        });
      }
    }

    const docDefinition = {
      pageSize: "A4",
      pageMargins: [40, 40, 40, 40],
      content,
      defaultStyle: { font: "Roboto" },
    };

    const pdfDoc = printer.createPdfKitDocument(docDefinition);
    const chunks = [];

    pdfDoc.on("data", (chunk) => chunks.push(chunk));
    pdfDoc.on("end", () => {
      const result = Buffer.concat(chunks);
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader(
        "Content-Disposition",
        "attachment; filename=danh_sach.pdf"
      );
      res.send(result);
    });

    pdfDoc.end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "PDF generation failed" });
  }
});

// Khởi động server
const PORT = process.env.PORT || 5007;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server Generate PDF Celeb đang chạy tại http://0.0.0.0:${PORT}`);
});
