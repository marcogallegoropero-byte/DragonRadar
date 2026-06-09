import { useState } from 'react';

function CharacterCard({ character }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border-2 border-green-700 rounded-xl mb-3 overflow-hidden">
      <div
        className="flex items-center justify-between px-4 py-3 bg-green-50 cursor-pointer hover:bg-green-100 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <span className="font-semibold text-sm text-green-500">{character.name}</span>
        <div className="flex items-center gap-3">
          <span className="text-green-500 text-sm">{character.ki}</span>
          <span className="text-green-500 text-xs">{expanded ? '∧' : '∨'}</span>
        </div>
      </div>

      {expanded && (
        <div className="bg-green-800 p-4">
          <p className="text-green-200 text-sm">{character.description}</p>
        </div>
      )}
    </div>
  );
}

export default CharacterCard;