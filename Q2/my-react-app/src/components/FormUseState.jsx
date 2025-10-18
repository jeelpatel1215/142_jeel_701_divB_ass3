import { useState } from "react";

export default function FormUseState() {
  const [name, setName] = useState("");

  return (
    <div>
      <h3>Form using useState</h3>
      <input
        className="form-control"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <p className="mt-2">You typed: {name}</p>
    </div>
  );
}
