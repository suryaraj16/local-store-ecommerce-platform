const Cart = ({ cartItems, removeFromCart, goToHome }) => {

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (

    <div className="cart-container">

      <button
        onClick={goToHome}
        style={{
          padding: "10px 20px",
          marginBottom: "20px",
          cursor: "pointer",
          border: "none",
          borderRadius: "10px",
          fontWeight: "bold",
        }}
      >
        Back To Home
      </button>

      <h1 className="cart-title">Cart Items</h1>

      {

        cartItems.length === 0 ? (

          <h2>Your Cart is Empty</h2>

        ) : (

          <>
          
            {

              cartItems.map((item) => (

                <div className="cart-item" key={item._id}>

                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "200px",
                      height: "150px",
                      objectFit: "cover",
                      borderRadius: "10px",
                      marginBottom: "15px",
                    }}
                  />

                  <h2>{item.name}</h2>

                  <p>Price: ₹ {item.price}</p>

                  <p>Quantity: {item.quantity}</p>

                  <p>
                    Total: ₹ {item.price * item.quantity}
                  </p>

                  <button
                    onClick={() => removeFromCart(item._id)}
                  >
                    Remove
                  </button>

                </div>

              ))

            }

            <h1
              style={{
                marginTop: "30px",
                textAlign: "center",
                color: "#38bdf8",
              }}
            >
              Grand Total: ₹ {totalPrice}
            </h1>

          </>

        )

      }

    </div>
  );
};

export default Cart;