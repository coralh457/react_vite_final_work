import { FaStar, FaRegStar } from 'react-icons/fa';
import { useAppContext } from '../context/AppContext';

export default function EmployeeCard({ employee, onMoreInfo, company }) {
  const { isFavorite, toggleFavorite } = useAppContext();
  const fav = isFavorite(employee, company);

  return (
    <div className="bg-white rounded-lg shadow p-5 flex flex-col items-center text-center hover:shadow-lg transition-shadow">
      <img
        src={employee.picture.medium}
        alt={`${employee.name.first} ${employee.name.last}`}
        className="w-24 h-24 rounded-full object-cover mb-3"
      />
      <h3 className="font-semibold text-lg">
        {employee.name.first} {employee.name.last}
      </h3>
      {/* show the company badge if available */}
      {(company || employee._company) && (
        <span className="inline-block bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-0.5 rounded-full mb-1">
          {company || employee._company}
        </span>
      )}
      <p className="text-gray-500 text-sm">Age: {employee.dob.age}</p>
      <p className="text-gray-500 text-sm">
        {employee.location.city}, {employee.location.country}
      </p>

      <div className="flex gap-3 mt-4 items-center">
        <button
          className={`text-2xl transition-colors ${fav ? 'text-yellow-500' : 'text-gray-300 hover:text-yellow-400'}`}
          onClick={() => toggleFavorite(employee, company)}
          title={fav ? 'Remove from favorites' : 'Add to favorites'}
        >
          {fav ? <FaStar /> : <FaRegStar />}
        </button>
        {/* only show More Info when the callback is passed */}
        {onMoreInfo && (
          <button
            className="px-4 py-1.5 bg-blue-600 text-white rounded-full text-sm font-medium hover:bg-blue-700 transition-colors"
            onClick={onMoreInfo}
          >
            More Info
          </button>
        )}
      </div>
    </div>
  );
}
