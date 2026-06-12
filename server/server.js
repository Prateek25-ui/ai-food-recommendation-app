import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Food Delivery API Running");
});

app.get("/api/restaurants", (req, res) => {
  res.json([
    {
      id: 1,
      name: "Cheese Burger",
      cuisine: "Fast Food",
      rating: 4.8,
      price: 199,
    },
    {
      id: 2,
      name: "Pepperoni Pizza",
      cuisine: "Italian",
      rating: 4.7,
      price: 399,
    },
    {
      id: 3,
      name: "Chicken Biryani",
      cuisine: "Indian",
      rating: 4.9,
      price: 299,
    },
  ]);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});