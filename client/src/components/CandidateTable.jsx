import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FaEye, FaTrash } from "react-icons/fa";
import {
  deleteCandidate,
  updateCandidate,
} from "../services/candidateService";

export default function CandidateTable({ candidates }) {

  const getStageColor = (stage) => {
    switch (stage) {
      case "Applied":
        return "bg-gray-100 text-gray-700 border-gray-300";

      case "Screening":
        return "bg-blue-100 text-blue-700 border-blue-300";

      case "Interview":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";

      case "Offer":
        return "bg-purple-100 text-purple-700 border-purple-300";

      case "Hired":
        return "bg-green-100 text-green-700 border-green-300";

      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this candidate?")) return;

    try {
      await deleteCandidate(id);

      toast.success("Candidate deleted successfully!");

      window.location.reload();
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to delete candidate"
      );
    }
  };

  const handleStageChange = async (id, stage) => {
    try {
      await updateCandidate(id, { stage });

      toast.success("Candidate stage updated!");

      window.location.reload();
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to update candidate"
      );
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-x-auto">

      <table className="w-full">

        <thead className="bg-gray-100">

          <tr>

            <th className="p-4 text-left">Name</th>

            <th className="text-left">Skills</th>

            <th className="text-left">Experience</th>

            <th className="text-left">Stage</th>

            <th className="text-center">Actions</th>

          </tr>

        </thead>

        <tbody>

          {candidates.map((candidate) => {

            const initials = candidate.name
              .split(" ")
              .map((word) => word[0])
              .join("")
              .toUpperCase();

            return (

              <tr
                key={candidate._id}
                className="border-t hover:bg-slate-50 transition-colors duration-200"
              >

                <td className="p-4">

                  <div className="flex items-center gap-3">

                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                      {initials}
                    </div>

                    <span className="font-medium">
                      {candidate.name}
                    </span>

                  </div>

                </td>

                <td>{candidate.skills.join(", ")}</td>

                <td>{candidate.experience} yrs</td>

                <td>

                  <select
                    value={candidate.stage}
                    onChange={(e) =>
                      handleStageChange(
                        candidate._id,
                        e.target.value
                      )
                    }
                    className={`rounded-full px-3 py-1 border text-sm font-semibold ${getStageColor(candidate.stage)}`}
                  >
                    <option>Applied</option>
                    <option>Screening</option>
                    <option>Interview</option>
                    <option>Offer</option>
                    <option>Hired</option>
                  </select>

                </td>

                <td>

                  <div className="flex justify-center gap-4">

                    <Link
                      to={`/candidate/${candidate._id}`}
                      className="text-blue-600 hover:text-blue-800 text-lg"
                    >
                      <FaEye />
                    </Link>

                    <button
                      onClick={() => handleDelete(candidate._id)}
                      className="text-red-600 hover:text-red-800 text-lg"
                    >
                      <FaTrash />
                    </button>

                  </div>

                </td>

              </tr>

            );

          })}

        </tbody>

      </table>

    </div>
  );
}