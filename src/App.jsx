import { useEffect, useState } from 'react';
import ItemList from './components/ItemList.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import AddItemForm from './components/AddItemForm.jsx';

// The API base is /api/items (mocked in tests and in dev via src/mocks).
const API_URL = `${window.location.origin}/api/items`;

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selected, setSelected] = useState(null);

  // Fetch all items once when the page loads
  useEffect(() => {
    let cancelled = false;

    async function loadItems() {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error('bad status');
        const data = await res.json();
        if (!cancelled) setItems(data);
      } catch (e) {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadItems();
    return () => {
      cancelled = true;
    };
  }, []);

  // POST a new item, then add the created item to the list
  async function addItem(name) {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });
      if (!res.ok) return false;
      const created = await res.json();
      setItems((prev) => [...prev, created]);
      return true;
    } catch (e) {
      return false;
    }
  }

  return (
    <div>
      <h1>Items</h1>

      {loading && <p role="status">Loading...</p>}

      {error && <p role="alert">Failed to load items.</p>}

      {!loading && !error && (
        <>
          {selected ? (
            <ItemDetail item={selected} onBack={() => setSelected(null)} />
          ) : (
            <ItemList items={items} onSelect={setSelected} />
          )}
          <AddItemForm onAdd={addItem} />
        </>
      )}
    </div>
  );
}