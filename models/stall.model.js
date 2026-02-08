import fs from "fs";

function readCSV(path) {
  const rows = fs.readFileSync(path, "utf-8").trim().split("\n");
  const header = rows.shift().split(",");
  return rows.map(r => {
    const obj = {};
    r.split(",").forEach((v,i)=> obj[header[i]] = v);
    return obj;
  });
}

const stallModel = {
  getAllWithComplaintCount() {
    const stalls = readCSV("data/stalls.csv");
    const complaints = readCSV("data/complaints.csv");

    return stalls.map(stall => {
      const count = complaints.filter(
        c => c.stall_id === stall.stall_id
      ).length;

      return {
        stall_id: stall.stall_id,
        name: stall.name,
        complaintCount: count
      };
    });
  }
};

export default stallModel;
