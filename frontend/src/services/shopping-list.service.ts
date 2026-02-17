import { ItemDto, AddItemDto, UpdateItemDto } from '@org/dto';
import { useState, useEffect, useCallback } from 'react';

interface ShoppingListStore {
  items: ItemDto[];
  isLoading: boolean;
  error: string | null;
  fetchItems: () => Promise<void>;
  addItem: (name: string) => Promise<void>;
  deleteItem: (id: string) => Promise<void>;
  toggleItemBought: (id: string) => Promise<void>;
}

export function useShoppingList(): ShoppingListStore {
  const [items, setItems] = useState<ItemDto[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchItems = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await fetch('/items');
      if (!response.ok) {
        throw new Error('Failed to fetch items');
      }
      const data = (await response.json()) as ItemDto[];
      setItems(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error fetching items:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addItem = useCallback(async (name: string) => {
    if (name.trim() === '') {
      return;
    }

    try {
      setError(null);
      const response = await fetch('/items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name } satisfies AddItemDto),
      });

      if (!response.ok) {
        throw new Error('Failed to add item');
      }

      const newItem = (await response.json()) as ItemDto;
      setItems((prevItems) => [...prevItems, newItem]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error adding item:', err);
    }
  }, []);

  const deleteItem = useCallback(async (id: string) => {
    try {
      setError(null);
      const response = await fetch(`/items/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete item');
      }

      const data = (await response.json()) as { success: boolean };
      if (data.success) {
        setItems((prevItems) => prevItems.filter((item) => item.id !== id));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error deleting item:', err);
    }
  }, []);

  const toggleItemBought = useCallback(
    async (id: string) => {
      const item = items.find((i) => i.id === id);
      if (!item) return;

      try {
        setError(null);
        const response = await fetch(`/items/${id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            bought: !item.bought,
          } satisfies UpdateItemDto),
        });

        if (!response.ok) {
          throw new Error('Failed to update item');
        }

        const updatedItem = (await response.json()) as ItemDto;
        setItems((prevItems) =>
          prevItems.map((item) =>
            item.id === updatedItem.id ? updatedItem : item
          )
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error('Error updating item:', err);
      }
    },
    [items]
  );

  // Fetch items on mount
  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  return {
    items,
    isLoading,
    error,
    fetchItems,
    addItem,
    deleteItem,
    toggleItemBought,
  };
}
