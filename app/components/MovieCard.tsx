import FavoriteButton from "./FavoriteButton";

interface Product {
  id: number;
  title: string;
  description: string;
}

export default function MovieCard({ movie }: { movie: Product }) {
  return (
    <div className="border p-4 rounded-lg shadow-md flex flex-col">
      <div className="flex-grow">
        <h2 className="text-xl font-semibold">{movie.title}</h2>
        <p className="text-gray-600 mt-2">{movie.description}</p>
      </div>
      <FavoriteButton />
    </div>
  );
}
