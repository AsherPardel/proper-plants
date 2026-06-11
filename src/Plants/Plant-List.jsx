import PlantCard from "./Plant-Card";

export default function PlantList({ plants, addToCart }) {
  return (
    <div>
      <h2>Plants you can smoke</h2>
      <ul className="list">
        {plants.map((plant) => (
          <PlantCard key={plant.id} plant={plant} addToCart={addToCart} />
        ))}
      </ul>
    </div>
  );
}
