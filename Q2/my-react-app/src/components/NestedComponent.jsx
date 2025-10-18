function Child({ message }) {
  return <p>Child says: {message}</p>;
}

export default function NestedComponent() {
  return (
    <div>
      <h3>Nested Components</h3>
      <Child message="Hello from parent!" />
    </div>
  );
}
