import { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Select,
  MenuItem,
  Skeleton,
} from "@mui/material";
import type { BlogData } from "../typescript/interface/blog.interface";

const Home = () => {
  const [blogs, setBlogs] = useState<BlogData[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const sort = searchParams.get("sort") || "asc";

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const response = await axios.get("/service/json/blogs.json");
        let data = response.data;

        data.sort((a: any, b: any) =>
          sort === "asc" ? a.id - b.id : b.id - a.id,
        );

        setBlogs(data);
      } catch (error) {
        setError("Unable to fetch blogs");
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, [sort]);

  const navigate = useNavigate();

  return (
    <>
      {loading ? (
        <Box>
          <Skeleton height={40} />
          <Skeleton animation="wave" />
          <Skeleton animation={false} />
        </Box>
      ) : error ? (
        <Box>
          <Typography sx={{ color: "red" }}>{error}</Typography>
        </Box>
      ) : (
        <Box>
          <Box sx={{ my: 2, px:8}}>
            <Select
              value={sort}
              onChange={(e) => setSearchParams({ sort: e.target.value })}
            >
              <MenuItem value="asc">Sort Ascending</MenuItem>
              <MenuItem value="desc">Sort Descending</MenuItem>
            </Select>
          </Box>
          <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent:"space-between", px:8 }}>
            {blogs.map((blog) => (
              <Card
                key={blog.id}
                sx={{
                  borderRadius: "16px",
                  mb: 4,
                  px:2,
                  width: "calc(30% - 16px)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: 6,
                  },
                }}
              >
                <CardContent>
                  <Typography variant="h5" sx={{ my: 2 }}>
                    {blog.title}
                  </Typography>

                  <Button
                    onClick={() => navigate(`/blog/${blog.id}`)}
                    variant="contained"
                    sx={{ mr: 1 }}
                  >
                    View Details
                  </Button>

                  <Button
                    onClick={() => navigate(`/author/${blog.authorId}`)}
                    variant="outlined"
                  >
                    View Author
                  </Button>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
      )}
    </>
  );
};

export default Home;
