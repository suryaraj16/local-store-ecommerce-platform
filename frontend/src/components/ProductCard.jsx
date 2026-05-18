const ProductCard = ({ product, addToCart }) => {

    return (
        <div className="card">

            <img
                src={product.image}
                alt={product.title}
                className="product-image"
            />

            <h2>{product.title}</h2>

            <p>{product.description}</p>

            <h3>₹ {product.price}</h3>

            <button
                className="cart-btn"
                onClick={() => addToCart(product)}
            >
                Add To Cart
            </button>

        </div>
    );
};

export default ProductCard;