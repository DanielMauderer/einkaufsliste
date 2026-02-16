// Uncomment this line to use CSS modules
// import styles from './app.module.css';

import { ItemDto, AddItemDto, UpdateItemDto } from '@org/dto';
import { useEffect, useState } from 'react';

export function App() {
  // Example: Frontend can now use the shared DTO
  const [items, setItems] = useState<ItemDto[]>([]);

  const [newItemName, setNewItemName] = useState('');

  useEffect(() => {
    fetch('/items')
      .then(response => response.json() as Promise<ItemDto[]>)
      .then(data => {
        setItems(data);
      });
  }, []);

  return (
    <div>
      <h1>Hello World</h1>
      {items.map(item => (
        <div key={item.id}>
          <p>{item.name}</p>
          <p>{item.bought}</p>
        </div>
      ))}
      <input type="text" value={newItemName} onChange={e => setNewItemName(e.target.value)} />

      <button onClick={() => {
        fetch('/items', {
          method: 'POST',
          body: JSON.stringify({ name: newItemName } satisfies AddItemDto),
        });
      }}>Add Item</button>
    </div>
  );
}

export default App;
