import MovieCard from "@/app/components/MovieCard";

interface Product {
  id: number;
  title: string;
  description: string;
}

interface ApiResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export default async function MoviesPage() {
  const res = await fetch("https://dummyjson.com/products?limit=10");
  const data: ApiResponse = await res.json();
  const movies = data.products;

  return (
    <main className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">Top Movies</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </main>
  );
}
