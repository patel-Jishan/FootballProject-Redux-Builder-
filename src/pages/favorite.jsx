import { useSelector } from "react-redux";
import MatchCard from "../components/matchCard";

export default function Favorites() {
  const fav = useSelector((state) => state.favorites);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center space-x-3 mb-2">
          <svg
            className="h-8 w-8 text-yellow-500"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <h1 className="text-3xl font-bold text-gray-800">Favorite Matches</h1>
        </div>
        <p className="text-gray-600">Your collection of saved matches</p>
        <div className="h-1 w-32 bg-yellow-500 rounded mt-2"></div>
      </div>

      {fav.length === 0 ? (
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-12 text-center border border-yellow-200">
          <svg
            className="mx-auto h-20 w-20 text-yellow-400 mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
            />
          </svg>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No Favorites Yet</h2>
          <p className="text-gray-600 mb-6">
            Start adding matches to your favorites by clicking the "Add to Favorites" button on any match card.
          </p>
          <a
            href="/"
            className="inline-block bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Browse Matches
          </a>
        </div>
      ) : (
        <div>
          <div className="mb-4 px-4 py-2 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800">
              <span className="font-semibold">{fav.length}</span> {fav.length === 1 ? 'match' : 'matches'} in your favorites
            </p>
          </div>
          <div className="space-y-4">
            {fav.map((match) => (
              <MatchCard key={match.match_id} match={match} removeBtn={true} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}