import React from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { UpVotePost } from "../Features/PostSlice";
import {
  Box,
  Grid,
  Button,
  Card,
  CardContent,
  Typography,
  Stack,
  Divider,
} from "@mui/material";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import AddIcon from "@mui/icons-material/Add";
import ForumIcon from "@mui/icons-material/Forum";

function DisplayPost() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const Data = useSelector((state) => state.posts);

  const handleAddQuestion = () => navigate("/add");

  const handleUpVote = (id) => dispatch(UpVotePost({ id }));

  return (
    <Box sx={{ p: { xs: 2, sm: 4 }, bgcolor: "#f5f5f5", minHeight: "100vh" }}>
      {/* Header */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: "bold" }}>
          Discussion Forum
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          color="primary"
          onClick={handleAddQuestion}
        >
          New Post
        </Button>
      </Stack>

      {/* Posts */}
      <Grid container spacing={2}>
        {Data && Data.length > 0 ? (
          Data.map((post) => (
            <Grid item xs={12} sm={6} md={4} key={post.id}>
              <Card
                sx={{
                  p: 2,
                  borderRadius: 3,
                  boxShadow: 3,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  height: "100%",
                }}
              >
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: "#1976d2" }}>
                    Q: {post.Question}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    Posted by: <strong>{post.name}</strong>
                  </Typography>

                  <Divider sx={{ my: 1.5 }} />

                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Button
                      size="small"
                      startIcon={<ThumbUpIcon />}
                      onClick={() => handleUpVote(post.id)}
                    >
                      {post.Votes} Votes
                    </Button>

                    <Button
                      size="small"
                      startIcon={<ForumIcon />}
                      onClick={() => navigate(`/view/${post.id}`)}
                    >
                      {post.Replies.length} Replies
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))
        ) : (
          <Typography variant="body1" sx={{ mt: 3, color: "text.secondary" }}>
            No posts yet — click “New Post” to add one.
          </Typography>
        )}
      </Grid>
    </Box>
  );
}

export default DisplayPost;
