import { AppBar, Box, Toolbar, Typography } from "@mui/material";

const Navbar = () => {
  return (
    <Box sx={{ flexGrow: 1}}>
      <AppBar
        position="static"
        sx={{ backgroundColor: "rgb(205, 205, 205)", color: "black", borderRadius:"20px"}}
      >
        <Toolbar>
          <Typography
            variant="h5"
            component="div"
            sx={{ flexGrow: 1, fontWeight: "bold" , textAlign: "center"}}
          >
            Blog Post
          </Typography>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Navbar;
