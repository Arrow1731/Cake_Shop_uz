import React from "react";
import { NavLink } from "react-router-dom";

function Navigation() {
  return (
    <div className="bg-[#f7bf9f]">
      <nav className="container py-[20px] flex justify-between items-center">

        <NavLink exact to="/" activeClassName="active">
          Logo
        </NavLink>
        <span className="flex gap-[40px] items-center">
          <NavLink className='font-lato font-bold text-[#424551]' to="/Cakes" activeClassName="active">
            Cakes
          </NavLink>
          <NavLink className='font-lato font-bold text-[#424551]' to="/about" activeClassName="active">
            About Us
          </NavLink>
          <NavLink className='font-lato font-bold text-[#424551]' to="/contact" activeClassName="active">
            Contact
          </NavLink>
          {/* <NavLink className='font-lato font-bold text-[#424551]' to="/contact" activeClassName="active">
            Contact
          </NavLink> */}
        </span>

        <NavLink className='font-lato font-bold text-[#424551]' to="/login" activeClassName="active">
          Log in / Register
        </NavLink>
      </nav>
    </div>
  );
}

export default Navigation;