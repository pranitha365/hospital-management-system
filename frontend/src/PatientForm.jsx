import { useState, useEffect } from "react";

function PatientForm() {

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [disease, setDisease] = useState("");

  const [patients, setPatients] = useState(() => {
    const savedPatients = localStorage.getItem("patients");
    return savedPatients ? JSON.parse(savedPatients) : [];
  });

  const [search, setSearch] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleSubmit = () => {

  if (name && age && disease) {

    if (editIndex !== null) {

      const updatedPatients = [...patients];

      updatedPatients[editIndex] = {
        name,
        age,
        disease
      };

      setPatients(updatedPatients);

      setEditIndex(null);

      alert("Patient Updated Successfully");

    } else {

      const newPatient = {
        name,
        age,
        disease
      };


    }

    setName("");
    setAge("");
    setDisease("");

  } else {

    alert("Please fill all fields");

  }
};

  useEffect(() => {
    localStorage.setItem("patients", JSON.stringify(patients));
  }, [patients]);

  const deletePatient = (index) => {

    const updatedPatients = patients.filter(
      (_, i) => i !== index
    );

    setPatients(updatedPatients);
  };

  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div style={{
      textAlign: "center",
      marginTop: "50px"
    }}>

      <h1>Patient Registration</h1>

      <input
        type="text"
        placeholder="Patient Name"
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
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        style={{
          padding: "10px",
          margin: "10px",
          width: "250px"
        }}
      />

      <br />

      <input
        type="text"
        placeholder="Disease"
        value={disease}
        onChange={(e) => setDisease(e.target.value)}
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
        {
  editIndex !== null
    ? "Update Patient"
    : "Register Patient"
}
        {editIndex !== null ? "Update Patient" : "Register Patient"}
      </button>

      <h2 style={{ marginTop: "40px" }}>
  Patient List ({filteredPatients.length})
</h2>

      <input
        type="text"
        placeholder="Search Patient"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "250px",
          marginBottom: "20px",
          borderRadius: "5px"
        }}
      />
{
  filteredPatients.length === 0 && (
    <p style={{ color: "gray" }}>
      No Patients Found
    </p>
  )
}
      {
        filteredPatients.map((patient, index) => (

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

            <h3>{patient.name}</h3>

            <p>Age: {patient.age}</p>

            <p>Disease: {patient.disease}</p>

            <button

              onClick={() => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete?"
  );

  if (confirmDelete) {
    deletePatient(index);
  }

}}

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

    setName(patient.name);
    setAge(patient.age);
    setDisease(patient.disease);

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
      }

    </div>
  );
}

export default PatientForm;