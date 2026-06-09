import { useState } from 'react';
import { Search, Zap } from 'lucide-react';

const KI_OPTIONS = [
  { label: '0',             value: '0' },
  { label: '1.000',         value: '1000' },
  { label: '100.000.000',   value: '100000000' },
  { label: '1 Billion',     value: '1 billion' },
  { label: '1 Trillion',    value: '1 trillion' },
  { label: '1 Quadrillion', value: '1 quadrillion' },
  { label: '1 Quintillion', value: '1 quintillion' },
  { label: '1 Septillion',  value: '1 septillion' },
  { label: '12 Septillion', value: '12 septillion' },
  { label: '90 Septillion', value: '90 septillion' },
  { label: '700 Septillion', value: '700 septillion' },
  { label: '1000 Googolplex',  value: '1000 googolplex' },
];

function SearchForm({ onSearch, loading }) {
  const [name, setName] = useState('');
  const [kiFrom, setKiFrom] = useState('');
  const [kiTo, setKiTo] = useState('');

  // El botón estará deshabilitado si está cargando O si todos los campos están vacíos
  const isButtonDisabled = loading || (!name.trim() && !kiFrom && !kiTo);

  const handleSubmit = () => {
    if (isButtonDisabled) return;
    onSearch({ name: name.trim(), kiFrom, kiTo });
  };

  return (
    <div className="p-5">
      <p className="font-bold text-base mb-4 text-green-300">
        What Dragon Ball character are you looking for?
      </p>

      <label className="block text-sm text-green-700 mb-1">Search by name</label>
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-green-600 w-4 h-4" />
        <input
          className="w-full border-2 border-green-700 rounded-lg py-2 pl-9 pr-3 text-base focus:outline-none focus:border-green-500 bg-white text-black"
          type="text"
          placeholder="Vegeta"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        />
      </div>

      <label className="flex items-center gap-1 text-sm text-green-700 mb-1">
        <Zap className="w-3 h-3" /> Search by Ki
      </label>
      <div className="flex gap-3 mb-6">
        <select
          className="flex-1 border-2 border-green-700 rounded-lg py-2 px-3 text-sm"
          value={kiFrom}
          onChange={(e) => setKiFrom(e.target.value)}
        >
          <option value="" disabled hidden>From</option>
          <option value="0">0</option> {/* Opción para resetear a cero */}
          {KI_OPTIONS.slice(1).map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        <select
          className="flex-1 border-2 border-green-700 rounded-lg py-2 px-3 text-sm"
          value={kiTo}
          onChange={(e) => setKiTo(e.target.value)}
        >
          <option value="" disabled hidden>To</option>
          {KI_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      <button
        className="w-full py-3 bg-green-800 text-green-400 font-black tracking-widest uppercase rounded-xl text-base transition-all duration-150 ease-in-out cursor-pointer hover:bg-green-700 hover:scale-[0.99] hover:shadow-inner active:scale-[0.97] disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
        onClick={handleSubmit}
        disabled={isButtonDisabled}
      >
        {loading ? 'Scanning...' : 'Search'}
      </button>
    </div>
  );
}

export default SearchForm;