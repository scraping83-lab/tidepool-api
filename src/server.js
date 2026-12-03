import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { latest, latestByStation, toResponse } from "./readings.js";

const readings = JSON.parse(readFileSync(new URL("../data/readings.json", import.meta.url), "utf8"));
const port = Number(process.env.PORT || 3000);

createServer((req, res) => {
  const path = new URL(req.url, "http://localhost").pathname;
  if (path === "/health") return json(res, 200, { ok: true });
  if (path === "/readings/latest") return json(res, 200, toResponse(latest(readings)));
  if (path === "/readings/stations") return json(res, 200, latestByStation(readings).map(toResponse));
  json(res, 404, { error: "not found" });
}).listen(port, () => console.log(`tidepool-api listening on ${port}`));

function json(res, code, body) {
  res.writeHead(code, { "content-type": "application/json" });
  res.end(JSON.stringify(body));
}
