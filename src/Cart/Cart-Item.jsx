export default function CartCard(item) {
  return (
    <div className="card">
      <h2>{item.name}</h2>
      <p>{item.quantity}</p>
      <button>-</button>
      <p>$$$$</p>
      <button>+</button>
    </div>
  );
}
