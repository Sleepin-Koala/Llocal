import { useState } from "react";

// ✅ BON : Composant défini au niveau du module (top-level)
function ChildInput({ value, onChange }) {
  return <input value={value} onChange={onChange} />;
}

export function ParentForm() {
  const [text, setText] = useState("");
  const [childValue, setChildValue] = useState("");

  return (
    <div>
      <button onClick={() => setText("update")}>Re-render Parent</button>
      <ChildInput 
        value={childValue} 
        onChange={(e) => setChildValue(e.target.value)} 
      />
    </div>
  );
}