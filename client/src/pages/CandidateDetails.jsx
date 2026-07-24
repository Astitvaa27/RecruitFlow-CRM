import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getCandidate,
  updateCandidate,
} from "../services/candidateService";
import { analyzeResume } from "../services/aiService";
import toast from "react-hot-toast";

export default function CandidateDetails() {
  const { id } = useParams();

  const [candidate, setCandidate] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    loadCandidate();
  }, []);

  const loadCandidate = async () => {
    const data = await getCandidate(id);

    setCandidate(data);
    setNotes(data.notes || "");
  };

  const runAI = async () => {
    setLoadingAI(true);

    try {
      const result = await analyzeResume(candidate.resumeText);

      setAnalysis(result);

      toast.success("AI analysis completed!");
    } catch (err) {
      console.error(err);

      toast.error(
        err.response?.data?.message || "AI analysis failed."
      );
    } finally {
      setLoadingAI(false);
    }
  };

  const saveNotes = async () => {
    try {
      await updateCandidate(candidate._id, {
        notes,
      });

      toast.success("Notes saved!");

      setCandidate({
        ...candidate,
        notes,
      });
    } catch (err) {
      console.error(err);

      toast.error("Failed to save notes.");
    }
  };

  if (!candidate) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>

      <h1 className="text-3xl font-bold mb-6">
        {candidate.name}
      </h1>

      {/* Candidate Details */}

      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">

        <p>
          <b>Email:</b> {candidate.email}
        </p>

        <p>
          <b>Phone:</b> {candidate.phone}
        </p>

        <p>
          <b>Experience:</b> {candidate.experience} yrs
        </p>

        <p>
          <b>Skills:</b> {candidate.skills.join(", ")}
        </p>

        <p className="mt-4 whitespace-pre-wrap">
          {candidate.resumeText}
        </p>

      </div>

      {/* AI Button */}

      <button
        onClick={runAI}
        disabled={loadingAI}
        className="mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg text-white px-5 py-3 rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {loadingAI
          ? "Analyzing Resume..."
          : "Analyze Resume with AI"}
      </button>

      {/* AI Analysis */}

      {analysis && (

        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 mt-8 p-6">

          <h2 className="text-2xl font-bold mb-4">
            AI Analysis
          </h2>

          <p>
            <b>Summary:</b>
          </p>

          <p className="mb-4">
            {analysis.summary}
          </p>

          <p>
            <b>Key Skills</b>
          </p>

          <ul className="list-disc ml-6 mb-4">
            {analysis.keySkills?.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>

          <p>
            <b>Strengths</b>
          </p>

          <ul className="list-disc ml-6 mb-4">
            {analysis.strengths?.map((strength) => (
              <li key={strength}>{strength}</li>
            ))}
          </ul>

          <p>
            <b>Weaknesses</b>
          </p>

          <ul className="list-disc ml-6 mb-4">
            {analysis.weaknesses?.map((weakness) => (
              <li key={weakness}>{weakness}</li>
            ))}
          </ul>

          <p className="text-xl font-bold text-green-700">
            Recommendation: {analysis.recommendation}
          </p>

        </div>

      )}

      {/* Recruiter Notes */}

      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 mt-8 p-6">

        <h2 className="text-2xl font-bold mb-4">
          Recruiter Notes
        </h2>

        <textarea
          rows={6}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Write interview notes..."
        />

        <button
          onClick={saveNotes}
          className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition-all"
        >
          Save Notes
        </button>

      </div>

    </div>
  );
}