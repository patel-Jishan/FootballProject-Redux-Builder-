import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getMatches } from "../redux/action";
import { useNavigate } from "react-router-dom";
import MatchCard from "../components/matchCard";

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, isError, footballMatches, isAuth } = useSelector((s) => s);
  const [showLoginPopup, setShowLoginPopup] = useState(false);

  useEffect(() => {
    dispatch(getMatches());
  }, [dispatch]);

  useEffect(() => {
    if (!isAuth) {
      const timer = setTimeout(() => {
        setShowLoginPopup(true);
      }, 3000); // 3 seconds delay

      return () => clearTimeout(timer);
    }
  }, [isAuth]);

  const closePopup = () => {
    setShowLoginPopup(false);
  };

  const goToLogin = () => {
    setShowLoginPopup(false);
    navigate("/login");
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center mt-20">
        <div className="relative">
          <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-teal-500"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <svg className="h-8 w-8 text-teal-600 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </div>
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mt-6 animate-pulse">Loading Live Matches...</h1>
        <div className="flex space-x-1 mt-4">
          <div className="h-2 w-2 bg-teal-500 rounded-full animate-bounce"></div>
          <div className="h-2 w-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="h-2 w-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center mt-20 animate-fade-in">
        <div className="bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-300 rounded-2xl p-10 text-center max-w-lg shadow-2xl">
          <div className="bg-red-500 rounded-full h-20 w-20 mx-auto mb-6 flex items-center justify-center animate-pulse">
            <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-3">Connection Error</h2>
          <p className="text-gray-700 text-lg mb-8">Unable to load match data. Check your connection and try again.</p>
          <button
            onClick={() => dispatch(getMatches())}
            className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 px-8 py-4 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            🔄 Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto relative">
      {/* Login Popup Modal */}
      {showLoginPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full mx-4 transform animate-scale-in">
            {/* Close Button */}
            <button
              onClick={closePopup}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Popup Content */}
            <div className="p-8 text-center">
              <div className="bg-gradient-to-br from-blue-100 to-teal-100 rounded-full h-24 w-24 mx-auto mb-6 flex items-center justify-center">
                <svg className="h-12 w-12 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>

              <h2 className="text-3xl font-black text-gray-900 mb-3">
                🔐 Login Required
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                Sign in to save your favorite matches and get personalized updates!
              </p>

              <div className="space-y-3">
                <button
                  onClick={goToLogin}
                  className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                >
                  Login Now
                </button>
                
                <button
                  onClick={closePopup}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-4 rounded-xl font-semibold text-lg transition-all duration-200"
                >
                  Continue Browsing
                </button>
              </div>

              <p className="text-gray-500 text-sm mt-6">
                Don't have an account?{" "}
                <span
                  onClick={() => {
                    setShowLoginPopup(false);
                    navigate("/signup");
                  }}
                  className="text-teal-600 font-semibold cursor-pointer hover:underline"
                >
                  Sign up here
                </span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TV-Style Header Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-teal-600 to-green-600 rounded-2xl shadow-2xl p-8 mb-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full -ml-24 -mb-24"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="bg-red-500 rounded-full h-4 w-4 animate-pulse"></div>
              <span className="text-white font-bold text-sm uppercase tracking-wider bg-red-500 px-3 py-1 rounded-full">LIVE</span>
            </div>
            <div className="text-blue-500 text-xl font-semibold bg-white bg-opacity-20 px-4 py-2 rounded-full backdrop-blur-sm">
              {footballMatches.length} Matches
            </div>
          </div>
          
          <h1 className="text-5xl font-black text-white mb-3 drop-shadow-lg">
            FOOTBALL MATCHES
          </h1>
          <p className="text-white text-xl font-medium opacity-90">
            Live scores and match updates
          </p>
          <div className="h-1.5 w-40 bg-white rounded-full mt-4 shadow-lg"></div>
        </div>
      </div>

      {/* Stats Bar - TV Style */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg transform hover:scale-105 transition-all duration-200">
          <div className="text-4xl font-black mb-2 ">{footballMatches.length}</div>
          <div className="text-sm font-semibold opacity-90 uppercase tracking-wide">Total Matches</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg transform hover:scale-105 transition-all duration-200">
          <div className="text-4xl font-black mb-2">
            {footballMatches.filter(m => parseInt(m.team1goals) > parseInt(m.team2goals) || parseInt(m.team2goals) > parseInt(m.team1goals)).length}
          </div>
          <div className="text-sm font-semibold opacity-90 uppercase tracking-wide">Completed</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg transform hover:scale-105 transition-all duration-200">
          <div className="text-4xl font-black mb-2">
            {footballMatches.reduce((acc, m) => acc + parseInt(m.team1goals) + parseInt(m.team2goals), 0)}
          </div>
          <div className="text-sm font-semibold opacity-90 uppercase tracking-wide">Total Goals</div>
        </div>
      </div>

      {footballMatches.length === 0 ? (
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-16 text-center border-2 border-dashed border-gray-300 shadow-inner">
          <div className="bg-gray-200 rounded-full h-24 w-24 mx-auto mb-6 flex items-center justify-center">
            <svg className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
          </div>
          <h3 className="text-3xl font-bold text-gray-700 mb-3">No Matches Available</h3>
          <p className="text-gray-500 text-lg">Check back later for upcoming matches</p>
        </div>
      ) : (
        <div className="space-y-5">
          {footballMatches.map((match, index) => (
            <div 
              key={match.match_id} 
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <MatchCard match={match} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}