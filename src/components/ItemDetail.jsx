
// Shows the details of the selected item (detail view).
export default function ItemDetail({ item, onBack }) {
  return (
    <section>
      <h2>{item.name}</h2>
      <p>Price: ${item.price}</p>
      <button type="button" onClick={onBack}>
        Back to list
      </button>
    </section>
  );
}