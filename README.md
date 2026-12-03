# tidepool-api

Beach water-quality readings API for the Tidepool watcher network. Plain Node, no dependencies.

```bash
npm test
npm start          # http://localhost:3000/readings/latest
```

| Route | Returns |
|---|---|
| `/health` | `{ "ok": true }` |
| `/readings/latest` | the newest reading with a `status` of `safe` or `advisory` |
| `/readings/stations` | the newest reading per station |

The Release workflow tests, builds the image and publishes it to GitHub Container Registry with a provenance attestation and an SBOM.
