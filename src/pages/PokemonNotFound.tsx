import { Link } from "react-router";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";

export default function NotFound() {
  return (
    <Alert
      severity="error"
      action={
        <Link to={"/"} style={{ textDecoration: "none", color: "inherit" }}>
          <Button color="inherit" size="small">
            Back To Pokedex
          </Button>
        </Link>
      }
    >
      Pokemon Not Found
    </Alert>
  );
}
