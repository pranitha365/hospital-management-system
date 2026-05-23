import { useNavigate } from "react-router-dom";
function Navbar() {
const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem("isLoggedIn");
  navigate("/");
};
  return (

    <div style={{
      backgroundColor:"#0f172a",
      padding:"20px",
      color:"white",
      display:"flex",
      justifyContent:"space-between",
      alignItems:"center",
      position: "sticky",
top: "0",
zIndex: "1000",
    }}>
        <div style={{
  display: "flex",
  gap: "20px"
}}>
    <button
  onClick={handleLogout}
  style={{
    backgroundColor: "red",
    color: "white",
    border: "none",
    padding: "8px 15px",
    borderRadius: "5px",
    cursor: "pointer"
  }}
>
  Logout
</button>
</div>

      <h2>🏥 HMS Dashboard</h2>

      <div style={{
        display:"flex",
        gap:"20px"
      }}>

        <a href="#patients" style={{ color:"white", textDecoration:"none" }}>
  Patients
</a>

<a href="#doctors" style={{ color:"white", textDecoration:"none" }}>
  Doctors
</a>

<a href="#appointments" style={{ color:"white", textDecoration:"none" }}>
  Appointments
</a>

      </div>

    </div>

  );

}

export default Navbar;