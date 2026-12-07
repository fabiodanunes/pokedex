import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import { useSearchParams } from "react-router";
import Pagination from "@mui/material/Pagination";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import PokemonGrid from "../components/PokemonGrid";
import type { GridContent } from "../interfaces/GridContent";
import { getPokemonsFromAPI } from "../PokeAPI";
import { POKEMONS_PER_PAGE, MAX_POKEMON_ID } from "../Constants";

export default function Home() {
  const [gridContent, setGridContent] = useState<GridContent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState<number>(0);
  const [searchParams, setSearchParams] = useSearchParams();

  const parsed = Number(searchParams.get("page"));
  const page =
    Number.isInteger(parsed) &&
    parsed >= 1 &&
    parsed <= Math.ceil(MAX_POKEMON_ID / POKEMONS_PER_PAGE)
      ? parsed
      : 1;

  const startIndex: number = POKEMONS_PER_PAGE * (page - 1);
  const lastPage: number = Math.ceil(
    (gridContent?.totalPokemons ?? 0) / POKEMONS_PER_PAGE,
  );

  useEffect(() => {
    let cancelled = false;

    getPokemonsFromAPI(POKEMONS_PER_PAGE, startIndex)
      .then((content) => {
        if (!cancelled) setGridContent(content);
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [startIndex, attempt]);

  const handlePageChange = (_: ChangeEvent<unknown>, newPage: number) => {
    if (newPage === page) return;

    setLoading(true);
    setSearchParams({ page: String(newPage) });
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setAttempt(attempt + 1);
  };

  return error ? (
    <Alert
      severity="error"
      action={
        <Button color="inherit" size="small" onClick={handleRetry}>
          Retry
        </Button>
      }
    >
      {error}
    </Alert>
  ) : (
    <>
      <PokemonGrid
        pokemons={gridContent?.slicedPokedex ?? []}
        loading={loading}
        pokemonsPerPage={POKEMONS_PER_PAGE}
      />
      <Pagination
        count={lastPage}
        page={page}
        onChange={handlePageChange}
        showFirstButton
        showLastButton
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 3,
        }}
      />
    </>
  );
}
