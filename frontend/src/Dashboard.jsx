import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import PatientForm from "./PatientForm";
import DoctorForm from "./DoctorForm";
import AppointmentForm from "./AppointmentForm";
function Dashboard() {
  const navigate = useNavigate();


  const [patientsCount, setPatientsCount] = useState(0);
  const [doctorsCount, setDoctorsCount] = useState(0);
  const [appointmentsCount, setAppointmentsCount] = useState(0);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

if (!isLoggedIn) {
  navigate("/");
}

    const patients =
      JSON.parse(localStorage.getItem("patients")) || [];

    const doctors =
      JSON.parse(localStorage.getItem("doctors")) || [];
      const appointments =
  JSON.parse(localStorage.getItem("appointments")) || [];

    setPatientsCount(patients.length);
    setDoctorsCount(doctors.length);
    setAppointmentsCount(appointments.length);

  }, []);

  return (

    <>
      <Navbar />
      <button
  onClick={() => {

    const confirmReset = window.confirm(
      "Delete all hospital data?"
    );

    if (confirmReset) {

      localStorage.removeItem("patients");
      localStorage.removeItem("doctors");
      localStorage.removeItem("appointments");

      window.location.reload();
    }

  }}

  style={{
    padding: "10px 20px",
    backgroundColor: "red",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "20px"
  }}
>
  Reset All Data
</button>

      <div
        style={{
          textAlign: "center",
          marginTop: "100px"
        }}
      >

        <h1>Dashboard</h1>
        <div
  style={{
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "30px"
  }}
>

  <div
  onMouseEnter={(e) =>
  e.currentTarget.style.transform = "scale(1.05)"
}

onMouseLeave={(e) =>
  e.currentTarget.style.transform = "scale(1)"
}
    style={{
      backgroundColor: "#2563eb",
      padding: "20px",
      borderRadius: "10px",
      width: "200px",
transition: "0.3s",
cursor: "pointer"
    }}
  >
    <h2>Total Patients</h2>
    <h1>{patientsCount}</h1>
  </div>

  <div
  onMouseEnter={(e) =>
  e.currentTarget.style.transform = "scale(1.05)"
}

onMouseLeave={(e) =>
  e.currentTarget.style.transform = "scale(1)"
}
    style={{
      backgroundColor: "#16a34a",
      padding: "20px",
      borderRadius: "10px",
      width: "200px",
transition: "0.3s",
cursor: "pointer"
    }}
  >
    <h2>Total Doctors</h2>
    <h1>{doctorsCount}</h1>
  </div>

  <div
  onMouseEnter={(e) =>
  e.currentTarget.style.transform = "scale(1.05)"
}

onMouseLeave={(e) =>
  e.currentTarget.style.transform = "scale(1)"
}
    style={{
      backgroundColor: "#dc2626",
      padding: "20px",
      borderRadius: "10px",
     width: "200px",
transition: "0.3s",
cursor: "pointer"

    }}
  >
    <h2>Total Appointments</h2>
    <h1>{appointmentsCount}</h1>
  </div>

</div>
        

        <div id="patients">
  <PatientForm />
</div>
        <h2 style={{ marginTop: "40px" }}>Patients List</h2>

<table
  style={{
    margin: "20px auto",
    borderCollapse: "collapse",
    width: "80%",
    color: "white"
  }}
>
  <thead>
    <tr style={{ backgroundColor: "#2563eb" }}>
      <th style={{ padding: "10px" }}>Name</th>
      <th style={{ padding: "10px" }}>Age</th>
      <th style={{ padding: "10px" }}>Disease</th>
    </tr>
  </thead>

  <tbody>
    {JSON.parse(localStorage.getItem("patients") || "[]").map(
      (patient, index) => (
        <tr key={index} style={{ backgroundColor: "#1e293b" }}>
          <td style={{ padding: "10px" }}>{patient.name}</td>
          <td style={{ padding: "10px" }}>{patient.age}</td>
          <td style={{ padding: "10px" }}>{patient.disease}</td>
        </tr>
      )
    )}
  </tbody>
</table>

        <div id="doctors">
  <DoctorForm />
</div>

        <div id="appointments">
  <AppointmentForm />
</div>
<footer
  style={{
    marginTop: "50px",
    padding: "20px",
    backgroundColor: "#0f172a",
    color: "white",
    borderTop: "1px solid gray"
  }}
>
  <p>🏥 Hospital Management System</p>

  <p>
    Developed by Pranitha 💻
  </p>

  <p>
    © 2026 All Rights Reserved
  </p>
</footer>
      </div>
    </>

  );
}

export default Dashboard;