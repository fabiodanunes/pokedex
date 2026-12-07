import { useParams, useNavigate } from "react-router";
import PokemonNotFound from "./PokemonNotFound";
import { MAX_POKEMON_ID, POKEMONS_PER_PAGE } from "../Constants";

export default function PokemonDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const pokemonId: number = Number(id);
  const isValid: boolean =
    Number.isInteger(pokemonId) &&
    pokemonId >= 1 &&
    pokemonId <= MAX_POKEMON_ID;

  if (!isValid) return <PokemonNotFound />;

  return (
    <>
      <button
        onClick={() =>
          navigate(`/?page=${Math.ceil(pokemonId / POKEMONS_PER_PAGE)}`)
        }
      >
        Go Back
      </button>
      <h1>Pokemon #{pokemonId}</h1>
    </>
  );
}
