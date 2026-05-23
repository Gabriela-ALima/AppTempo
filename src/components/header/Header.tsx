import {
  Link,
  useLocation,
} from "react-router-dom";

import "./Header.css";

function Header() {

  const location =
    useLocation();

  const estaNaHome =
    location.pathname === "/";

  return (

    <header className="header">

      <Link
        to="/"
        className="logo"
      >
        🌤️ AppTempo
      </Link>

      <nav className="nav-links">

        {
          !estaNaHome && (
            <Link
              to="/"
              className="nav-botao"
            >
              Home
            </Link>
          )
        }

        <Link
          to="/settings"
          className="nav-botao"
        >
          Settings
        </Link>

        <Link
          to="/list"
          className="nav-botao"
        >
          List
        </Link>

        <Link
          to="/detail"
          className="nav-botao"
        >
          Detail
        </Link>

      </nav>

    </header>
  );
}

export default Header;