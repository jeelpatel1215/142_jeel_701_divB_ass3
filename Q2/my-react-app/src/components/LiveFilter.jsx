import { useState } from "react";

export default function LiveFilter() {
  const data = ["Apple", "Banana", "Grapes", "Mango", "Cherry"];
  const [search, setSearch] = useState("");

  const filtered = data.filter((item) => item.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <h3>Live Data Filter</h3>
      <input
        type="text"
        className="form-control"
        placeholder="Search fruit..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul className="list-group mt-2">
        {filtered.map((item, i) => <li className="list-group-item" key={i}>{item}</li>)}
      </ul>
    </div>
  );
}
