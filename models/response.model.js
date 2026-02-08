import fs from "fs";

const FILE = "data/responses.csv";

function readCSV() {
  const rows = fs.readFileSync(FILE,"utf-8").trim().split("\n");
  const header = rows.shift().split(",");
  return rows.map(r=>{
    const obj = {};
    r.split(",").forEach((v,i)=> obj[header[i]] = v);
    return obj;
  });
}

export default {
  getByComplaint(id) {
    return readCSV().filter(r => r.complaint_id === id);
  },
  add(id, message) {
    const date = new Date().toISOString().split("T")[0];
    fs.appendFileSync(FILE, `\n${id},${date},${message}`);
  }
};
