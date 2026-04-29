import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_KEY = '';

export const fetchMovies = createAsyncThunk(
  'movies/fetchMovies',
  async ({ query, page }, { rejectWithValue }) => {
    if (!query) {
      return { results: [], total_pages: 0 };
    }

    try {
      const response = await axios.get('https://api.themoviedb.org/3/search/movie', {
        params: {
          api_key: API_KEY,
          query,
          page,
        },
      });

      return response.data;
    } catch (error) {
      return rejectWithValue('Something went wrong. Please try again later.');
    }
  }
);

const movieSlice = createSlice({
  name: 'movies',
  initialState: {
    query: '',
    currentPage: 1,
    movies: [],
    totalPages: 0,
    loading: false,
    error: null,
  },
  reducers: {
    setQuery(state, action) {
      state.query = action.payload;
      state.currentPage = 1;
    },
    setCurrentPage(state, action) {
      state.currentPage = action.payload;
    },
    clearMovies(state) {
      state.movies = [];
      state.totalPages = 0;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchMovies.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.movies = action.payload.results || [];
        state.totalPages = Math.min(action.payload.total_pages || 0, 10);
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Unknown error';
      });
  },
});

export const { setQuery, setCurrentPage, clearMovies } = movieSlice.actions;
export default movieSlice.reducer;
