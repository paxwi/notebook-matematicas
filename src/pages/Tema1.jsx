import { useState } from "react";

const opciones = [
  { label: "Excelente 🤩", color: "#2ecc71" },
  { label: "Muy Bien 👏", color: "#3498db" },
  { label: "Bueno Regular 😅", color: "#f39c12" },
  { label: "Mal 🚫", color: "#e74c3c" },
  { label: "Arrancar Hoja 😭", color: "#9b59b6" },
];

function Tema1() {
  const [nota, setNota] = useState(
    () => localStorage.getItem("nota-tema1") || "",
  );

  function elegirNota(label) {
    setNota(label);
    localStorage.setItem("nota-tema1", label);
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

      <h1 className="mb-4">Ejercicio 1: Consumo de Fruta</h1>
      <p>Ventas de manzanas durante una semana.</p>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Datos</h5>
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Dia</th>
                <th>Manzanas</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Lunes</td>
                <td>15</td>
              </tr>
              <tr>
                <td>Martes</td>
                <td>10</td>
              </tr>
              <tr>
                <td>Miercoles</td>
                <td>15</td>
              </tr>
              <tr>
                <td>Jueves</td>
                <td>20</td>
              </tr>
              <tr>
                <td>Viernes</td>
                <td>5</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">a) Media, mediana y moda</h5>
          <p>Datos: 15, 10, 15, 20, 5</p>
          <p>
            <strong>Media:</strong> 15+10+15+20+5 = 65 / 5 = <strong>13</strong>
          </p>
          <p>
            <strong>Mediana:</strong> 5, 10, 15, 15, 20 — el del medio es{" "}
            <strong>15</strong>
          </p>
          <p>
            <strong>Moda:</strong> el que mas se repite es <strong>15</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">b) Grafico de Barras</h5>
          <img
            src="https://quickchart.io/chart?c=%7Btype%3A%27bar%27%2Cdata%3A%7Blabels%3A%5B%27Lunes%27%2C%27Martes%27%2C%27Miercoles%27%2C%27Jueves%27%2C%27Viernes%27%5D%2Cdatasets%3A%5B%7Blabel%3A%27Manzanas%27%2Cdata%3A%5B15%2C10%2C15%2C20%2C5%5D%2CbackgroundColor%3A%27%237bafd4%27%7D%5D%7D%7D"
            className="img-fluid"
            alt="Grafico de barras"
          />
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">b) Grafico de Lineas</h5>
          <img
            src="https://quickchart.io/chart?c=%7Btype%3A%27line%27%2Cdata%3A%7Blabels%3A%5B%27Lunes%27%2C%27Martes%27%2C%27Miercoles%27%2C%27Jueves%27%2C%27Viernes%27%5D%2Cdatasets%3A%5B%7Blabel%3A%27Manzanas%27%2Cdata%3A%5B15%2C10%2C15%2C20%2C5%5D%2CborderColor%3A%27%23e07b5a%27%2Cfill%3Afalse%7D%5D%7D%7D"
            className="img-fluid"
            alt="Grafico de lineas"
          />
        </div>
      </div>

      <h1 className="mb-4 mt-5">Ejercicio 2: Encuesta de Deportes</h1>
      <p>Encuesta sobre deportes favoritos en el salon.</p>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Datos</h5>
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Deporte</th>
                <th>Alumnos</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Futbol</td>
                <td>10</td>
              </tr>
              <tr>
                <td>Baloncesto</td>
                <td>5</td>
              </tr>
              <tr>
                <td>Tenis</td>
                <td>3</td>
              </tr>
              <tr>
                <td>Natacion</td>
                <td>2</td>
              </tr>
            </tbody>
          </table>
          <p>
            Total: 10 + 5 + 3 + 2 = <strong>20 alumnos</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">a) Deporte mas popular</h5>
          <p>
            El deporte con mayor cantidad de alumnos es <strong>Futbol</strong>{" "}
            con 10 estudiantes.
          </p>
          <p>Respuesta: El deporte mas popular es Futbol.</p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">b) Porcentajes</h5>
          <p>Formula: (Cantidad / Total) x 100</p>
          <p>
            Futbol: 10 / 20 x 100 = <strong>50%</strong>
          </p>
          <p>
            Baloncesto: 5 / 20 x 100 = <strong>25%</strong>
          </p>
          <p>
            Tenis: 3 / 20 x 100 = <strong>15%</strong>
          </p>
          <p>
            Natacion: 2 / 20 x 100 = <strong>10%</strong>
          </p>
          <table className="table table-bordered mt-3">
            <thead>
              <tr>
                <th>Deporte</th>
                <th>Alumnos</th>
                <th>Porcentaje</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Futbol</td>
                <td>10</td>
                <td>50%</td>
              </tr>
              <tr>
                <td>Baloncesto</td>
                <td>5</td>
                <td>25%</td>
              </tr>
              <tr>
                <td>Tenis</td>
                <td>3</td>
                <td>15%</td>
              </tr>
              <tr>
                <td>Natacion</td>
                <td>2</td>
                <td>10%</td>
              </tr>
              <tr>
                <td>
                  <strong>Total</strong>
                </td>
                <td>
                  <strong>20</strong>
                </td>
                <td>
                  <strong>100%</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Grafico de Barras</h5>
          <img
            src="https://quickchart.io/chart?c=%7Btype%3A%27bar%27%2Cdata%3A%7Blabels%3A%5B%27Futbol%27%2C%27Baloncesto%27%2C%27Tenis%27%2C%27Natacion%27%5D%2Cdatasets%3A%5B%7Blabel%3A%27Alumnos%27%2Cdata%3A%5B10%2C5%2C3%2C2%5D%2CbackgroundColor%3A%27%237bafd4%27%7D%5D%7D%7D"
            className="img-fluid"
            alt="Grafico de barras deportes"
          />
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Grafico Circular</h5>
          <img
            src="https://quickchart.io/chart?c=%7Btype%3A%27pie%27%2Cdata%3A%7Blabels%3A%5B%27Futbol%27%2C%27Baloncesto%27%2C%27Tenis%27%2C%27Natacion%27%5D%2Cdatasets%3A%5B%7Bdata%3A%5B10%2C5%2C3%2C2%5D%2CbackgroundColor%3A%5B%27%237bafd4%27%2C%27%23e07b5a%27%2C%27%2390c97a%27%2C%27%23f0c040%27%5D%7D%5D%7D%7D"
            className="img-fluid"
            alt="Grafico circular deportes"
          />
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Conclusion</h5>
          <p>
            La mitad de los estudiantes (50%) prefieren el futbol, por lo que es
            el deporte mas elegido en la encuesta.
          </p>
        </div>
      </div>

      <h1 className="mb-4 mt-5">Ejercicio 3: Estaturas en el Aula</h1>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Datos</h5>
          <p>150, 160, 155, 150, 165, 150, 155, 170, 160, 155</p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">a) Calculos</h5>
          <p>
            <strong>Media:</strong> 1570 / 10 = <strong>157 cm</strong>
          </p>
          <p>
            <strong>Mediana:</strong> 150, 150, 150, 155, 155, 155, 160, 160,
            165, 170
          </p>
          <p>
            Promedio del 5to y 6to valor: (155 + 155) / 2 ={" "}
            <strong>155 cm</strong>
          </p>
          <p>
            <strong>Moda:</strong> 150 cm (3 veces) y 155 cm (3 veces) ={" "}
            <strong>bimodal</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">b) Grafico</h5>
          <img
            src="https://quickchart.io/chart?c=%7Btype%3A%27bar%27%2Cdata%3A%7Blabels%3A%5B%27150cm%27%2C%27155cm%27%2C%27160cm%27%2C%27165cm%27%2C%27170cm%27%5D%2Cdatasets%3A%5B%7Blabel%3A%27Cantidad%27%2Cdata%3A%5B3%2C3%2C2%2C1%2C1%5D%2CbackgroundColor%3A%27%237bafd4%27%7D%5D%7D%7D"
            className="img-fluid"
            alt="Grafico estaturas"
          />
        </div>
      </div>

      <h1 className="mb-4 mt-5">Ejercicio 4: Temperaturas Maximas</h1>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Datos</h5>
          <p>22°C, 24°C, 22°C, 26°C, 25°C, 22°C, 21°C</p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">1. Media, Mediana y Moda</h5>
          <p>
            <strong>Media:</strong> 162 / 7 = <strong>23,14°C</strong>
          </p>
          <p>
            <strong>Mediana:</strong> 21, 22, 22, 22, 24, 25, 26 — el del medio
            es <strong>22°C</strong>
          </p>
          <p>
            <strong>Moda:</strong> el que mas se repite es <strong>22°C</strong>
          </p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">2. Grafico de Barras</h5>
          <img
            src="https://quickchart.io/chart?c=%7Btype%3A%27bar%27%2Cdata%3A%7Blabels%3A%5B%27Dia1%27%2C%27Dia2%27%2C%27Dia3%27%2C%27Dia4%27%2C%27Dia5%27%2C%27Dia6%27%2C%27Dia7%27%5D%2Cdatasets%3A%5B%7Blabel%3A%27Temperatura%27%2Cdata%3A%5B22%2C24%2C22%2C26%2C25%2C22%2C21%5D%2CbackgroundColor%3A%27%23e07b5a%27%7D%5D%7D%7D"
            className="img-fluid"
            alt="Grafico temperaturas"
          />
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Resultados finales</h5>
          <p>
            <strong>Ejercicio 3</strong>
          </p>
          <p>Media: 157 cm — Mediana: 155 cm — Moda: 150 cm y 155 cm</p>
          <br />
          <p>
            <strong>Ejercicio 4</strong>
          </p>
          <p>Media: 23,14°C — Mediana: 22°C — Moda: 22°C</p>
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

export default Tema1;
