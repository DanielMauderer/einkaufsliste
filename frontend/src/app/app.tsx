// Uncomment this line to use CSS modules
// import styles from './app.module.css';

import { WelcomeDto } from '@org/dto';

export function App() {
  // Example: Frontend can now use the shared DTO
  const exampleData: WelcomeDto = {
    message: 'Frontend using shared DTO!',
    timestamp: new Date(),
  };

  return (
    <div>
      <h1>Hello World</h1>
      <p>{exampleData.message}</p>
    </div>
  );
}

export default App;
