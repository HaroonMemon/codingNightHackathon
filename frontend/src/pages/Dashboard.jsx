import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [files, setFiles] = useState([]);
  const navigate = useNavigate();

  // ✅ Runs when the page opens
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      // user not logged in → redirect to login
      navigate("/login");
      return;
    }

    // fetch reports from backend
    axios
      .get("http://localhost:5000/api/files", {
        headers: { "x-auth-token": token },
      })
      .then((res) => {
        setFiles(res.data); // store reports in state
      })
      .catch((err) => {
        console.error(err);
        alert("Error fetching reports");
      });
  }, []);

  return (
    <div>
      <Navbar />
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          {/* <Link
            to="/upload"
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            + Upload Report
          </Link> */}
        </div>

        {files.length === 0 ? (
          <p>No reports uploaded yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {files.map((f) => (
              <div
                key={f._id}
                className="bg-white p-4 rounded shadow hover:shadow-lg transition"
              >
                <h2 className="font-semibold text-lg mb-1">{f.originalName}</h2>
                <p className="text-sm text-gray-500">
                  {new Date(f.date).toLocaleDateString()} • {f.type}
                </p>
                <p className="mt-2 text-sm text-gray-700">
                  {f.aiInsight?.summaryEN?.slice(0, 80) || "No summary yet..."}
                </p>
                <Link
                  to={`/report/${f._id}`}
                  className="block mt-3 text-blue-600 hover:underline"
                >
                  View Details →
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
