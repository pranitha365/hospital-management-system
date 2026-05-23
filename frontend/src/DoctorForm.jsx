import { useState, useEffect } from "react";

function DoctorForm() {

  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [experience, setExperience] = useState("");

  const [doctors, setDoctors] = useState(() => {
    const savedDoctors = localStorage.getItem("doctors");
    return savedDoctors ? JSON.parse(savedDoctors) : [];
  });

  const [search, setSearch] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("doctors", JSON.stringify(doctors));
  }, [doctors]);

  const handleSubmit = () => {

  if (name && specialization && experience) {

    const newDoctor = {
      name,
      specialization,
      experience
    };

    if (editIndex !== null) {

      const updatedDoctors = [...doctors];

      updatedDoctors[editIndex] = newDoctor;

      setDoctors(updatedDoctors);

      setEditIndex(null);

      alert("Doctor Updated Successfully");

    } else {

      setDoctors([...doctors, newDoctor]);

      alert("Doctor Registered Successfully");

    }

    setName("");
    setSpecialization("");
    setExperience("");

  } else {

    alert("Please fill all fields");

  }
};

  const deleteDoctor = (index) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete?"
  );

  if (confirmDelete) {

    const updatedDoctors = doctors.filter(
      (_, i) => i !== index
    );

    setDoctors(updatedDoctors);

  }
};
  const filteredDoctors = doctors.filter((doctor) =>
  doctor.name &&
  doctor.name.toLowerCase().includes(search.toLowerCase())
);

  return (

    <div style={{
      textAlign: "center",
      marginTop: "50px"
    }}>

      <h1>Doctor Registration</h1>

      <input
        type="text"
        placeholder="Doctor Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          padding: "10px",
          margin: "10px",
          width: "250px"
        }}
      />

      <br />

      <input
        type="text"
        placeholder="Specialization"
        value={specialization}
        onChange={(e) => setSpecialization(e.target.value)}
        style={{
          padding: "10px",
          margin: "10px",
          width: "250px"
        }}
      />

      <br />

      <input
        type="number"
        min="0"
        placeholder="Experience"
        value={experience}
        onChange={(e) => setExperience(e.target.value)}
        style={{
          padding: "10px",
          margin: "10px",
          width: "250px"
        }}
      />

      <br />

      <button
        onClick={handleSubmit}
        style={{
          padding: "10px 20px",
          backgroundColor: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        {editIndex !== null ? "Update Doctor" : "Register Doctor"}
      </button>



      <h2 style={{ marginTop: "40px" }}>
  Doctor List ({filteredDoctors.length})
</h2>

      <input
        type="text"
        placeholder="Search Doctor"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "250px",
          marginBottom: "20px",
          borderRadius: "5px"
        }}
      />

      
        {filteredDoctors.length === 0 ? (
  <p>No doctors found</p>
) : (
  filteredDoctors.map((doctor, index) => (

          <div
            key={index}
            style={{
              backgroundColor: "#1e293b",
              padding: "15px",
              margin: "10px auto",
              width: "300px",
              borderRadius: "10px"
            }}
          >

            <h3>{doctor.name}</h3>

            <p>Specialization: {doctor.specialization}</p>

            <p>Experience: {doctor.experience} years</p>
            

            <button
              onClick={() => deleteDoctor(index)}
              style={{
                padding: "8px 15px",
                backgroundColor: "red",
                color: "white",
                border: "none",
                borderRadius: "5px",
                marginTop: "10px",
                cursor: "pointer"
              }}
            >
              Delete
            </button>
            
<button
  onClick={() => {

    setName(doctor.name);
    setSpecialization(doctor.specialization);
    setExperience(doctor.experience);

    setEditIndex(index);

  }}

  style={{
    padding: "8px 15px",
    backgroundColor: "orange",
    color: "white",
    border: "none",
    borderRadius: "5px",
    marginTop: "10px",
    marginLeft: "10px",
    cursor: "pointer"
  }}
>
  Edit
</button>
          </div>

        ))
    )}

    </div>
  );
}

export default DoctorForm;