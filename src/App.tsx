import { Routes, Route, Outlet } from "react-router";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Container from "@mui/material/Container";
import { theme } from "./theme";
import Header from "./components/Header";
import Home from "./pages/Home";
import PokemonDetail from "./pages/PokemonDetail";
import PokemonNotFound from "./pages/PokemonNotFound";

function Layout() {
  return (
    <>
      <Header />
      <Container sx={{ p: 3 }}>
        <Outlet />
      </Container>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="pokemons/:id" element={<PokemonDetail />} />
          <Route path="*" element={<PokemonNotFound />} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
}
