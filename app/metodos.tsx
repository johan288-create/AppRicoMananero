import { useRouter } from "expo-router";

export default function MetodosCafe() {
  const router = useRouter();

  const metodos = [
    { nombre: "V60", descripcion: "Café limpio, equilibrado y aromático." },
    { nombre: "Prensa Francesa", descripcion: "Sabor intenso y con cuerpo." },
    { nombre: "Aeropress", descripcion: "Método versátil y rápido." },
    { nombre: "Chemex", descripcion: "Perfil suave y dulce." },
  ];

  return (
    <div
      style={{
        backgroundColor: "#f4f1ee",
        minHeight: "100vh",
        padding: "40px",
        fontFamily: "sans-serif",
      }}
    >
      <h1 style={{ textAlign: "center", color: "#4a2f1b", marginBottom: "30px" }}>
        Métodos de Café
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {metodos.map((m, i) => (
          <div
            key={i}
            style={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "20px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              cursor: "pointer",
              transition: "transform 0.2s ease",
            }}
            onClick={() => router.push(`/metodos/${m.nombre.toLowerCase()}`)}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <h2 style={{ color: "#5c3a1f" }}>{m.nombre}</h2>
            <p style={{ color: "#333" }}>{m.descripcion}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
