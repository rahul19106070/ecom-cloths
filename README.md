# Smart Fashion – AI-Based Product Recommendation System

A React + TypeScript fashion-shopping prototype with a local content-based product recommender.

## Run locally

1. Install Node.js (LTS) if it is not already installed.
2. Open the `ecom-cloths--main` folder in your editor.
3. Open a terminal and run:

```bash
npm install --legacy-peer-deps
npm run dev
```

4. Open the local address shown in the terminal (`http://localhost:8080`).
5. Open **Shop** to find the **Smart Fashion AI** panel. Select preferences and press **Generate recommendations**.

To create a production build, run:

```bash
npm run build
```

## Recommendation method

The recommendation engine is implemented in `src/lib/recommendationEngine.ts`. It tokenizes product text, calculates TF-IDF weights (plus price/sale signals), and ranks products using cosine similarity. The feature runs locally in the browser and uses the included sample catalog; it does not call an external AI API or use a trained neural network.

## Project structure

- `src/data/products.ts` – sample product catalog
- `src/components/AIStylist.tsx` – preference form and recommendation results
- `src/lib/recommendationEngine.ts` – TF-IDF and cosine-similarity logic
- `src/pages/Shop.tsx` – product listing and AI Stylist panel
- `PROJECT_REPORT.md` – project overview, design, algorithm and limitations

## Important limitations

This is a prototype. Product data is predefined, recommendations are based on text similarity, and no real payment processing, login system, server database or purchase-history learning is included.
