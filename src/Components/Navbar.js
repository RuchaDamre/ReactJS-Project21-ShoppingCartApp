import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
    const cart = useSelector((state) => state.cart);
    return (
        <nav>
            <NavLink to={'/'} id="logo">Shopping App</NavLink>
            <div>
                <NavLink to={'/'} className='link'>Home</NavLink>
                <NavLink to={'/cart'} className='link'>Cart({cart.length})</NavLink>
            </div>
        </nav>
    )
}

export default Navbar;