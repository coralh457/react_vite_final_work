import { FaStar } from 'react-icons/fa';
import { useAppContext } from '../context/AppContext';
import EmployeeCard from '../components/EmployeeCard';

export default function Favorites() {
  const { favs } = useAppContext();

  return (
    <div className="max-w-5xl mx-auto mt-6 px-4 pb-8">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <FaStar className="text-yellow-500" />
        Favorites
      </h2>
      {favs.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-xl text-gray-500 mb-2">No favorites yet</p>
          <p className="text-gray-400">Search for employees and click the star to save them here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {favs.map((emp) => (
            <EmployeeCard
              key={`${emp.login.uuid}-${emp._company}`}
              employee={emp}
              company={emp._company}
              // no onMoreInfo here - favorites page doesnt need a detail link
            />
          ))}
        </div>
      )}
    </div>
  );
}
