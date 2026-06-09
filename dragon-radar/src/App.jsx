import { useState, useEffect } from 'react';
import { getAllCharacters } from './services/api';

function App() {
  const [allCharacters, setAllCharacters] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getAllCharacters();
        setAllCharacters(data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  return (
    <div className="min-h-screen bg-green-950 flex items-center justify-center">
      <h1 className="text-green-400 text-2xl font-black">
        {allCharacters.length} Characters loaded
      </h1>
    </div>
  );
}

export default App;