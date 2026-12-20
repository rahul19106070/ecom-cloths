import { Product } from "@/data/products";

export interface Recommendation {
  product: Product;
  score: number;
  reason: string;
}

const tokenize = (value: string) =>
  value.toLowerCase().match(/[a-z0-9]+/g)?.filter((word) => word.length > 2) ?? [];

/** Content-based recommendation using TF-IDF vectors and cosine similarity. */
export function recommendProducts(
  products: Product[],
  preferences: { category: string; occasion: string; style: string; budget: string },
  limit = 3,
): Recommendation[] {
  const query = [preferences.category, preferences.occasion, preferences.style, preferences.budget]
    .filter(Boolean)
    .join(" ");
  const documents = products.map((p) =>
    tokenize(`${p.name} ${p.category} ${p.description} ${p.trending ? "trending popular" : ""} ${p.newArrival ? "new arrival" : ""}`),
  );
  const queryTokens = tokenize(query);
  const allDocs = [...documents, queryTokens];
  const vocabulary = new Set(allDocs.flat());
  const idf = new Map<string, number>();
  vocabulary.forEach((term) => {
    const count = allDocs.filter((doc) => doc.includes(term)).length;
    idf.set(term, Math.log((allDocs.length + 1) / (count + 1)) + 1);
  });

  const vectorize = (tokens: string[]) => {
    const counts = new Map<string, number>();
    tokens.forEach((token) => counts.set(token, (counts.get(token) ?? 0) + 1));
    const vector = new Map<string, number>();
    counts.forEach((count, term) => vector.set(term, (count / Math.max(tokens.length, 1)) * (idf.get(term) ?? 0)));
    return vector;
  };
  const queryVector = vectorize(queryTokens);
  const magnitude = (vector: Map<string, number>) => Math.sqrt([...vector.values()].reduce((sum, value) => sum + value * value, 0));
  const queryMagnitude = magnitude(queryVector);

  return products.map((product, index) => {
    const vector = vectorize(documents[index]);
    let dot = 0;
    queryVector.forEach((value, term) => { dot += value * (vector.get(term) ?? 0); });
    const denominator = queryMagnitude * magnitude(vector);
    const score = denominator ? dot / denominator : 0;
    const shared = queryTokens.filter((term) => documents[index].includes(term));
    const reason = shared.length
      ? `Matches your preference for ${[...new Set(shared)].slice(0, 3).join(", ")}.`
      : `Suggested from its ${product.category} category and product details.`;
    return { product, score, reason };
  }).sort((a, b) => b.score - a.score).slice(0, limit);
}
