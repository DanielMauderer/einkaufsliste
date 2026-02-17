// Uncomment this line to use CSS modules
// import styles from './app.module.css';

import { useState, useRef, useEffect } from 'react';
import { useShoppingList } from '../services/shopping-list.service';

export function App() {
  const { items, isLoading, error, addItem, deleteItem, toggleItemBought } =
    useShoppingList();

  const [newItemName, setNewItemName] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const handleFocusOut = () => {
      setTimeout(() => {
        if (document.activeElement !== inputRef.current) {
          inputRef.current?.focus();
        }
      }, 0);
    };

    document.addEventListener('focusout', handleFocusOut);
    
    return () => {
      document.removeEventListener('focusout', handleFocusOut);
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-4 border border-gray-300 rounded-md w-3/4 h-3/4 bg-gray-100 p-4">
      <h1 className="text-2xl font-bold">Einkaufsliste</h1>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      
      {isLoading && <p className="text-gray-500">Loading...</p>}
      
      <div className="flex flex-col items-center flex-grow-1 overflow-y-auto w-full p-4 border bg-white rounded-md border-white shadow-md">
        {items.map((item) => (
          <div key={item.id} className="flex flex-row items-center gap-2 w-full hover:bg-gray-100 rounded-md p-2" onClick={() => toggleItemBought(item.id)}>
            <input
              className="w-4 h-4"
              type="checkbox"
              checked={item.bought}
            />

            <p className="text-lg font-bold flex flex-grow-1 wrap-anywhere">{item.name}</p>
            <button
              className="bg-red-500 text-white rounded-md p-1"
              onClick={(e) => {
                e.stopPropagation();
                deleteItem(item.id);
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                />
              </svg>
            </button>
          </div>
        ))}
      </div>
      <div className="flex flex-row items-center gap-2">
        <input
          ref={inputRef}
          className="border border-gray-300 rounded-md p-2 bg-white"
          type="text"
          value={newItemName}
          onChange={(e) => setNewItemName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              addItem(newItemName);
              setNewItemName('');
            }
          }}
        />

        <button
          className="bg-blue-500 text-white rounded-md p-2"
          onClick={async () => {
            try {
              await addItem(newItemName);
              setNewItemName('');
            } catch (err) {
              // Error already handled in the service
            }
          }}
        >
          Add Item
        </button>
      </div>
    </div>
  );
}

export default App;
