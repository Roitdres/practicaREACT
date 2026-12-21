import { createContext } from 'react';
interface PokemonTipo{
    favorito: string;
  setFavorito: (nombre: string) => void;
}

export const PokemonContext = createContext<PokemonTipo>({
  favorito: '',
  setFavorito: () => {},
});