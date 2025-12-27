import { Routes, Route, Link } from "react-router-dom";
import AddSchool from "./components/AddSchool";
import ShowSchools from "./components/ShowSchools";

function App() {
  return (
    <>
      <nav style={{ padding: 10 ,color:'red'}}>
        <Link to="/">Add School</Link> |{" "}
        <Link to="/schools">Show Schools</Link>

      </nav>

      <Routes>
        <Route path="/" element={<AddSchool />} />
        <Route path="/schools" element={<ShowSchools />} />


      </Routes>
    </>
  );
}

export default App;
