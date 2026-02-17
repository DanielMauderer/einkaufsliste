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
        <div key={item.id} className="flex flex-row items-center gap-2">
          <p>{item.name}</p>
          <input type="checkbox" checked={item.bought} onChange={() => {
            fetch(`/items/${item.id}`, {
              method: 'PUT',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ bought: !item.bought } satisfies UpdateItemDto),
            }).then(response => response.json() as Promise<ItemDto>).then(data => {
              setItems(items.map(item => item.id === data.id ? data : item));
            });
          }} />
        </div>
      ))}
      <input type="text" value={newItemName} onChange={e => setNewItemName(e.target.value)} />

      <button onClick={() => {
        fetch('/items', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ name: newItemName } satisfies AddItemDto),
        });
      }}>Add Item</button>
    </div>
  );
}

export default App;
