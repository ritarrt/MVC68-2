import fs from "fs";

const FILE = "data/complaints.csv";

function readCSV() {
  const rows = fs.readFileSync(FILE, "utf-8").trim().split("\n");
  const header = rows.shift().split(",");
  return rows.map(r => {
    const obj = {};
    r.split(",").forEach((v,i)=> obj[header[i]] = v);
    return obj;
  });
}

function writeCSV(data) {
  const header = Object.keys(data[0]).join(",");
  const rows = data.map(d => Object.values(d).join(","));
  fs.writeFileSync(FILE, [header, ...rows].join("\n"));
}

const complaintModel = {
  getAll() {
    return readCSV();
  },

  getById(id) {
    return readCSV().find(c => c.complaint_id === id);
  },

  updateStatus(id) {
    const data = readCSV();
    data.forEach(c => {
      if (c.complaint_id === id) {
        c.status = "ดำเนินการแล้ว";
      }
    });
    writeCSV(data);
  }
};

export default complaintModel;
