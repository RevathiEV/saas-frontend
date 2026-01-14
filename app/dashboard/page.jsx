"use client";

import { useEffect, useState } from "react";
import Loader from "@/components/ui/Loader";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load users");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to fetch dashboard data");
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;
  if (error) return <p className="text-red-500">{error}</p>;

  const companies = new Set(users.map((u) => u.company.name)).size;

  return (
    <div>
      <h1 className="text-3xl font-semibold mb-8">Dashboard Overview</h1>

      {/* STATUS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Total Users"
          value={users.length}
          description="All registered users"
        />
        <StatCard
          title="Companies"
          value={companies}
          description="Unique organizations"
        />
        <StatCard
          title="Active Status"
          value="Demo"
          description="Mock system status"
        />
      </div>
    </div>
  );
}

function StatCard({ title, value, description }) {
  return (
    <div className="border rounded-xl p-6 hover:shadow transition">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-3xl font-semibold mt-2">{value}</p>
      <p className="text-sm text-gray-600 mt-2">{description}</p>
    </div>
  );
}
