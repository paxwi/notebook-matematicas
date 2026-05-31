import { useState } from "react";

const opciones = [
  { label: "Excelente 🤩", color: "#2ecc71" },
  { label: "Muy Bien 👏", color: "#3498db" },
  { label: "Bueno Regular 😅", color: "#f39c12" },
  { label: "Mal 🚫", color: "#e74c3c" },
  { label: "Arrancar Hoja 😭", color: "#9b59b6" },
];

function Tema4() {
  const [nota, setNota] = useState(
    () => localStorage.getItem("nota-tema4") || "",
  );

  function elegirNota(label) {
    setNota(label);
    localStorage.setItem("nota-tema4", label);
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

      <h1 className="mb-2">Practico: Ecuaciones Racionales</h1>
      <p style={{ marginBottom: "30px" }}>
        Resolver las siguientes ecuaciones racionales, estudiando previamente
        las condiciones de existencia.
      </p>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">a) (3x+1) / (2-x) = 4</h5>
          <p>Condicion de existencia: x ≠ 2</p>
          <p>3x + 1 = 4(2 - x)</p>
          <p>3x + 1 = 8 - 4x</p>
          <p>7x = 7</p>
          <p>
            <strong>x = 1</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">b) 3x / (2+2x-1) - 4x - 1 = 1</h5>
          <p>Respuesta:</p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">c) (6x-5) / (4x+3) = (7x+4) / (6x+6)</h5>
          <p>Condicion de existencia: x ≠ -3/4 y x ≠ -1</p>
          <p>(6x-5)(6x+6) = (7x+4)(4x+3)</p>
          <p>36x² + 36x - 30x - 30 = 28x² + 21x + 16x + 12</p>
          <p>36x² + 6x - 30 = 28x² + 37x + 12</p>
          <p>8x² - 31x - 42 = 0</p>
          <p>
            <strong>Se resuelve con formula cuadratica</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">d) 7/(x-2) + 8/(x-5) = 3</h5>
          <p>Condicion de existencia: x ≠ 2 y x ≠ 5</p>
          <p>7(x-5) + 8(x-2) = 3(x-2)(x-5)</p>
          <p>7x - 35 + 8x - 16 = 3(x²- 7x + 10)</p>
          <p>15x - 51 = 3x² - 21x + 30</p>
          <p>3x² - 36x + 81 = 0</p>
          <p>x² - 12x + 27 = 0</p>
          <p>(x - 3)(x - 9) = 0</p>
          <p>
            <strong>x = 3 y x = 9</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">e) x/(x+1) + (x+1)/x = 13/6</h5>
          <p>Condicion de existencia: x ≠ 0 y x ≠ -1</p>
          <p>6x² + 6(x+1)² = 13x(x+1)</p>
          <p>6x² + 6x² + 12x + 6 = 13x² + 13x</p>
          <p>12x² + 12x + 6 = 13x² + 13x</p>
          <p>x² + x - 6 = 0</p>
          <p>(x + 3)(x - 2) = 0</p>
          <p>
            <strong>x = -3 y x = 2</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">f) (-x+7)/(x+4) - 22/(2x+8) = 0</h5>
          <p>Condicion de existencia: x ≠ -4</p>
          <p>2(-x+7) - 22 = 0</p>
          <p>-2x + 14 - 22 = 0</p>
          <p>-2x = 8</p>
          <p>
            <strong>x = -4 — no valida (no cumple CE)</strong>
          </p>
          <p>
            <strong>Sin solucion</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">
            g) (5-x)/(x+3) - 12/(2x+6) = (x+1)/(3x+9)
          </h5>
          <p>Condicion de existencia: x ≠ -3</p>
          <p>Minimo comun multiplo: 6(x+3)</p>
          <p>6(5-x) - 36 = 2(x+1)</p>
          <p>30 - 6x - 36 = 2x + 2</p>
          <p>-8x = 8</p>
          <p>
            <strong>x = -1</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">
            h) (x+5)/(x-2) + (7-x)/(2x+4) = 3/(3x-6)
          </h5>
          <p>Condicion de existencia: x ≠ 2 y x ≠ -2</p>
          <p>Respuesta:</p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">i) 5x/(x²-4x-21) = 6/(x+3)</h5>
          <p>Condicion de existencia: x ≠ 7 y x ≠ -3</p>
          <p>x²-4x-21 = (x-7)(x+3)</p>
          <p>5x = 6(x-7)</p>
          <p>5x = 6x - 42</p>
          <p>
            <strong>x = 42</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">
            j) 5x/(2x+4) - (x-4)/(x²+4x+4) = 2/(x+2)
          </h5>
          <p>Condicion de existencia: x ≠ -2</p>
          <p>x²+4x+4 = (x+2)²</p>
          <p>5x(x+2) - (x-4) = 2(x+2)</p>
          <p>5x² + 10x - x + 4 = 2x + 4</p>
          <p>5x² + 7x = 0</p>
          <p>x(5x + 7) = 0</p>
          <p>
            <strong>x = 0 y x = -7/5</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">
            k) (2x²+6x-24)/(x²+x-12) + 2x/(x-3) = 2
          </h5>
          <p>Condicion de existencia: x ≠ 3 y x ≠ -4</p>
          <p>x²+x-12 = (x+4)(x-3)</p>
          <p>2x²+6x-24 + 2x(x+4) = 2(x+4)(x-3)</p>
          <p>2x²+6x-24 + 2x²+8x = 2x²+2x-24</p>
          <p>2x²+12x = 0</p>
          <p>2x(x+6) = 0</p>
          <p>
            <strong>x = 0 y x = -6</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">
            l) (2-x)/(x+6) = (2+x)/(x-6) - 12/(x²-36)
          </h5>
          <p>Condicion de existencia: x ≠ 6 y x ≠ -6</p>
          <p>x²-36 = (x+6)(x-6)</p>
          <p>(2-x)(x-6) = (2+x)(x+6) - 12</p>
          <p>2x-12-x²+6x = 2x+12+x²+6x - 12</p>
          <p>-x²+8x-12 = x²+8x</p>
          <p>-2x² = 12</p>
          <p>x² = -6</p>
          <p>
            <strong>Sin solucion real</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">
            m) x/(x+2) + (x²+3x-1)/(x²-4) = (x+1)/(x-2)
          </h5>
          <p>Condicion de existencia: x ≠ 2 y x ≠ -2</p>
          <p>x²-4 = (x+2)(x-2)</p>
          <p>x(x-2) + x²+3x-1 = (x+1)(x+2)</p>
          <p>x²-2x+x²+3x-1 = x²+3x+2</p>
          <p>x²-2x-3 = 0</p>
          <p>(x-3)(x+1) = 0</p>
          <p>
            <strong>x = 3 y x = -1</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">n) 6/(x²-1) - 2/(x-1) = 1 - 3/(x+1)</h5>
          <p>Condicion de existencia: x ≠ 1 y x ≠ -1</p>
          <p>x²-1 = (x+1)(x-1)</p>
          <p>6 - 2(x+1) = (x+1)(x-1) - 3(x-1)</p>
          <p>6 - 2x - 2 = x²-1 - 3x+3</p>
          <p>4 - 2x = x² - 3x + 2</p>
          <p>x² - x - 2 = 0</p>
          <p>(x-2)(x+1) = 0</p>
          <p>x = 2 o x = -1 — x = -1 no valida</p>
          <p>
            <strong>x = 2</strong>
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

export default Tema4;
