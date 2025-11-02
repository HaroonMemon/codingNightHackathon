import { useNavigate, Link } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-black text-white p-3 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold tracking-wide">
        HealthMate
      </Link>

      <div className="space-x-3 text-sm sm:text-base">
        <Link
          to="/"
          className="hover:underline hover:text-gray-400 transition-colors"
        >
          Dashboard
        </Link>
        <Link
          to="/upload"
          className="hover:underline hover:text-gray-400 transition-colors"
        >
          Upload
        </Link>
        <button
          onClick={handleLogout}
          className="bg-white text-blue px-3 py-1 rounded 
                     hover:bg-black hover:text-white border border-black transition-colors"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
