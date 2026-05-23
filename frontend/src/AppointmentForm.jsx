import { useState, useEffect } from "react";

function AppointmentForm() {

  const [patientName, setPatientName] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [date, setDate] = useState("");
const [editIndex, setEditIndex] = useState(null);
  const [appointments, setAppointments] = useState(() => {
    const savedAppointments =
      localStorage.getItem("appointments");

    return savedAppointments
      ? JSON.parse(savedAppointments)
      : [];
  });

  useEffect(() => {

    localStorage.setItem(
      "appointments",
      JSON.stringify(appointments)
    );
  }, [appointments]);
  const [search, setSearch] = useState("");
  const filteredAppointments = appointments.filter(
  (appointment) =>
    appointment.patientName &&
    appointment.patientName
      .toLowerCase()
      .includes(search.toLowerCase())
);
  const handleSubmit = () => {

    if (patientName && doctorName && date) {

      const newAppointment = {
        patientName,
        doctorName,
        date
      };

      if (editIndex !== null) {
        const alreadyExists = appointments.find(
  (item) =>
    item.patientName === patientName &&
    item.doctorName === doctorName &&
    item.date === date
);

if (alreadyExists) {
  alert("Appointment already exists");
  return;
}

  const updatedAppointments = [...appointments];

  updatedAppointments[editIndex] = newAppointment;

  setAppointments(updatedAppointments);

  setEditIndex(null);

  alert("Appointment Updated");

} else {

  const alreadyExists = appointments.find(
    (item) =>
      item.patientName === patientName &&
      item.doctorName === doctorName &&
      item.date === date
  );

  if (alreadyExists) {
    alert("Appointment already exists");
    return;
  }

  const updatedAppointments = [
    ...appointments,
    newAppointment
  ];

  setAppointments(updatedAppointments);

  localStorage.setItem(
    "appointments",
    JSON.stringify(updatedAppointments)
  );

  alert("Appointment Booked Successfully");
}

      

      setPatientName("");
      setDoctorName("");
      setDate("");

    } else {

      alert("Please fill all fields");

    }
  };

  const deleteAppointment = (index) => {

  const confirmDelete = window.confirm(
    "Are you sure want to delete?"
  );

  if (confirmDelete) {

    const updatedAppointments = appointments.filter(
      (_, i) => i !== index
    );

    setAppointments(updatedAppointments);
  }
};

  return (

    <div style={{
      textAlign: "center",
      marginTop: "50px"
    }}>

      <h1>Appointment Booking</h1>

      <input
        type="text"
        placeholder="Patient Name"
        value={patientName}
        onChange={(e) =>
          setPatientName(e.target.value)
        }
        style={{
          padding: "10px",
          margin: "10px",
          width: "250px"
        }}
      />

      <br />

      <select
  value={doctorName}
  onChange={(e) => setDoctorName(e.target.value)}
  style={{
    padding: "10px",
    margin: "10px",
    width: "250px"
  }}
>

  <option value="">
    Select Doctor
  </option>

  {
    JSON.parse(localStorage.getItem("doctors") || "[]")
      .map((doctor, index) => (

        <option
          key={index}
          value={doctor.name}
        >
          {doctor.name}
        </option>

      ))
  }

</select>

      <br />

      <input
        type="date"
        value={date}
        onChange={(e) =>
          setDate(e.target.value)
        }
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
        {editIndex !== null ? "Update Appointment" : "Book Appointment"}
      </button>

      <h2 style={{ marginTop: "40px" }}>
        Appointment List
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
  filteredAppointments.length === 0 ? (
    <p>No appointments found</p>
  ) : (
    filteredAppointments.map((appointment, index) => (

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

            <h3>{appointment.patientName}</h3>

            <p>Doctor: {appointment.doctorName}</p>

            <p>Date: {appointment.date}</p>

            <button
              onClick={() =>
                deleteAppointment(index)
              }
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
    setPatientName(appointment.patientName);
    setDoctorName(appointment.doctorName);
    setDate(appointment.date);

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

export default AppointmentForm;           