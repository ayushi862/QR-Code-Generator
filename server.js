const express = require("express");
const QRCode = require("qrcode");

const app = express();

app.use(express.static("public"));
app.use(express.json());

app.post("/generate", async (req, res) => {

    const text = req.body.text;

    if (!text) {
        return res.status(400).json({ error: "Please enter some text" });
    }

    try {

        const qr = await QRCode.toDataURL(text);

        res.json({ qr });

    } catch (err) {

        res.status(500).json({ error: "Error generating QR Code" });

    }

});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});