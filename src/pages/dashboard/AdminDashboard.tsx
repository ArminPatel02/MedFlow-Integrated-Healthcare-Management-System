import React, { useEffect, useState } from "react";

const AdminDashboard = () => {
  const [doctors, setDoctors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔐 token localStorage mathi levu
  const token = localStorage.getItem("token");

  // 📥 GET pending doctors
  const fetchDoctors = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/doctor/pending");
      const data = await res.json();

      setDoctors(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // ✅ approve doctor
  const approveDoctor = async (id: string) => {
    try {
      await fetch("http://localhost:5000/api/doctor/approve", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token || ""
        },
        body: JSON.stringify({ doctorId: id })
      });

      alert("Doctor Approved ✅");

      // 🔄 refresh list
      fetchDoctors();

    } catch (err) {
      console.error(err);
      alert("Error ❌");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Panel 👨‍💼</h1>

      {loading ? (
        <p>Loading...</p>
      ) : doctors.length === 0 ? (
        <p>No pending doctors 🎉</p>
      ) : (
        doctors.map((doc) => (
          <div key={doc.id} className="border p-4 mb-3 rounded flex justify-between items-center">
            <div>
              <p className="font-medium">{doc.name}</p>
              <p className="text-sm text-gray-500">{doc.specialization}</p>
            </div>

            <button
              onClick={() => approveDoctor(doc.id)}
              className="bg-green-500 text-white px-4 py-2 rounded"
            >
              Approve
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default AdminDashboard;