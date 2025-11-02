import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [date, setDate] = useState("");
  const navigate = useNavigate();

  const handleUpload = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("date", date);

    try {
      await axios.post("http://localhost:5000/api/files/upload", formData, {
        headers: {
          "x-auth-token": token,
          "Content-Type": "multipart/form-data",
        },
      });
      alert("File uploaded successfully!");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Upload failed. Check backend or Cloudinary setup.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
        <form
          onSubmit={handleUpload}
          className="bg-white shadow-md rounded p-6 w-full max-w-sm"
        >
          <h2 className="text-xl font-bold mb-4 text-center">Upload Report</h2>

          <input
            type="file"
            required
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full border p-2 mb-3"
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border p-2 mb-4"
          />

          <button className="bg-blue-600 text-white w-full py-2 rounded">
            Upload
          </button>
        </form>
      </div>
    </>
  );
}
