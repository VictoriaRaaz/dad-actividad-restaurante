import logo from "../../assets/logo.png";

import './Header.css';

import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header-container">
      <nav>
        <ul className="header-menu">
          <Link to="/" className="logo-container">
            <li><img src={logo} alt="logo"></img></li>
          </Link>
          <div className="dropdown">
            <button className="dropbtn">
              Categories
            </button>
            <div className="dropdown-content">
              <Link to="/pork">Pork</Link>
              <Link to="/seafood">Seafood</Link>
            </div>
          </div>
        </ul>
      </nav>

    </header>
  );
};

export default Header;