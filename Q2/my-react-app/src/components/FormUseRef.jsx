import { useRef } from "react";

export default function FormUseRef() {
  const nameRef = useRef();

  const handleSubmit = () => {
    alert(`Name entered: ${nameRef.current.value}`);
  };

  return (
    <div>
      <h3>Form using useRef</h3>
      <input ref={nameRef} type="text" className="form-control" placeholder="Enter name" />
      <button onClick={handleSubmit} className="btn btn-success mt-2">Submit</button>
    </div>
  );
}
