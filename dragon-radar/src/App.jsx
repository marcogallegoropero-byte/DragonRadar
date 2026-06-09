import { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import SearchForm from './components/SearchForm';
import CharacterList from './components/CharacterList';
import { getAllCharacters, filterCharacters, parseKi } from './services/api';

function App() {
  const [allCharacters, setAllCharacters] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const loadCharacters = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getAllCharacters();
        setAllCharacters(data);
        toast.success(`${data.length} characters loaded`);
      } catch (err) {
        setError('Failed to load characters. Check your connection.');
        toast.error('Could not connect to the API');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadCharacters();
  }, []);

  const handleSearch = ({ name, kiFrom, kiTo }) => {
    const filtered = filterCharacters(allCharacters, { name, kiFrom, kiTo });
    const sorted = [...filtered].sort((a, b) => parseKi(a.ki) - parseKi(b.ki));
    setResults(sorted);
    setSearched(true);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-lg mx-auto min-h-screen font-sans bg-green-950">
        <div className="bg-green-800 p-6 text-center border-b-4 border-green-500">
          <h1 className="text-3xl font-black text-green-400 tracking-widest uppercase">Dragon Radar</h1>
        </div>
        <Toaster position="top-center" />
        {error && <p className="text-red-500 text-center p-4">{error}</p>}
        {loading && <p className="text-gray-400 text-center p-10">Loading characters...</p>}
        {!loading && !error && (
          <>
            <SearchForm onSearch={handleSearch} loading={loading} />
            <CharacterList characters={results} searched={searched} />
          </>
        )}
      </div>
    </div>
  );
}

export default App;