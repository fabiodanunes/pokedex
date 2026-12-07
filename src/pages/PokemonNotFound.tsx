import { Link } from "react-router";

export default function NotFound() {
  return (
    <>
      <h1>Pokemon Not Found</h1>
      <Link to="/">Back to Pokedex</Link>
    </>
  );
}
