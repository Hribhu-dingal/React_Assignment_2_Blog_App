import { Box, Container } from "@mui/material"
import Lottie from "lottie-react"
import NotFound404 from "../service/json/404 error.json";


const NotFound = () => {
  return (
    <Container>
      <Box  height="100vh">
        <Lottie animationData={NotFound404} loop={true}/>
      </Box>
    </Container>
  )
}

export default NotFound