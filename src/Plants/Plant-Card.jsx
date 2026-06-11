import PLANTS from "../data";

export default function PlantCard({ plant, addToCart }) {
  return (
    <div className="card">
      <h3>{plant.name}</h3>
      <p className="pic">{plant.image}</p>
      <button onClick={() => addToCart(plant)}>Add To Cart</button>
    </div>
  );
}
