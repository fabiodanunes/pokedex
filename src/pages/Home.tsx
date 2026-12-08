import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import { useSearchParams } from "react-router";
import Pagination from "@mui/material/Pagination";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import PokemonGrid from "../components/PokemonGrid";
import type { GridContent } from "../interfaces/GridContent";
import { getPokemonsFromAPI } from "../PokeAPI";
import { POKEMONS_PER_PAGE, LAST_PAGE } from "../Constants";

interface RequestResult {
  key: string;
  content?: GridContent;
  error?: string;
}

export default function Home() {
  const [requestResult, setRequestResult] = useState<RequestResult | null>(
    null,
  );
  const [attempt, setAttempt] = useState<number>(0);
  const [searchParams, setSearchParams] = useSearchParams();

  const parsed: number = Number(searchParams.get("page"));
  const page: number =
    Number.isInteger(parsed) && parsed >= 1 && parsed <= LAST_PAGE ? parsed : 1;

  const startIndex: number = POKEMONS_PER_PAGE * (page - 1);
  const requestKey: string = `${startIndex}:${attempt}`;

  useEffect(() => {
    let cancelled: boolean = false;

    getPokemonsFromAPI(POKEMONS_PER_PAGE, startIndex)
      .then((content) => {
        if (!cancelled) setRequestResult({ key: requestKey, content });
      })
      .catch((err: Error) => {
        if (!cancelled)
          setRequestResult({ key: requestKey, error: err.message });
      });

    return () => {
      cancelled = true;
    };
  }, [startIndex, requestKey]);

  const isCurrentRequest = requestResult?.key === requestKey;
  const loading = !isCurrentRequest;
  const error = isCurrentRequest ? requestResult.error : null;
  const gridContent = isCurrentRequest ? requestResult.content : null;

  const handlePageChange = (_: ChangeEvent<unknown>, newPage: number) => {
    if (newPage === page) return;

    setSearchParams({ page: String(newPage) });
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  const handleRetry = () => {
    setAttempt((currentAttempt) => currentAttempt + 1);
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
        count={LAST_PAGE}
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
