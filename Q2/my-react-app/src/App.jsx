import { Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import ConditionalRendering from "./components/ConditionalRendering";
import ListExample from "./components/ListExample";
import NestedComponent from "./components/NestedComponent";
import FormUseState from "./components/FormUseState";
import FormUseRef from "./components/FormUseRef";
import DigitalClock from "./components/DigitalClock";
import LiveValidation from "./components/LiveValidation";
import LiveFilter from "./components/LiveFilter";
import CrudFrontend from "./components/CrudFrontend";

function App() {
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">React Assignment Q2</h2>
      <nav className="nav nav-pills mb-3 justify-content-center gap-2">
        <Link className="nav-link" to="/">Home</Link>
        <Link className="nav-link" to="/conditional">Conditional</Link>
        <Link className="nav-link" to="/list">List</Link>
        <Link className="nav-link" to="/nested">Nested</Link>
        <Link className="nav-link" to="/form-state">Form useState</Link>
        <Link className="nav-link" to="/form-ref">Form useRef</Link>
        <Link className="nav-link" to="/clock">Clock</Link>
        <Link className="nav-link" to="/validation">Validation</Link>
        <Link className="nav-link" to="/filter">Filter</Link>
        <Link className="nav-link" to="/crud">CRUD</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/conditional" element={<ConditionalRendering />} />
        <Route path="/list" element={<ListExample />} />
        <Route path="/nested" element={<NestedComponent />} />
        <Route path="/form-state" element={<FormUseState />} />
        <Route path="/form-ref" element={<FormUseRef />} />
        <Route path="/clock" element={<DigitalClock />} />
        <Route path="/validation" element={<LiveValidation />} />
        <Route path="/filter" element={<LiveFilter />} />
        <Route path="/crud" element={<CrudFrontend />} />
      </Routes>
    </div>
  );
}

export default App;
