import { useEffect, useState } from "react";
import {
  getCandidates,
  createCandidate,
} from "../services/candidateService";

import CandidateTable from "../components/CandidateTable";
import SearchBar from "../components/SearchBar";
import AddCandidateModal from "../components/AddCandidateModal";
import RecentCandidates from "../components/RecentCandidates";
import DashboardCharts from "../components/DashboardCharts";
import StatsCard from "../components/StatsCard";

import toast from "react-hot-toast";

import {
  FaUsers,
  FaClipboardList,
  FaUserTie,
  FaCheckCircle,
} from "react-icons/fa";

export default function Candidates() {
  const [search, setSearch] = useState("");
  const [stage, setStage] = useState("");
  const [candidates, setCandidates] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const total = candidates.length;

  const applied = candidates.filter(
    (c) => c.stage === "Applied"
  ).length;

  const interview = candidates.filter(
    (c) => c.stage === "Interview"
  ).length;

  const hired = candidates.filter(
    (c) => c.stage === "Hired"
  ).length;

  const loadCandidates = async () => {
    const data = await getCandidates(search, stage);
    setCandidates(data);
  };

  useEffect(() => {
    loadCandidates();
  }, [search, stage]);

  const addCandidate = async (candidate) => {
    try {
      await createCandidate(candidate);

      toast.success("Candidate added successfully!");

      setShowModal(false);

      loadCandidates();
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to add candidate"
      );
    }
  };

  return (
    <div>

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Candidates
        </h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 transition-all duration-200 shadow-md hover:shadow-lg text-white px-5 py-2 rounded-lg"
        >
          + Add Candidate
        </button>

      </div>

      {/* Dashboard Stats */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

        <StatsCard
          title="Total Candidates"
          value={total}
          icon={<FaUsers />}
          color="text-blue-600"
        />

        <StatsCard
          title="Applied"
          value={applied}
          icon={<FaClipboardList />}
          color="text-gray-600"
        />

        <StatsCard
          title="Interview"
          value={interview}
          icon={<FaUserTie />}
          color="text-yellow-600"
        />

        <StatsCard
          title="Hired"
          value={hired}
          icon={<FaCheckCircle />}
          color="text-green-600"
        />

      </div>
      <DashboardCharts candidates={candidates} />
    

<RecentCandidates candidates={candidates} />

<div className="flex gap-4 mb-6"></div>

      <div className="flex gap-4 mb-6">

        <SearchBar
          value={search}
          onChange={setSearch}
        />

        <select
          value={stage}
          onChange={(e) => setStage(e.target.value)}
          className="border rounded-lg px-4"
        >
          <option value="">All Stages</option>
          <option>Applied</option>
          <option>Screening</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Hired</option>
        </select>

      </div>

      {candidates.length === 0 ? (

        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-12 text-center">

          <div className="text-6xl mb-4">
            📄
          </div>

          <h2 className="text-2xl font-bold">
            No Candidates Found
          </h2>

          <p className="text-gray-500 mt-2">
            Add your first candidate to start managing recruitment.
          </p>

        </div>

      ) : (

        <CandidateTable candidates={candidates} />

      )}

      {showModal && (
        <AddCandidateModal
          onClose={() => setShowModal(false)}
          onSave={addCandidate}
        />
      )}

    </div>
  );
}