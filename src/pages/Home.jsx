import { useState } from "react";
import RestaurantCard from "../components/RestaurantCard";
import foodData from "../data/foodData";

function Home({ addToCart }) {
  const [search, setSearch] = useState("");

  const filteredFood = foodData.filter((item) =>
    item.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="search-box">
        <input
          type="text"
          placeholder="Search food..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>

      <div className="container">
        {filteredFood.map((item) => (
          <RestaurantCard
            key={item.id}
            {...item}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;