import { useState } from "react";
import { getEstimate } from "./api";

function App() {
  const [items, setItems] = useState<{ [key: string]: number }>({});
  const [estimate, setEstimate] = useState<any>(null);
  const [image, setImage] = useState<string | null>(null);

  const handleAdd = (type: string) => {
    setItems(prev => ({ ...prev, [type]: (prev[type] || 0) + 1 }));
  };

  const handleEstimate = async () => {
    const result = await getEstimate(items);
    setEstimate(result);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Landscape Vision Estimator</h1>

      <input type="file" accept="image/*" onChange={handleUpload} />

      {image && (
        <div style={{ marginTop: "1rem" }}>
          <img
            src={image}
            alt="Uploaded yard"
            style={{ maxWidth: "100%", border: "1px solid #ccc", borderRadius: "8px" }}
          />
        </div>
      )}

      <div style={{ margin: "1rem 0" }}>
        <button onClick={() => handleAdd("tree")}>🌳 Add Tree</button>
        <button onClick={() => handleAdd("shrub")}>🌿 Add Shrub</button>
        <button onClick={() => handleAdd("sod")}>🌱 Add Sod</button>
        <button onClick={() => handleAdd("mulch")}>🪵 Add Mulch</button>
      </div>

      <pre>{JSON.stringify(items, null, 2)}</pre>

      <button onClick={handleEstimate}>Get Estimate</button>

      {estimate && (
        <div style={{ marginTop: "1rem" }}>
          <h2>Total: ${estimate.total}</h2>
          <pre>{JSON.stringify(estimate.breakdown, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default App;
