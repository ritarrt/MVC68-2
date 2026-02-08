import stallModel from "../models/stall.model.js";

export default {
  list(req, res) {
    const stalls = stallModel.getAllWithComplaintCount();

    let rows = "";
    stalls.forEach(s => {
      rows += `
        <tr>
          <td>${s.name}</td>
          <td>${s.complaintCount}</td>
        </tr>
      `;
    });

    res.send(`
      <!DOCTYPE html>
      <html lang="th">
      <head>
        <meta charset="UTF-8">
        <title>ร้านอาหาร</title>
      </head>
      <body>
        <h2>ร้านอาหารและจำนวนการร้องเรียน</h2>
        <table border="1" cellpadding="6">
          <tr>
            <th>ร้านอาหาร</th>
            <th>จำนวนการร้องเรียน</th>
          </tr>
          ${rows}
        </table>
        <br>
        <a href="/complaints">กลับหน้าร้องเรียน</a>
      </body>
      </html>
    `);
  }
};
