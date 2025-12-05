import { useDispatch } from "react-redux";
import { addFavorite, removeFavorite } from "../redux/action";
import { useNavigate } from "react-router-dom";

export default function MatchCard({ match, removeBtn = false }) {
  let  dispatch = useDispatch();
  let  navigate = useNavigate();

  const handleFavorite = () => {
    if (removeBtn) {
      dispatch(removeFavorite(match.match_id));
    } else {
      dispatch(addFavorite(match));
    }
  };

  let team1Score = parseInt(match.team1goals);
  let team2Score = parseInt(match.team2goals);
  let isTeam1Winner = team1Score > team2Score;
  let isTeam2Winner = team2Score > team1Score;

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-gray-100 hover:border-teal-400 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      {/* TV-Style Top Bar */}
      <div className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 px-6 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-white text-xs font-bold uppercase tracking-wider">Match {match.round}</span>
          </div>
          <span className="text-gray-400 text-xs">•</span>
          <span className="text-gray-300 text-xs font-semibold">{match.year}</span>
        </div>
        
        <button
          onClick={handleFavorite}
          className={`${
            removeBtn
              ? "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
              : "bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600"
          } text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg transform hover:scale-105 transition-all duration-200`}
        >
          {removeBtn ? "★ Remove" : "☆ Favorite"}
        </button>
      </div>

      {/* Main Score Display - TV Broadcast Style */}
      <div className="bg-gradient-to-br from-blue-50 via-white to-teal-50 p-8">
        <div className="flex items-center justify-between">
          {/* Team 1 */}
          <div className="flex-1 text-center">
            <div className={`transform transition-all duration-300 ${isTeam1Winner ? 'scale-110' : ''}`}>
              <div className="mb-3">
                <h3 className={`text-2xl font-black uppercase tracking-tight ${
                  isTeam1Winner ? 'text-green-600' : 'text-gray-700'
                }`}>
                  {match.team1}
                </h3>
              </div>
              <div className={`inline-block ${
                isTeam1Winner 
                  ? 'bg-gradient-to-br from-green-500 to-green-600 shadow-2xl' 
                  : 'bg-gradient-to-br from-gray-600 to-gray-700 shadow-lg'
              } rounded-2xl px-8 py-6 min-w-[100px] transform transition-all duration-300`}>
                <div className={`text-6xl font-black text-white ${isTeam1Winner ? 'animate-pulse' : ''}`}>
                  {match.team1goals}
                </div>
              </div>
              {isTeam1Winner && (
                <div className="mt-3">
                  <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                    Winner
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* VS Divider */}
          <div className="flex-shrink-0 mx-8">
            <div className="bg-gradient-to-br from-slate-700 to-slate-800 rounded-full h-16 w-16 flex items-center justify-center shadow-xl transform hover:rotate-180 transition-transform duration-500">
              <span className="text-white font-black text-xl">VS</span>
            </div>
          </div>

          {/* Team 2 */}
          <div className="flex-1 text-center">
            <div className={`transform transition-all duration-300 ${isTeam2Winner ? 'scale-110' : ''}`}>
              <div className="mb-3">
                <h3 className={`text-2xl font-black uppercase tracking-tight ${
                  isTeam2Winner ? 'text-green-600' : 'text-gray-700'
                }`}>
                  {match.team2}
                </h3>
              </div>
              <div className={`inline-block ${
                isTeam2Winner 
                  ? 'bg-gradient-to-br from-green-500 to-green-600 shadow-2xl' 
                  : 'bg-gradient-to-br from-gray-600 to-gray-700 shadow-lg'
              } rounded-2xl px-8 py-6 min-w-[100px] transform transition-all duration-300`}>
                <div className={`text-6xl font-black text-white ${isTeam2Winner ? 'animate-pulse' : ''}`}>
                  {match.team2goals}
                </div>
              </div>
              {isTeam2Winner && (
                <div className="mt-3">
                  <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                    Winner
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Match Stats Bar */}
        <div className="mt-6 flex justify-center space-x-6">
          <div className="bg-white rounded-xl px-4 py-2 shadow-md border border-gray-200">
            <div className="text-xs text-gray-500 uppercase font-semibold">Total Goals</div>
            <div className="text-2xl font-black text-teal-600">{team1Score + team2Score}</div>
          </div>
          <div className="bg-white rounded-xl px-4 py-2 shadow-md border border-gray-200">
            <div className="text-xs text-gray-500 uppercase font-semibold">Goal Diff</div>
            <div className="text-2xl font-black text-purple-600">{Math.abs(team1Score - team2Score)}</div>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4">
        <button
          onClick={() => navigate(`/match/${match.match_id}`)}
          className="w-full bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white py-4 rounded-xl font-bold text-lg uppercase tracking-wider shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200"
        >
          📊 View Full Details
        </button>
      </div>
    </div>
  );
}