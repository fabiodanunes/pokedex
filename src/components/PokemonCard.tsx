import { Link } from "react-router";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Chip from "@mui/material/Chip";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";
import type { Pokemon } from "../interfaces/Pokemon";
import { TYPE_COLORS } from "../Constants";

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
