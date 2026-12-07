
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Step 1: Create asynchronous thunk
export const fetchPosts = createAsyncThunk(
  "posts/fetchPosts",
  async () => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }

    const data = await response.json();

    return data;
  }
);

// Step 2: Define initial state
const initialState = {
  posts: [],
  loading: false,
  error: null,
};

// Step 3: Create slice
const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {},

  // Step 4: Handle asynchronous actions
  extraReducers: (builder) => {
    builder
      // API request started
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // API request successful
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
      })

      // API request failed
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default postSlice.reducer;