import { useParams, Link } from "react-router";
import PokemonNotFound from "./PokemonNotFound";
import { MAX_POKEMON_ID, POKEMONS_PER_PAGE } from "../Constants";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

export default function PokemonDetail() {
  const { id } = useParams();

  const pokemonId: number = Number(id);
  const isValid: boolean =
    Number.isInteger(pokemonId) &&
    pokemonId >= 1 &&
    pokemonId <= MAX_POKEMON_ID;

  if (!isValid) return <PokemonNotFound />;

  return (
    <>
      <Button
        component={Link}
        to={`/?page=${Math.ceil(pokemonId / POKEMONS_PER_PAGE)}`}
        color="inherit"
        size="small"
      >
        Go Back
      </Button>
      <Typography variant="h1" component="h1">
        Pokemon #{pokemonId}
      </Typography>
    </>
  );
}
