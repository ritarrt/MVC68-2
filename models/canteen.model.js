import fs from "fs";

export default {
  getAll() {
    const rows = fs.readFileSync("data/canteens.csv","utf-8").trim().split("\n");
    rows.shift();
    return rows.map(r=>{
      const [canteen_id,name,location] = r.split(",");
      return { canteen_id, name, location };
    });
  }
};
