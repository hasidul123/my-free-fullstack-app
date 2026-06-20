const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: "Aapka free backend server bina kisi error ke chalu hai!" });
});

app.listen(5000, () => {
    console.log("🚀 Server chalu ho gaya hai port 5000 par!");
});