import { Link } from "react-router-dom";

export default function RecentCandidates({ candidates }) {

  const recent = [...candidates]
    .sort(
      (a, b) =>
        new Date(b.createdAt) -
        new Date(a.createdAt)
    )
    .slice(0, 5);

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 mb-8">

      <h2 className="text-xl font-bold mb-5">
        Recent Candidates
      </h2>

      {recent.length === 0 ? (

        <p className="text-gray-500">
          No candidates added yet.
        </p>

      ) : (

        <div className="space-y-4">

          {recent.map((candidate) => {

            const initials = candidate.name
              .split(" ")
              .map(word => word[0])
              .join("")
              .toUpperCase();

            return (

              <Link
                key={candidate._id}
                to={`/candidate/${candidate._id}`}
                className="flex justify-between items-center hover:bg-gray-50 rounded-lg p-3 transition"
              >

                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                    {initials}
                  </div>

                  <div>

                    <p className="font-semibold">
                      {candidate.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      {candidate.stage}
                    </p>

                  </div>

                </div>

                <span className="text-blue-600 text-sm">
                  View →
                </span>

              </Link>

            );

          })}

        </div>

      )}

    </div>
  );
}