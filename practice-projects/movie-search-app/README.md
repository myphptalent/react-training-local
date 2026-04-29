# Movie Search App

A simple React application that allows users to search for movies using the TMDB API. The app features search functionality, pagination, loading indicators, and error handling, all while providing a smooth user experience with debounced input.

## Features

- Search for movies by title
- Display movie details including title, poster, and overview
- Pagination for navigating through search results
- Loading indicator while fetching data
- Error handling for API requests
- Debounced input to minimize API calls

## Technologies Used

- React
- Axios
- Vite

## Getting Started

### Prerequisites

Make sure you have Node.js and npm installed on your machine.

### Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:

   ```
   cd movie-search-app
   ```

3. Install the dependencies:

   ```
   npm install
   ```

4. Get a TMDB API key from [TMDB](https://www.themoviedb.org/settings/api) and replace 'YOUR_API_KEY' in `src/App.jsx` with your actual API key.

### Running the App

To start the development server, run:

```
npm run dev
```

Open your browser and go to `http://localhost:3000` to view the app.

### Building for Production

To build the app for production, run:

```
npm run build
```

The production-ready files will be generated in the `dist` directory.

## Usage

- Enter a movie title in the search bar to find movies.
- Use the pagination controls to navigate through the results.
- If an error occurs during the search, an error message will be displayed.

## License

This project is open-source and available under the MIT License.