const Navbar = ({
    goToCart,
    goToLogin,
}) => {

    return (
        <nav className="navbar">

            <h2 className="logo">
                Local Store Platform
            </h2>

            <ul className="nav-links">

                <li>Home</li>

                <li onClick={goToCart}>
                    Cart
                </li>

                <li onClick={goToLogin}>
                    Login
                </li>

            </ul>

        </nav>
    );
};

export default Navbar;