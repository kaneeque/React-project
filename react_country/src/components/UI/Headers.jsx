import { NavLink, useLocation } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { useEffect, useState } from "react";


export const Headers = () => { 
  const [show, setShow] = useState(false);
   const location = useLocation(); 

  useEffect(() => {
    setShow(false); // Close menu on route change
  }, [location]);

  const handleButtontoggle = () => {
   return setShow(!show);
  };

  return ( <header>
    <div className="container">
    <div className="grid navbar-grid">
      <div className="Logo">
        <NavLink to="/">
        <h1>Atlas</h1>
        </NavLink>
      </div>
      <nav className={show ? "menu-mobile" : "menu-web"}>
        <ul>
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/country">Country</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
        </ul>
      </nav>
      <div className="ham-menu">
        <button onClick={handleButtontoggle}><GiHamburgerMenu/></button>
      </div>
    </div>
    </div>
  </header>
  );
};