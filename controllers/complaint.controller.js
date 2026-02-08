import complaintModel from "../models/complaint.model.js";
import responseModel from "../models/response.model.js";

export default {
  list(req,res) {
    const complaints = complaintModel.getAll();
    let html = "<h2>รายการร้องเรียน</h2><ul>";
    complaints.forEach(c=>{
      html += `<li>
        <a href="/complaints/${c.complaint_id}">
          ${c.complaint_id} - ${c.type}
        </a>
      </li>`;
    });
    html += "</ul>";
    res.send(html);
  },

  detail(req,res) {
    const id = req.params.id;
    const c = complaintModel.getById(id);
    const responses = responseModel.getByComplaint(id);

    let html = `
      <h2>${c.detail}</h2>
      <p>สถานะ: ${c.status}</p>
      <ul>
        ${responses.map(r=>`<li>${r.date}: ${r.message}</li>`).join("")}
      </ul>
      <a href="/complaints/${id}/reply">ตอบกลับ</a>
    `;
    res.send(html);
  },

  replyForm(req,res) {
    res.send(`
      <h2>ตอบกลับ</h2>
      <form method="POST">
        <textarea name="message" required></textarea><br>
        <button type="submit">บันทึก</button>
      </form>
    `);
  },

  submitReply(req,res) {
    const id = req.params.id;
    const { message } = req.body;

    responseModel.add(id, message);
    complaintModel.updateStatus(id);

    res.redirect(`/complaints/${id}`);
  }
};
