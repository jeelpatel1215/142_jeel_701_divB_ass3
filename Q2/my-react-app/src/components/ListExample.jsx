export default function ListExample() {
  const fruits = ["Apple", "Banana", "Cherry"];
  return (
    <div>
      <h3>List Example</h3>
      <ul className="list-group">
        {fruits.map((f, index) => (
          <li className="list-group-item" key={index}>{f}</li>
        ))}
      </ul>
    </div>
  );
}
