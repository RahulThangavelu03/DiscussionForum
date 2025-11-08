import React, { useState } from "react";
import { Button, TextField, Box, Typography, Stack } from "@mui/material";
import { addPost } from "../Features/PostSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

function AddPost() {
  const [Question, setQuestion] = useState("");
  const [Author, setAuthor] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addPost({ Question, Author }));
    navigate("/");
  };

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 4 },
        maxWidth: 600,
        mx: "auto",
        mt: 5,
        bgcolor: "#fafafa",
        borderRadius: 3,
        boxShadow: 3,
      }}
    >
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 600, textAlign: "center" }}>
         Add a New Question
      </Typography>

      <form onSubmit={handleSubmit}>
        <Stack spacing={3}>
          <TextField
            label="Enter your Question"
            variant="outlined"
            required
            fullWidth
            value={Question}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <TextField
            label="Your Name"
            variant="outlined"
            required
            fullWidth
            value={Author}
            onChange={(e) => setAuthor(e.target.value)}
          />

          <Button variant="contained" type="submit" size="large">
            Submit Question
          </Button>
        </Stack>
      </form>
    </Box>
  );
}

export default AddPost;
