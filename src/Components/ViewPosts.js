import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { AddReply } from "../Features/PostSlice";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Stack,
  Divider,
  TextField,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SendIcon from "@mui/icons-material/Send";

function ViewPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [replyText, setReplyText] = useState("");

  const post = useSelector((state) =>
    state.posts.find((p) => p.id === Number(id))
  );

  if (!post) {
    return (
      <Typography variant="h6" sx={{ mt: 5, textAlign: "center" }}>
        Post not found.
      </Typography>
    );
  }

  const handleAddReply = () => {
    if (!replyText.trim()) return;
    dispatch(AddReply({ id: post.id, reply: replyText }));
    setReplyText("");
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 4 }, backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      <Button
        startIcon={<ArrowBackIcon />}
        variant="outlined"
        onClick={() => navigate("/")}
        sx={{ mb: 3 }}
      >
        Back to Posts
      </Button>

      {/* Post Info */}
      <Card sx={{ p: 3, mb: 3, borderRadius: 3, boxShadow: 2 }}>
        <CardContent>
          <Typography variant="h5" sx={{ fontWeight: 600, color: "#1976d2" }}>
            Q: {post.Question}
          </Typography>
          <Typography variant="body1" sx={{ mt: 1 }}>
            Posted by: <strong>{post.name}</strong>
          </Typography>
          <Typography variant="body2" sx={{ mt: 1, color: "text.secondary" }}>
            Votes: {post.Votes}
          </Typography>
        </CardContent>
      </Card>

      {/* Replies */}
      <Card sx={{ p: 3, borderRadius: 3, boxShadow: 2 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Replies ({post.Replies.length})
        </Typography>
        <Divider sx={{ mb: 2 }} />

        {post.Replies.length > 0 ? (
          post.Replies.map((r, i) => (
            <Box key={i} sx={{ mb: 2, p: 1.5, background: "#fafafa", borderRadius: 2 }}>
              <Typography variant="body2">{r}</Typography>
            </Box>
          ))
        ) : (
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            No replies yet — be the first to respond!
          </Typography>
        )}

        {/* Reply Box */}
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mt: 3 }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Write your reply..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
          />
          <Button
            variant="contained"
            endIcon={<SendIcon />}
            onClick={handleAddReply}
          >
            Reply
          </Button>
        </Stack>
      </Card>
    </Box>
  );
}

export default ViewPost;

