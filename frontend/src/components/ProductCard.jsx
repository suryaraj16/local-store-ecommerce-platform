const ProductCard = ({ product, addToCart }) => {

  return (

    <div className="product-card">

      <img src={product.image} alt={product.name} />

      <h2>{product.name}</h2>

      <p>{product.description}</p>

      <h3>₹ {product.price}</h3>

      <button onClick={() => addToCart(product)}>
        Add To Cart
      </button>

    </div>
  );
};

export default ProductCard;