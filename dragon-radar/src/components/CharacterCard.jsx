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
        <div className="bg-green-800">
          <div className="w-full flex items-center justify-center p-4" 
               style={{ background: 'radial-gradient(circle, #14532d 0%, #052e16 60%, #000 100%)',
                        minHeight: '280px',
                      }}
          >
            <img
                src={character.image}
                alt={character.name}
                className="max-h-64 w-auto object-contain"
                onError={(e) => { e.target.src = 'https://placehold.co/300x200?text=No+image'; }}
             />
          </div>
          <div className="flex justify-between px-4 py-2 bg-black/20 text-green-400 font-bold text-sm">
            <span>{character.name}</span>
            <span>{character.ki}</span>
          </div>
          <p className="px-4 py-3 text-green-200 text-sm leading-relaxed">{character.description}</p>
        </div>
      )}
    </div>
  );
}

export default CharacterCard;