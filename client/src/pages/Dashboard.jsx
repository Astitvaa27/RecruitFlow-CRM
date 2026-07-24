import { useEffect, useState } from "react";
import { getCandidates } from "../services/candidateService";
import StatCard from "../components/StatCard";
import CandidateTable from "../components/CandidateTable";

export default function Dashboard() {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    loadCandidates();
  }, []);

  const loadCandidates = async () => {
  try {
    console.log("Loading candidates...");

    const data = await getCandidates();

    console.log("API Response:", data);

    setCandidates(data);
  } catch (err) {
    console.error("Dashboard Error:", err);
  }
};

  const total = candidates.length;
  const applied = candidates.filter(c => c.stage === "Applied").length;
  const interview = candidates.filter(c => c.stage === "Interview").length;
  const hired = candidates.filter(c => c.stage === "Hired").length;

  return (
    <div>
      <h1 className="text-3xl font-bold">
        Dashboard
      </h1>

      <p className="text-gray-500 mt-2 mb-8">
        Recruitment Overview
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">

        <StatCard
          title="Total Candidates"
          value={total}
          color="border-blue-500"
        />

        <StatCard
          title="Applied"
          value={applied}
          color="border-yellow-500"
        />

        <StatCard
          title="Interview"
          value={interview}
          color="border-purple-500"
        />

        <StatCard
          title="Hired"
          value={hired}
          color="border-green-500"
        />

      </div>

      <h2 className="text-2xl font-bold mb-4">
        Recent Candidates
      </h2>

      <CandidateTable candidates={candidates} />
    </div>
  );
}