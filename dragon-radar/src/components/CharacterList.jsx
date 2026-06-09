import CharacterCard from './CharacterCard';

function CharacterList({ characters, searched }) {
  if (!searched) return null;

  if (characters.length === 0) {
    return (
      <div className="px-5 pb-5">
        <p className="text-green-700 text-center mt-5">No characters found.</p>
      </div>
    );
  }

  return (
    <div className="px-5 pb-5">
      <p className="font-bold mb-3 text-green-300">{characters.length} results found:</p>
      {characters.map((char) => (
        <CharacterCard key={char.id} character={char} />
      ))}
    </div>
  );
}

export default CharacterList;