import { Link } from "react-router";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";

export default function NotFound() {
  return (
    <Alert
      severity="error"
      action={
        <Button component={Link} to="/" color="inherit" size="small">
          Back To Pokedex
        </Button>
      }
    >
      Pokemon Not Found
    </Alert>
  );
}
