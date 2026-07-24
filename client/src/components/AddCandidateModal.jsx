import { useState } from "react";

export default function AddCandidateModal({
  onClose,
  onSave,
}) {
  const [candidate, setCandidate] = useState({
    name: "",
    email: "",
    phone: "",
    skills: "",
    experience: "",
    stage: "Applied",
    resumeText: "",
  });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
  e.preventDefault();

  setLoading(true);

  try {
    await onSave({
      ...candidate,
      skills: candidate.skills
        .split(",")
        .map((s) => s.trim()),
    });
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">

      <form
        onSubmit={submit}
        className="bg-white p-6 rounded-2xl shadow-2xl border border-slate-200 w-[500px] space-y-4"
      >

        <h2 className="text-2xl font-bold">
          Add Candidate
        </h2>

        <input
          placeholder="Name"
          className="border w-full p-2 rounded"
          onChange={(e) =>
            setCandidate({
              ...candidate,
              name: e.target.value,
            })
          }
        />

        <input
          placeholder="Email"
          className="border w-full p-2 rounded"
          onChange={(e) =>
            setCandidate({
              ...candidate,
              email: e.target.value,
            })
          }
        />

        <input
          placeholder="Phone"
          className="border w-full p-2 rounded"
          onChange={(e) =>
            setCandidate({
              ...candidate,
              phone: e.target.value,
            })
          }
        />

        <input
          placeholder="Skills (React, Node)"
          className="border w-full p-2 rounded"
          onChange={(e) =>
            setCandidate({
              ...candidate,
              skills: e.target.value,
            })
          }
        />

        <input
          type="number"
          placeholder="Experience"
          className="border w-full p-2 rounded"
          onChange={(e) =>
            setCandidate({
              ...candidate,
              experience: Number(e.target.value),
            })
          }
        />

        <textarea
          placeholder="Resume Text"
          className="border w-full p-2 rounded"
          rows="4"
          onChange={(e) =>
            setCandidate({
              ...candidate,
              resumeText: e.target.value,
            })
          }
        />

        <div className="flex justify-end gap-3">

          <button
  type="button"
  onClick={onClose}
  disabled={loading}
  className="border px-4 py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed"
>
  Cancel
</button>

          <button
  type="submit"
  disabled={loading}
  className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400 disabled:cursor-not-allowed"
>
  {loading ? "Saving..." : "Save Candidate"}
</button>

        </div>

      </form>

    </div>
  );
}