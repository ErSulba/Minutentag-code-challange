// server.mjs
// Simple API server for products and stock/price
// NOTE: Keep code comments in English as requested.

/* Core */
import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";

/* Resolve imports relative to this file */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* Import data (default exports) */
const products = (await import(path.join(__dirname, "products.js"))).default;
const stockPriceMap = (await import(path.join(__dirname, "stock-price.js"))).default;

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());            // allow cross-origin requests (handy for local dev)
app.use(express.json());    // not strictly needed for GET, but fine to keep

/**
 * GET /api/products
 * Returns the full products list (as-is).
 */
app.get("/api/products", (_req, res) => {
  // No transformations; frontend can decide what to display.
  res.json(products);
});

/**
 * GET /api/stock-price/:sku
 * Returns { sku, stock, price } for a given SKU.
 * - price is returned IN CENTS (as stored), per requirements.
 */
app.get("/api/stock-price/:sku", (req, res) => {
  const { sku } = req.params;
  const item = stockPriceMap[sku];

  if (!item) {
    return res.status(404).json({
      error: "SKU not found",
      sku,
    });
  }

  // Respond with the minimal shape required
  res.json({
    sku,
    stock: item.stock,
    price: item.price, // in cents; frontend can divide by 100 if needed
  });
});

// create a logger for every request, this should use beatufily and nicely formated logs
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const elapsed = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - ${res.statusCode} - ${elapsed}ms`);
  });
  next();
});



/* Start server */
app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`);
  console.log(`Endpoints:
  - GET /api/products
  - GET /api/stock-price/:sku   (e.g. /api/stock-price/10041)`);
});
