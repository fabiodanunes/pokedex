import { useParams, useNavigate } from "react-router";
import PokemonNotFound from "./PokemonNotFound";

const MAX_POKEMON_ID: number = 1025;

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
      <button onClick={() => navigate(-1)}>Back</button>
      <h1>Pokemon #{pokemonId}</h1>
    </>
  );
}
