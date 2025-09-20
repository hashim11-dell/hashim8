export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6">
      {/* Heading */}
      <h1 className="text-4xl font-bold text-blue-600 mb-4">
        Welcome to My Next.js 15 Website
      </h1>

      {/* Subtitle */}
      <p className="text-lg text-gray-700 mb-6">
        Ye mera simple Home Page hai jo Next.js 15 aur Tailwind CSS ka use karke bana hai.
      </p>

      {/* Image */}
      <div className="w-full max-w-md">
        <img
          src="/pic.jpg" // apni image ka naam yahan rakho (public folder me hona chahiye)
          alt="Sample Website"
          className="rounded-2xl shadow-lg w-full"
        />
      </div>
    </main>
  );
}
