import { NavLink, Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';
import { useAppContext } from '../context/AppContext';

export default function Navbar() {
  const { favs } = useAppContext();

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-blue-600 text-white shadow">
      <Link to="/" className="text-xl font-bold hover:text-white/90">
        Employee Search
      </Link>
      <div className="flex gap-5">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `font-medium border-b-2 pb-0.5 ${
              isActive ? 'border-white' : 'border-transparent text-white/80 hover:text-white'
            }`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/favs"
          className={({ isActive }) =>
            `font-medium border-b-2 pb-0.5 flex items-center gap-1.5 ${
              isActive ? 'border-white' : 'border-transparent text-white/80 hover:text-white'
            }`
          }
        >
          <FaStar className="text-sm" />
          Favorites
          {favs.length > 0 && (
            <span className="bg-white text-blue-600 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {favs.length}
            </span>
          )}
        </NavLink>
      </div>
    </nav>
  );
}
