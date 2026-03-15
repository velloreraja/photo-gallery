import { useState, useReducer, useCallback, useMemo } from "react";
import useFetchPhotos from "./hooks/useFetchPhotos";
import PhotoCard from "./components/PhotoCard";
import { favouriteReducer, initialState } from "./reducers/favouriteReducer";

function App() {
  const { photos, loading, error } = useFetchPhotos();

  const [search, setSearch] = useState("");

  const [state, dispatch] = useReducer(favouriteReducer, initialState);

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(search.toLowerCase())
    );
  }, [photos, search]);

  const toggleFav = (id) => {
    dispatch({ type: "TOGGLE_FAV", payload: id });
  };

  if (loading) {
    return <div className="text-center mt-10">Loading photos...</div>;
  }

  if (error) {
    return <div className="text-center text-red-500">{error}</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-6">

  <h1 className="text-2xl font-bold mb-4 text-center">
    Photo Gallery
  </h1>

  <input
    type="text"
    placeholder="Search by author..."
    value={search}
    onChange={handleSearch}
    className="border p-2 mb-6 w-full max-w-md mx-auto block"
  />

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

    {filteredPhotos.map((photo) => (
      <PhotoCard
        key={photo.id}
        photo={photo}
        isFav={state.favourites.includes(photo.id)}
        toggleFav={toggleFav}
      />
    ))}

  </div>

</div>
  );
}

export default App;