import { useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";

export default function MatchDetails() {
  const { id } = useParams();
  const nav = useNavigate();

  const match = useSelector((s) =>
    s.footballMatches.find((m) => m.match_id === id)
  );

  if (!match)
    return (
      <div className="flex flex-col items-center justify-center mt-20">
        <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center max-w-md">
          <svg
            className="mx-auto h-16 w-16 text-red-400 mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Match Not Found</h2>
          <p className="text-gray-600 mb-6">The match you're looking for doesn't exist.</p>
          <button
            onClick={() => nav("/")}
            className="bg-teal-600 hover:bg-teal-700 px-6 py-3 text-white rounded-lg font-medium transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Match Details</h2>
          <div className="h-1 w-20 bg-teal-600 rounded"></div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-lg p-6 mb-6">
          <div className="flex justify-between items-center">
            <div className="text-center flex-1">
              <p className="text-sm text-gray-600 mb-2">Team 1</p>
              <p className="text-2xl font-bold text-gray-800">{match.team1}</p>
              <p className="text-4xl font-bold text-blue-600 mt-2">{match.team1goals}</p>
            </div>
            
            <div className="mx-6 text-3xl font-bold text-gray-400">VS</div>
            
            <div className="text-center flex-1">
              <p className="text-sm text-gray-600 mb-2">Team 2</p>
              <p className="text-2xl font-bold text-gray-800">{match.team2}</p>
              <p className="text-4xl font-bold text-blue-600 mt-2">{match.team2goals}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500 mb-1">Year</p>
            <p className="text-xl font-semibold text-gray-800">{match.year}</p>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500 mb-1">Round</p>
            <p className="text-xl font-semibold text-gray-800">{match.round}</p>
          </div>
        </div>

        <button
          className="w-full bg-teal-600 hover:bg-teal-700 mt-6 px-6 py-3 text-white rounded-lg font-medium transition-colors"
          onClick={() => nav("/")}
        >
          Back to Matches
        </button>
      </div>
    </div>
  );
}