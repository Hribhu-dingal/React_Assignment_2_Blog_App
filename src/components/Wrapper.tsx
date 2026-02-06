import { Box, Container } from "@mui/material";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";

const Wrapper = () => {
  return (
    <Container maxWidth="xl">
      <Navbar />
      <Box>
        <Outlet />
      </Box>
    </Container>
  );
};

export default Wrapper;
