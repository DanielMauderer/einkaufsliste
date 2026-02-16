// Uncomment this line to use CSS modules
// import styles from './app.module.css';

import { ItemDto } from '@org/dto';

export function App() {
  // Example: Frontend can now use the shared DTO
  const exampleData: ItemDto = {
    id: '1',
    name: 'Item 1',
    quantity: 1,
    unit: 'pcs',
  };

  return (
    <div>
      <h1>Hello World</h1>
      <p>{exampleData.name}</p>
      <p>{exampleData.quantity}</p>
      <p>{exampleData.unit}</p>
    </div>
  );
}

export default App;
