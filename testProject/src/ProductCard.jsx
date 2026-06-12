import { useState } from "react";
import styles from './Card.module.css';

const ProductCard = ({ product }) => {
  const [price, setPrice] = useState(product.price);
  const [isWishlist, setWishlist] = useState(false);
  const [msg, setMsg] = useState("");

  const applyDiscountHandler = (discPerc) => {
    const discAmnt = price * discPerc / 100;
    const finalAmt = price - discAmnt;
    setPrice(Math.round(finalAmt));
    setMsg("Discount will be applied at checkout");
  };

  const toggleWishList = () => {
    setWishlist(prev => !prev);
    isWishlist
      ? setMsg("Removed from Wishlist")
      : setMsg("Added to Wishlist");
  };

  const ooStckMsg = (
    <p style={{ color: "red", fontSize: "25px" }}>
      Out of Stock
    </p>
  );

  let ratingDisplay = "";
  if (product.rating === 1) ratingDisplay = "⭐☆☆☆☆";
  else if (product.rating === 2) ratingDisplay = "⭐⭐☆☆☆";
  else if (product.rating === 3) ratingDisplay = "⭐⭐⭐☆☆";
  else if (product.rating === 4) ratingDisplay = "⭐⭐⭐⭐☆";
  else if (product.rating === 5) ratingDisplay = "⭐⭐⭐⭐⭐";

  return (
    <div className="card">
      <img src={product.imgSrc} alt="product" width="150" height="150" />
      <h2>{product.name}</h2>
      <p>₹{price}/-</p>
      <p>{ratingDisplay}</p>

      <button onClick={() => applyDiscountHandler(product.discount)}>
        Claim {product.discount}% Discount
      </button>

      <button onClick={toggleWishList}>
        {isWishlist ? "❤️" : "🤍"}
      </button>

      <button>Add to Cart</button>

      <p className={styles.text}>{msg}</p>
    </div>
  );
};

export default ProductCard;