import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";

const Home = ({
    addToCart,
    goToCart,
    goToLogin,
}) => {

    const products = [
        {
            _id: 1,
            title: "Wireless Mouse",
            description: "Gaming Mouse",
            price: 999,
            image: "https://images.unsplash.com/photo-1527814050087-3793815479db",
        },

        {
            _id: 2,
            title: "Keyboard",
            description: "Mechanical Keyboard",
            price: 1999,
            image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae",
        },

        {
            _id: 3,
            title: "Headphones",
            description: "Wireless Headphones",
            price: 2999,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
        },
    ];

    return (
        <div>

            <Navbar
                goToCart={goToCart}
                goToLogin={goToLogin}
            />

            <h1 className="title">
                Products
            </h1>

            <div className="products-container">

                {
                    products.map((product) => (
                        <ProductCard
                            key={product._id}
                            product={product}
                            addToCart={addToCart}
                        />
                    ))
                }

            </div>

        </div>
    );
};

export default Home;