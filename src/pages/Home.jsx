import { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';
import { useAppContext } from '../context/AppContext';
import EmployeeCard from '../components/EmployeeCard';

export default function Home() {
  const { employees, companies, loading, error, lastSearch, searchEmployees, clearEmployees } = useAppContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [input, setInput] = useState(searchParams.get('search') || lastSearch || '');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [hasSearched, setHasSearched] = useState(!!searchParams.get('search') || !!lastSearch);
  const wrapperRef = useRef(null);

  // if theres a search query in the url or a previous search, run it on mount
  useEffect(() => {
    const query = searchParams.get('search');
    if (query) {
      searchEmployees(query);
      setHasSearched(true);
    } else if (lastSearch) {
      setInput(lastSearch);
      setSearchParams({ search: lastSearch }, { replace: true });
      setHasSearched(true);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // close suggestions dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // filter company names based on what the user typed
  const filtered = input.trim()
    ? companies.filter((c) => c.toLowerCase().includes(input.toLowerCase()))
    : companies;

  function handleSearch(e) {
    e.preventDefault();
    if (!input.trim()) return;
    setShowSuggestions(false);
    setSearchParams({ search: input.trim() });
    searchEmployees(input.trim());
    setHasSearched(true);
  }

  function handleSelect(company) {
    setInput(company);
    setShowSuggestions(false);
    setSearchParams({ search: company });
    searchEmployees(company);
    setHasSearched(true);
  }

  const currentSearch = searchParams.get('search');

  return (
    <div className="max-w-5xl mx-auto mt-6 px-4 pb-8">
      {/* hero section before first search */}
      {!hasSearched && (
        <div className="text-center py-12 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Find Employees by Company</h1>
          <p className="text-gray-500 max-w-lg mx-auto">
            Type a company name to browse its employees, view their details and save your favorites.
          </p>
        </div>
      )}

      <form className="flex flex-col sm:flex-row gap-2 mb-6" onSubmit={handleSearch} ref={wrapperRef}>
        <div className="flex-1 relative">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setShowSuggestions(true);
              if (!e.target.value.trim()) {
                clearEmployees();
                setSearchParams({});
                setHasSearched(false);
              }
            }}
            onFocus={() => setShowSuggestions(true)}
            placeholder="Enter company name..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {/* company suggestions dropdown */}
          {showSuggestions && filtered.length > 0 && (
            <ul className="absolute z-50 left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
              {filtered.map((company) => (
                <li
                  key={company}
                  className="px-4 py-2.5 hover:bg-blue-50 cursor-pointer text-sm"
                  onMouseDown={() => handleSelect(company)}
                >
                  {company}
                </li>
              ))}
            </ul>
          )}
        </div>
        <button
          type="submit"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Search
        </button>
      </form>

      {loading && (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {error && <p className="text-center py-8 text-red-600">{error}</p>}

      {!loading && !error && employees.length > 0 && currentSearch && (
        <p className="text-gray-600 mb-4 text-sm">
          Found {employees.length} employee{employees.length !== 1 && 's'} at <strong>{currentSearch}</strong>
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {employees.map((emp) => (
          <EmployeeCard
            key={emp.login.uuid}
            employee={emp}
            onMoreInfo={() => navigate(`/employee/${emp.login.uuid}`)}
          />
        ))}
      </div>
    </div>
  );
}
