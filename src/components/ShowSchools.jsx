import { useEffect, useState } from "react";
import "./showschool.css";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/schools")
      .then((res) => res.json())
      .then((data) => setSchools(data))
      .catch(console.error);
  }, []);

  return (
    <div className="school-page">
      <h2>Schools</h2>

      <div className="school-grid">
        {schools.map((school, i) => (
          <div key={i} className="school-card">
            <img
              src={`http://localhost:5000/schoolImages/${school.image}`}
              alt={school.name}
            />
            <div className="card-body">
              <h3>{school.name}</h3>
              <p>{school.address}</p>
              <span>{school.city}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
