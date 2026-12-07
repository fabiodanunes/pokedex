import { Link } from "react-router";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Chip from "@mui/material/Chip";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";
import type { Pokemon } from "../interfaces/Pokemon";

const TYPE_COLORS: Record<string, string> = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};

export default function PokemonCard({ image, name, id, types }: Pokemon) {
  return (
    <Link
      to={`/pokemons/${id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <Paper sx={{ p: 2, textAlign: "center" }}>
        {image !== null ? (
          <Box
            component="img"
            src={image}
            alt={name}
            loading="lazy"
            sx={{
              width: 120,
              height: 120,
              objectFit: "contain",
            }}
          />
        ) : (
          <QuestionMarkIcon
            titleAccess={`${name} has no image`}
            sx={{ width: 120, height: 120 }}
          />
        )}
        <Typography
          variant="h6"
          component="h2"
          sx={{ textTransform: "capitalize" }}
        >
          {name}
        </Typography>
        <Typography>#{id}</Typography>
        <Stack
          direction="row"
          spacing={1}
          sx={{
            mt: 1,
            justifyContent: "center",
          }}
        >
          {types.map((type) => {
            const bg = TYPE_COLORS[type] ?? "#616161";

            return (
              <Chip
                key={type}
                label={type}
                size="small"
                sx={{
                  textTransform: "capitalize",
                  bgcolor: bg,
                  color: (theme) => theme.palette.getContrastText(bg),
                }}
              />
            );
          })}
        </Stack>
      </Paper>
    </Link>
  );
}
