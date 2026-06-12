import { toast } from "react-toastify";

function RestaurantCard({
  id,
  name,
  cuisine,
  rating,
  price,
  image,
  addToCart,
}) {
  const handleAdd = () => {
    addToCart({
      id,
      name,
      cuisine,
      rating,
      price,
      image,
    });

    toast.success(`${name} added to cart`);
  };

  return (
    <div className="card">
      <img
        src={image}
        alt={name}
        className="food-image"
      />

      <h3>{name}</h3>

      <p>{cuisine}</p>

      <p>⭐ {rating}</p>

      <p>₹{price}</p>

      <button onClick={handleAdd}>
        Add To Cart
      </button>
    </div>
  );
}

export default RestaurantCard;