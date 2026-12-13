import { NavLink } from "react-router";
import { useAuth } from "../auth";
function Navbar() {
  const { user, logout } = useAuth();
   return(
      <nav>
       {user?(
       <>
       <span>שלום {user.name}</span>
            <NavLink to="/movies">Movies</NavLink>
       <button  onClick={logout}>logout</button>
       </>
       
      ) :(
        <>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/login">Login</NavLink>
      </>
     ) }
     
    </nav>
   )
}

export default Navbar;