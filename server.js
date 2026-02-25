const express = require("express");
const app = express();
app.use(express.json());

app.post("/webhook", (req, res) => {
    const event = req.headers['x-salla-event']; // ترويسة الحدث من سلة
    console.log("Received event:", event);
    console.log("Payload:", req.body);

    if(event === "app.store.authorize") {
        const accessToken = req.body.access_token;
        console.log("Access Token:", accessToken);
        // هنا يمكنك حفظ Access Token في قاعدة بيانات أو متغير بيئة
    }

    res.status(200).send("Webhook received");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
