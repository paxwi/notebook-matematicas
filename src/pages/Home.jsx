import portada from "../assets/portada.png";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "30px 20px" }}>
      <img
        src={portada}
        alt="Portada Matematicas"
        style={{
          width: "100%",
          borderRadius: "16px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
        }}
      />
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <button
          onClick={() => navigate("/tema1")}
          style={{
            padding: "12px 40px",
            fontSize: "16px",
            backgroundColor: "#4a6fa5",
            color: "#fff",
            border: "none",
            borderRadius: "30px",
            cursor: "pointer",
            boxShadow: "0 3px 10px rgba(0,0,0,0.2)",
          }}
        >
          Ver ejercicios
        </button>
      </div>
    </div>
  );
}

export default Home;
