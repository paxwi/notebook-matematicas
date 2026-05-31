import { useState } from "react";

const opciones = [
  { label: "Excelente 🤩", color: "#2ecc71" },
  { label: "Muy Bien 👏", color: "#3498db" },
  { label: "Bueno Regular 😅", color: "#f39c12" },
  { label: "Mal 🚫", color: "#e74c3c" },
  { label: "Arrancar Hoja 😭", color: "#9b59b6" },
];

function Tema2() {
  const [nota, setNota] = useState(
    () => localStorage.getItem("nota-tema2") || "",
  );

  function elegirNota(label) {
    setNota(label);
    localStorage.setItem("nota-tema2", label);
  }

  return (
    <div className="container mt-4 pagina-cuaderno">
      <div className="anillos">
        <div className="anillo"></div>
        <div className="anillo"></div>
        <div className="anillo"></div>
        <div className="anillo"></div>
        <div className="anillo"></div>
        <div className="anillo"></div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <div style={{ flex: 1 }}>
          <h1 className="mb-2">Repaso: Ecuaciones</h1>
        </div>
        <div style={{ width: "220px", flexShrink: 0 }}>
          <iframe
            src="https://www.youtube.com/embed/-rmGfk92-yI"
            title="Video ecuaciones"
            allowFullScreen
            style={{
              width: "100%",
              height: "130px",
              border: "1px solid #ccc",
              borderRadius: "6px",
            }}
          />
        </div>
      </div>

      <h2 className="mb-3">Ejercicio 1: Ecuaciones de primer grado</h2>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">a) x + 15 = 28</h5>
          <p>x = 28 - 15</p>
          <p>
            <strong>x = 13</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">b) 3x = 42</h5>
          <p>x = 42 / 3</p>
          <p>
            <strong>x = 14</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">c) 10 - x = 4</h5>
          <p>-x = 4 - 10</p>
          <p>-x = -6</p>
          <p>
            <strong>x = 6</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">d) 2x + 8 = 20</h5>
          <p>2x = 20 - 8</p>
          <p>2x = 12</p>
          <p>
            <strong>x = 6</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">e) x - 7 = 2x + 11</h5>
          <p>x - 2x = 11 + 7</p>
          <p>-x = 18</p>
          <p>
            <strong>x = -18</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">f) 3(x + 2) = 15</h5>
          <p>3x + 6 = 15</p>
          <p>3x = 9</p>
          <p>
            <strong>x = 3</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">g) 12 - 2x = 3x - 13</h5>
          <p>12 + 13 = 3x + 2x</p>
          <p>25 = 5x</p>
          <p>
            <strong>x = 5</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">h) 2(x - 3) + 5 = 3(x - 4)</h5>
          <p>2x - 6 + 5 = 3x - 12</p>
          <p>2x - 1 = 3x - 12</p>
          <p>
            <strong>x = 11</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">i) 10x - (4x + 6) = 18</h5>
          <p>10x - 4x - 6 = 18</p>
          <p>6x = 24</p>
          <p>
            <strong>x = 4</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">j) 4(2x - 1) - 3(x + 1) = 8</h5>
          <p>8x - 4 - 3x - 3 = 8</p>
          <p>5x - 7 = 8</p>
          <p>5x = 15</p>
          <p>
            <strong>x = 3</strong>
          </p>
        </div>
      </div>

      <h2 className="mb-3 mt-4">Ejercicio 2: Ecuaciones de segundo grado</h2>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">a) x² - 25 = 0</h5>
          <p>x² = 25</p>
          <p>
            <strong>x = 5 y x = -5</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">b) 3x² = 48</h5>
          <p>x² = 16</p>
          <p>
            <strong>x = 4 y x = -4</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">c) x² - 6x = 0</h5>
          <p>x(x - 6) = 0</p>
          <p>
            <strong>x = 0 y x = 6</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">d) x² - 5x + 6 = 0</h5>
          <p>(x - 2)(x - 3) = 0</p>
          <p>
            <strong>x = 2 y x = 3</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">e) x² + 2x - 8 = 0</h5>
          <p>(x + 4)(x - 2) = 0</p>
          <p>
            <strong>x = -4 y x = 2</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">f) x² - 10x + 25 = 0</h5>
          <p>(x - 5)² = 0</p>
          <p>
            <strong>x = 5 (raiz doble)</strong>
          </p>
        </div>
      </div>

      <div className="correccion mt-5">
        <p>Correccion del Ejercicio:</p>
        <div className="correccion-botones">
          {opciones.map((op) => (
            <button
              key={op.label}
              onClick={() => elegirNota(op.label)}
              style={{
                padding: "6px 14px",
                borderRadius: "20px",
                border:
                  nota === op.label
                    ? `2px solid ${op.color}`
                    : "1px solid #ccc",
                background: nota === op.label ? op.color : "#fff",
                color: nota === op.label ? "#fff" : "#333",
                cursor: "pointer",
                fontWeight: nota === op.label ? "bold" : "normal",
                transition: "all 0.2s",
              }}
            >
              {op.label}
            </button>
          ))}
        </div>
        {nota && (
          <p style={{ marginTop: "10px", fontSize: "16px" }}>
            Nota de la profe: <strong>{nota}</strong>
          </p>
        )}
      </div>
    </div>
  );
}

export default Tema2;
