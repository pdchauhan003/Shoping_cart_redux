import React from "react";
import AddCart from "./AddCart";
import { Link } from "react-router-dom";
function Header() {
  return (
    <>
    <div >
      <header className="header">
        <div className="logo">MyShop</div>
        <nav className="nav">
          <li><Link to='/' style={{textDecoration:'none'}}>Home</Link></li>
        </nav>
            <AddCart/>
      </header>
      </div>
      
    </>
  );
}
export default Header;
