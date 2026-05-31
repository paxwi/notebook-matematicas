import { useState } from "react";

const opciones = [
  { label: "Excelente 🤩", color: "#2ecc71" },
  { label: "Muy Bien 👏", color: "#3498db" },
  { label: "Bueno Regular 😅", color: "#f39c12" },
  { label: "Mal 🚫", color: "#e74c3c" },
  { label: "Arrancar Hoja 😭", color: "#9b59b6" },
];

function Tema3() {
  const [nota, setNota] = useState(
    () => localStorage.getItem("nota-tema3") || "",
  );

  function elegirNota(label) {
    setNota(label);
    localStorage.setItem("nota-tema3", label);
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

      <h1 className="mb-4">Practico: Ecuaciones de Tercer Grado</h1>

      <h2 className="mb-3">Ejercicio 1: Resolver en R</h2>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">a) x³ - 6x² + 11x - 6 = 0</h5>
          <p>
            Se buscan raices evidentes. Probando x = 1: 1 - 6 + 11 - 6 = 0 ✓
          </p>
          <p>Se divide por (x - 1): queda x² - 5x + 6 = 0</p>
          <p>(x - 2)(x - 3) = 0</p>
          <p>
            <strong>x = 1, x = 2, x = 3</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">b) 2x³ + 3x² - 5x - 6 = 0</h5>
          <p>Probando x = 1: 2 + 3 - 5 - 6 = -6 ✗</p>
          <p>Probando x = -1: -2 + 3 + 5 - 6 = 0 ✓</p>
          <p>Se divide por (x + 1): queda 2x² + x - 6 = 0</p>
          <p>(2x - 3)(x + 2) = 0</p>
          <p>
            <strong>x = -1, x = 3/2, x = -2</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">c) x³ + x² + x - 3 = 0</h5>
          <p>Probando x = 1: 1 + 1 + 1 - 3 = 0 ✓</p>
          <p>Se divide por (x - 1): queda x² + 2x + 3 = 0</p>
          <p>Discriminante: 4 - 12 = -8 (no tiene raices reales)</p>
          <p>
            <strong>x = 1</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">d) x³ - 4x² + x + 6 = 0</h5>
          <p>Probando x = -1: -1 - 4 - 1 + 6 = 0 ✓</p>
          <p>Se divide por (x + 1): queda x² - 5x + 6 = 0</p>
          <p>(x - 2)(x - 3) = 0</p>
          <p>
            <strong>x = -1, x = 2, x = 3</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">e) 5x³ + 2x² + 5x + 2 = 0</h5>
          <p>Probando x = -1: -5 + 2 - 5 + 2 = -6 ✗</p>
          <p>Probando x = -2/5: se verifica que es raiz</p>
          <p>Se factoriza: (5x + 2)(x² + 1) = 0</p>
          <p>x² + 1 = 0 no tiene raices reales</p>
          <p>
            <strong>x = -2/5</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">f) x³ - 5x² + 6x = 0</h5>
          <p>Se saca factor comun x:</p>
          <p>x(x² - 5x + 6) = 0</p>
          <p>x(x - 2)(x - 3) = 0</p>
          <p>
            <strong>x = 0, x = 2, x = 3</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">g) 4x³ + 8x² - 2x = 0</h5>
          <p>Se saca factor comun 2x:</p>
          <p>2x(2x² + 4x - 1) = 0</p>
          <p>x = 0 o 2x² + 4x - 1 = 0</p>
          <p>x = (-4 ± √24) / 4</p>
          <p>
            <strong>x = 0, x = (-4 + √24) / 4, x = (-4 - √24) / 4</strong>
          </p>
        </div>
      </div>

      <h2 className="mb-3 mt-4">Ejercicio 2: Simplifica y resuelve en R</h2>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">a) (3x⁴ - 6x³ + 9x²) / 3x = 5x + 7</h5>
          <p>Simplificando: x³ - 2x² + 3x = 5x + 7</p>
          <p>x³ - 2x² - 2x - 7 = 0</p>
          <p>Probando raices: no tiene raices enteras evidentes</p>
          <p>
            <strong>Se resuelve numericamente</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">b) (x + 3)(x² - 1) + 4 = x² + 5x + 8</h5>
          <p>x³ - x + 3x² - 3 + 4 = x² + 5x + 8</p>
          <p>x³ + 3x² - x + 1 = x² + 5x + 8</p>
          <p>x³ + 2x² - 6x - 7 = 0</p>
          <p>Probando x = -1: -1 + 2 + 6 - 7 = 0 ✓</p>
          <p>Se divide por (x + 1): x² + x - 7 = 0</p>
          <p>
            <strong>x = -1, x = (-1 ± √29) / 2</strong>
          </p>
        </div>
      </div>

      <h2 className="mb-3 mt-4">Ejercicio 3</h2>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">a) Encuentra K para raiz x = -1</h5>
          <p>(x + 2)(x² + 3) + k = 2x(x + 1) + 1</p>
          <p>Reemplazando x = -1:</p>
          <p>(1)(4) + k = 2(-1)(0) + 1</p>
          <p>4 + k = 1</p>
          <p>
            <strong>k = -3</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">b) Encuentra K para raiz x = 0</h5>
          <p>x(x² - 4x + 2) + 15 = 3(x + k)</p>
          <p>Reemplazando x = 0:</p>
          <p>0 + 15 = 3(0 + k)</p>
          <p>15 = 3k</p>
          <p>
            <strong>k = 5</strong>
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

export default Tema3;
