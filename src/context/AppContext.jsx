import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

// list of company names for search suggestions
// each name is used as the seed param when fetching employees
const COMPANIES = [
  'Google', 'Microsoft', 'Apple', 'Amazon', 'Meta',
  'Netflix', 'Tesla', 'Spotify', 'Twitter', 'Uber',
  'Adobe', 'Intel', 'Oracle', 'Samsung', 'Nike',
  'Disney', 'Airbnb', 'Slack', 'Zoom', 'Shopify',
];

export function AppProvider({ children }) {
  const [employees, setEmployees] = useState([]);
  const [favs, setFavs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastSearch, setLastSearch] = useState('');

  // load favorites from localStorage when the app first mounts
  useEffect(() => {
    const stored = localStorage.getItem('favs');
    if (stored) {
      try {
        setFavs(JSON.parse(stored));
      } catch {
        localStorage.removeItem('favs');
      }
    }
  }, []);

  // fetch employees from the api using the company name as the seed query
  async function searchEmployees(companyName) {
    if (!companyName.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://monkeys.co.il/api2/wo.php?results=10&seed=${encodeURIComponent(companyName)}`
      );
      if (!res.ok) throw new Error('Failed to fetch employees');
      const data = await res.json();
      // api returns a flat array (not wrapped in {results: [...]})
      setEmployees(Array.isArray(data) ? data : data.results);
      setLastSearch(companyName);
    } catch (err) {
      setError(err.message);
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  }

  function clearEmployees() {
    setEmployees([]);
    setError(null);
    setLastSearch('');
  }

  // each favorite is tied to a company (seed) so the same person
  // can exist as a different employee under different companies
  function isFavorite(employee, company) {
    const seed = company || lastSearch;
    return favs.some(
      (f) => f.login.uuid === employee.login.uuid && f._company === seed
    );
  }

  function toggleFavorite(employee, company) {
    const seed = company || lastSearch;
    setFavs((prev) => {
      const exists = prev.some(
        (f) => f.login.uuid === employee.login.uuid && f._company === seed
      );
      const next = exists
        ? prev.filter(
            (f) => !(f.login.uuid === employee.login.uuid && f._company === seed)
          )
        : [...prev, { ...employee, _company: seed }];
      localStorage.setItem('favs', JSON.stringify(next));
      return next;
    });
  }

  return (
    <AppContext.Provider
      value={{
        employees, companies: COMPANIES, favs, loading, error, lastSearch,
        searchEmployees, clearEmployees, isFavorite, toggleFavorite,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
