import { NavLink } from "react-router-dom";

function Header() {
  return (
    <div>
      <h1>Header</h1>
      <NavLink to="/">Home </NavLink>
      <NavLink to="/about"> About</NavLink>
      <NavLink to="/products"> Products</NavLink>
      <NavLink to="/search"> Search</NavLink>
      <NavLink to="/login"> Login</NavLink>
      <hr />
    </div>
  );
}

export default Header;
