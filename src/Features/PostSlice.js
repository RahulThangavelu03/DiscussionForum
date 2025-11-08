import { createSlice } from "@reduxjs/toolkit";

const PostSlice = createSlice({
  name: "Post",
  initialState: [],
  reducers: {
    addPost(state, action) {
      const { Question, Author } = action.payload;
      const id = Math.floor(Math.random() * 10000000);

      const newPost = {
        id,
        name: Author,
        Question,
        Replies: [],
        Votes: 0,
      };

      state.push(newPost);
    },

    UpVotePost(state, action) {
      const { id } = action.payload;
      const post = state.find((p) => p.id === id);
      if (post) post.Votes += 1; 
    },

    AddReply(state, action) {
      const { id, reply } = action.payload;
      const post = state.find((p) => p.id === id);
      if (post) post.Replies.push(reply);
    },
  },
});

export const { addPost, UpVotePost, AddReply } = PostSlice.actions;
export default PostSlice.reducer;




