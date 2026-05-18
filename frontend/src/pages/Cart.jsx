const Cart = ({
    cartItems,
    removeFromCart,
    goToHome,
}) => {

    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <div className="cart-page">

            <button
                className="cart-btn"
                onClick={goToHome}
            >
                Back To Home
            </button>

            <h1 className="title">
                Shopping Cart
            </h1>

            <div className="cart-container">

                {
                    cartItems.length === 0 ? (
                        <h2>Cart is Empty</h2>
                    ) : (
                        cartItems.map((item) => (
                            <div className="cart-card" key={item._id}>

                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="cart-image"
                                />

                                <div>

                                    <h2>{item.title}</h2>

                                    <p>Price: ₹ {item.price}</p>

                                    <p>Quantity: {item.quantity}</p>

                                    <button
                                        className="remove-btn"
                                        onClick={() =>
                                            removeFromCart(item._id)
                                        }
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>
                        ))
                    )
                }

            </div>

            <h2 className="total">
                Total: ₹ {totalPrice}
            </h2>

        </div>
    );
};

export default Cart;