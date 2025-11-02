import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function Report() {
  const { id } = useParams(); // get ID from URL
  const [file, setFile] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios
      .get(`http://localhost:5000/api/files/${id}`, {
        headers: { "x-auth-token": token },
      })
      .then((res) => setFile(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!file) return <div className="p-6">Loading...</div>;

  return (
    <>
      <Navbar />
    <div className="p-4 sm:p-6 bg-gray-50 min-h-screen">
      <div className="bg-white p-4 sm:p-6 rounded shadow-md max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-2">{file.originalName}</h1>
        <p className="text-sm text-gray-500 mb-3">
          {new Date(file.date).toLocaleDateString()} • {file.type}
        </p>

        <a
          href={file.url}
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 underline"
        >
          View Original Report
        </a>

        <div className="mt-6">
          <h2 className="font-semibold text-lg">AI Summary (English)</h2>
          <p className="text-gray-700 mt-1">
            {file.aiInsight?.summaryEN || "No summary available"}
          </p>

          <h2 className="font-semibold text-lg mt-4">Roman Urdu</h2>
          <p className="text-gray-700 mt-1">
            {file.aiInsight?.summaryRomanUrdu || "No Roman Urdu summary"}
          </p>

          <h2 className="font-semibold text-lg mt-4">Doctor Questions</h2>
          <ul className="list-disc list-inside">
            {file.aiInsight?.doctorQuestions?.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>

          <h2 className="font-semibold text-lg mt-4">Suggestions</h2>
          <ul className="list-disc list-inside">
            {file.aiInsight?.suggestions?.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
    </>
  );
}
