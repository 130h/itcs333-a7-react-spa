import { useState } from 'react';

// Add form: blocks an empty name, otherwise calls onAdd(name).
export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    // Validation: name must not be empty
    if (name.trim() === '') {
      setMessage('Name is required.');
      return;
    }

    setMessage('');
    setSaving(true);
    const ok = await onAdd(name.trim());
    setSaving(false);

    if (ok) {
      setName('');
    } else {
      setMessage('Could not add the item. Try again.');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="item-name">Name</label>
      <input
        id="item-name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit" disabled={saving}>
        Add item
      </button>
      {message && <p role="alert">{message}</p>}
    </form>
  );
}