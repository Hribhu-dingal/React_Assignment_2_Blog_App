import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Skeleton,
} from "@mui/material";
import type { BlogData } from "../typescript/interface/blog.interface";

const Author = () => {
  const { authorId } = useParams();
  const navigate = useNavigate();

  const [authorBlogs, setAuthorBlogs] = useState<BlogData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchAuthorBlogs = async () => {
      try {
        setLoading(true);

        const response = await axios.get("/service/json/blogs.json");

        const filtered = response.data.filter(
          (blog: BlogData) => blog.authorId === authorId,
        );

        if (filtered.length === 0) {
          setError("No blogs found for this author");
        } else {
          setAuthorBlogs(filtered);
        }
      } catch (error) {
        setError("Unable to fetch author blogs");
      } finally {
        setLoading(false);
      }
    };

    fetchAuthorBlogs();
  }, [authorId]);

  return (
    <>
      {loading ? (
        <Box>
          <Skeleton height={40} />
          <Skeleton animation="wave" />
          <Skeleton />
        </Box>
      ) : error ? (
        <Box sx={{ my: 4, px: 4 }}>
          <Typography color="red" variant="h3">
            {error}
          </Typography>
          <Button
            variant="outlined"
            sx={{ mt: 2 }}
            onClick={() => navigate("/")}
          >
            Back to Home
          </Button>
        </Box>
      ) : (
        <Box>
          <Typography variant="h4" sx={{my:4 , textAlign:"center" , fontWeight:"bold"}}>
            Blogs by Author: {authorBlogs[0]?.authorName}
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, justifyContent:"space-between" }}>
            {authorBlogs.map((blog) => (
              <Card
                key={blog.id}
                sx={{
                  mb: 2,
                  px:2,
                  borderRadius: "16px",
                  width: "calc(30% - 16px)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: 6,
                  },
                }}
              >
                <CardContent>
                  <Typography variant="h6" sx={{ my: 2 }}>
                    {blog.title}
                  </Typography>

                  <Button
                    variant="contained"
                    onClick={() => navigate(`/blog/${blog.id}`)}
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </Box>

          <Button
            variant="contained"
            sx={{ mt: 2 }}
            onClick={() => navigate("/")}
          >
            Back to Home
          </Button>
        </Box>
      )}
    </>
  );
};

export default Author;
