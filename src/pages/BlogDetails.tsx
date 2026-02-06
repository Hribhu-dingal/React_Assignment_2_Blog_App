import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Box, Typography, Button, Skeleton } from "@mui/material";
import type { BlogData } from "../typescript/interface/blog.interface";

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState<BlogData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);

        const response = await axios.get("/service/json/blogs.json");

        const foundBlog = response.data.find(
          (b: BlogData) => b.id === Number(id)
        );

        if (!foundBlog) {
          setError("Blog not found");
        } else {
          setBlog(foundBlog);
        }
      } catch (error) {
        setError("Unable to fetch blog details");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);


    return (
      <>
        {loading ? (<Box>
          <Skeleton height={40}/>
          <Skeleton />
          <Skeleton />
        </Box>) : error ? (<Box sx={{my:4, px:4}}>
        <Typography color="red" variant="h3">{error}</Typography>
        <Button variant="outlined" sx={{ mt: 2 }} onClick={() => navigate("/")}>
          Back to Home
        </Button>
        </Box>): (<Box sx={{backgroundColor:"rgb(255, 254, 254)", p:4 ,mt:4 , borderRadius: "10px"}}>
        <Typography variant="h4">{blog?.title}</Typography>
        <Typography variant="body1" my={2}>
          {blog?.content}
        </Typography>
        <Typography variant="subtitle1">
          Author: {blog?.authorName}
        </Typography>

        <Button
          variant="contained"
          sx={{ mt: 2 }}
          onClick={() => navigate("/")}
        >
          Back to Home
        </Button>
      </Box>)}
    </>
    );

};

export default BlogDetails;
