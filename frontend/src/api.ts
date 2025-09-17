export async function getEstimate(items: Record<string, number>) {
  const res = await fetch("http://localhost:8000/estimate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items }),
  });
  return res.json();
}
