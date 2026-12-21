import { useState, useEffect, useContext } from 'react';
import { PokemonContext } from './PokemonContext';

interface Pokemon {
  name: string;
  sprites: { front_default: string };
}


function BuscarPokemon() {
const [texto, setTexto] = useState('');
  const [busqueda, setBusqueda] = useState('1');
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [error, setError] = useState(false);
  const { setFavorito } = useContext(PokemonContext);
   const [fav2,serFav2] = useState('');


const buscarPokemon = async (termino: string) => {
      setPokemon(null);
      if(!busqueda) return;
      setError(false);
      setPokemon(null);
      const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${busqueda}`);
      if(!respuesta.ok) { setError(true);
       return;
      }
       const data: Pokemon = await respuesta.json();
       setPokemon(data);

    
   
  };

  useEffect(() => {
    buscarPokemon(busqueda)
  }, [busqueda]);

  return (

       
    <>
    <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value.toLowerCase())}
        placeholder="Nombre o ID..."
      />
      <button onClick={() => setBusqueda(texto)}>Buscar</button>
      {error && <p>Pokémon no encontrado</p>}
      {pokemon && (
      <div>
        <h3>{pokemon.name}</h3>
        <img src={pokemon.sprites.front_default} alt={pokemon.name} />
        <button onClick={() => setFavorito(pokemon.name)}>
          Guardar como favorito
        </button>
      </div>
    )}
    
      </>
      
  );
}

export default BuscarPokemon;