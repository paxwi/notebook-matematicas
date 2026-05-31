import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand" to="/">
          Notebook Matematica
        </Link>
        <div className="navbar-nav">
          <Link className="nav-link" to="/">
            Inicio
          </Link>
          <Link className="nav-link" to="/tema1">
            Tema 1
          </Link>
          <Link className="nav-link" to="/tema2">
            Tema 2
          </Link>
          <Link className="nav-link" to="/tema3">
            Tema 3
          </Link>
          <Link className="nav-link" to="/tema4">
            Tema 4
          </Link>
          <Link className="nav-link" to="/referencias">
            Referencias
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
