import { AppBar, Toolbar, Typography, Container, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function MainLayout({ children }:any) {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            TODO App
          </Typography>

          <Button color="inherit" component={Link} to="/">
            Home
          </Button>

          <Button color="inherit" component={Link} to="/add">
            Add Todo
          </Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ my: 4 }}>{children}</Container>
    </>
  );
}
