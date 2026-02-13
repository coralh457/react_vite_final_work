import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaStar, FaRegStar, FaEnvelope, FaPhone, FaBirthdayCake, FaMapMarkerAlt, FaGlobe } from 'react-icons/fa';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { useAppContext } from '../context/AppContext';
import '../leafletSetup';

export default function EmployeeDetail() {
  const { uuid } = useParams();
  const navigate = useNavigate();
  const { employees, isFavorite, toggleFavorite } = useAppContext();

  // find the employee in our search results using findIndex (as required)
  const empIndex = employees.findIndex((emp) => emp.login.uuid === uuid);
  const employee = empIndex !== -1 ? employees[empIndex] : null;

  if (!employee) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500 text-lg mb-4">Employee not found. Try searching again.</p>
        <button className="text-blue-600 hover:underline" onClick={() => navigate('/')}>
          Go to Home
        </button>
      </div>
    );
  }

  const { name, dob, email, phone, picture, location } = employee;
  const lat = parseFloat(location.coordinates.latitude);
  const lng = parseFloat(location.coordinates.longitude);
  const fav = isFavorite(employee);

  return (
    <div className="max-w-5xl mx-auto mt-6 px-4 pb-8">
      <button
        className="flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium mb-4"
        onClick={() => navigate(-1)}
      >
        <FaArrowLeft /> Back
      </button>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* header section with avatar and name */}
        <div className="bg-blue-50 px-6 py-6 flex items-center gap-5 max-sm:flex-col max-sm:text-center">
          <img
            src={picture.large}
            alt={`${name.first} ${name.last}`}
            className="w-28 h-28 rounded-full object-cover border-4 border-white shadow"
          />
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {name.title}. {name.first} {name.last}
            </h2>
            <button
              className={`flex items-center gap-1.5 px-4 py-2 border rounded-full text-sm font-medium transition-colors ${
                fav
                  ? 'bg-yellow-50 border-yellow-400 text-yellow-700'
                  : 'bg-white border-gray-300 text-gray-600 hover:border-gray-400'
              }`}
              onClick={() => toggleFavorite(employee)}
            >
              {fav ? <FaStar /> : <FaRegStar />}
              {fav ? 'Favorited' : 'Add to Favorites'}
            </button>
          </div>
        </div>

        {/* employee info + map */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-gray-700">
              <FaBirthdayCake className="text-gray-400 shrink-0" />
              <span><strong>Age:</strong> {dob.age}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <FaEnvelope className="text-gray-400 shrink-0" />
              <span className="break-all"><strong>Email:</strong> {email}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <FaPhone className="text-gray-400 shrink-0" />
              <span><strong>Phone:</strong> {phone}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <FaGlobe className="text-gray-400 shrink-0" />
              <span><strong>Country:</strong> {location.country}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <FaMapMarkerAlt className="text-gray-400 shrink-0" />
              <span className="break-words">
                <strong>Address:</strong> {location.street.number} {location.street.name}, {location.city}, {location.state} {location.postcode}
              </span>
            </div>
          </div>

          {/* leaflet map with employee coordinates */}
          <div className="rounded-lg overflow-hidden border border-gray-200 min-h-[300px]">
            <MapContainer
              center={[lat, lng]}
              zoom={6}
              style={{ height: '100%', minHeight: '300px', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={[lat, lng]}>
                <Popup>{name.first} {name.last}</Popup>
              </Marker>
            </MapContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
