const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();

app.use(cors());
app.use(express.json());


const EMAIL = "tupham170206@gmail.com";
const PASS = "bifp xesv mklg vtio"; // sẽ lấy ở bước dưới

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL,
    pass: PASS
  }
});

app.post("/order", async (req, res) => {
  const o = req.body;

  const text = `
ĐƠN HÀNG MỚI
Tên: ${o.name}
SĐT: ${o.phone}
Địa chỉ: ${o.address}
Dịch vụ: ${o.service}
`;

  await transporter.sendMail({
    from: EMAIL,
    to: EMAIL,
    subject: "Có đơn hàng mới",
    text: text
  });

  res.json({ ok: true });
});

app.listen(3000, () => console.log("Server chạy"));