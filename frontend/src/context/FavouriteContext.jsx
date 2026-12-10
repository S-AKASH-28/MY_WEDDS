
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef
} from 'react';
import { apiRequest } from '../utils/api';

const FavouriteContext = createContext();

export function FavouriteProvider({ children }) {
  const [favourites, setFavourites] = useState([]);
  const [loadingFavourites, setLoadingFavourites] = useState(true);

  const currentToken = useRef(
    localStorage.getItem('myWeddsToken')
  );

  const fetchFavourites = useCallback(async () => {
    const token = localStorage.getItem('myWeddsToken');

    let user;

    try {
      user = JSON.parse(
        localStorage.getItem('myWeddsUser')
      );
    } catch {
      user = null;
    }

    // Only clients can access favourites.
    if (!token || user?.role !== 'client') {
      setFavourites([]);
      setLoadingFavourites(false);
      return;
    }

    setLoadingFavourites(true);

    try {
      const data = await apiRequest('/users/favourites');

      // Prevent old account responses from replacing new data.
      if (localStorage.getItem('myWeddsToken') !== token) return;

      const teams = (data.favourites || []).map(team => ({
        id: team._id,
        name: team.teamName || team.name,
        category: team.category,
        location: team.businessLocation,
        rating: null,
        price: team.startingPrice || 0,
        image: team.gallery?.find(
          item => item.type === 'image'
        )?.url || ''
      }));

      setFavourites(teams);

    } catch (error) {
      console.error('Failed to load favourites:', error);
    } finally {
      if (localStorage.getItem('myWeddsToken') === token) {
        setLoadingFavourites(false);
      }
    }
  }, []);

  // Load favourites when the provider starts.
  useEffect(() => {
    fetchFavourites();
  }, [fetchFavourites]);

  // Detect login, logout and account changes.
  useEffect(() => {
    const checkAccount = () => {
      const newToken = localStorage.getItem('myWeddsToken');

      if (newToken !== currentToken.current) {
        currentToken.current = newToken;
        setFavourites([]);
        setLoadingFavourites(true);
        fetchFavourites();
      }
    };

    window.addEventListener('storage', checkAccount);
    window.addEventListener('focus', checkAccount);

    return () => {
      window.removeEventListener('storage', checkAccount);
      window.removeEventListener('focus', checkAccount);
    };
  }, [fetchFavourites]);

  const toggleFavourite = async (team) => {
    const token = localStorage.getItem('myWeddsToken');

    let user;

    try {
      user = JSON.parse(
        localStorage.getItem('myWeddsUser')
      );
    } catch {
      user = null;
    }

    if (!token || user?.role !== 'client') {
      alert('Please log in as a client to save favourite teams.');
      return;
    }

    const alreadySaved = favourites.some(
      item => item.id === team.id
    );

    try {
      if (alreadySaved) {
        await apiRequest(`/users/favourites/${team.id}`, {
          method: 'DELETE'
        });

        if (localStorage.getItem('myWeddsToken') !== token) return;

        setFavourites(current =>
          current.filter(item => item.id !== team.id)
        );

      } else {
        await apiRequest(`/users/favourites/${team.id}`, {
          method: 'POST'
        });

        if (localStorage.getItem('myWeddsToken') !== token) return;

        setFavourites(current => [...current, team]);
      }

    } catch (error) {
      console.error('Failed to update favourites:', error);
      alert(error.message || 'Failed to update favourites.');
    }
  };

  const isFavourite = (id) => {
    return favourites.some(team => team.id === id);
  };

  return (
    <FavouriteContext.Provider
      value={{
        favourites,
        toggleFavourite,
        isFavourite,
        loadingFavourites
      }}
    >
      {children}
    </FavouriteContext.Provider>
  );
}

export function useFavourites() {
  return useContext(FavouriteContext);
}
