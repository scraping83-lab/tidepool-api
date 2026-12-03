// Water-quality readings: state threshold is 70 cfu/100 ml of enterococcus.
export const THRESHOLD = 70;

export function latest(readings) {
  return [...readings].sort((a, b) => new Date(b.read_at) - new Date(a.read_at))[0];
}

export function latestByStation(readings) {
  const stations = new Map();
  for (const reading of readings) {
    const seen = stations.get(reading.station);
    if (!seen || new Date(reading.read_at) > new Date(seen.read_at)) stations.set(reading.station, reading);
  }
  return [...stations.values()];
}

export function status(reading) {
  return reading.enterococcus > THRESHOLD ? "advisory" : "safe";
}

export function toResponse(reading) {
  return { ...reading, status: status(reading) };
}
