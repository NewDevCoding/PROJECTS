export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Welcome to Memoir44 Squad
        </h1>
        <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            Memoir44Squad is built for fans, by fans. The information here is meant
            to make your gaming experience more enjoyable and convenient.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            Here you can find all the rules for terrain, troops, markers, and special unit
            and army rules all in one easy place.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            On top of that, you now have access to detailed digital setup instructions
            for every official Memoir44 scenario produced as well as many fan-made ones.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          <a
            href="/terrain"
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow transform hover:scale-105"
          >
            <h2 className="text-2xl font-bold text-blue-900 mb-2">Terrain</h2>
            <p className="text-gray-600">Explore all terrain types and their rules</p>
          </a>
          <a
            href="/troops"
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow transform hover:scale-105"
          >
            <h2 className="text-2xl font-bold text-blue-900 mb-2">Troops</h2>
            <p className="text-gray-600">Learn about different unit types</p>
          </a>
          <a
            href="/actions"
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow transform hover:scale-105"
          >
            <h2 className="text-2xl font-bold text-blue-900 mb-2">Actions</h2>
            <p className="text-gray-600">Special actions and rules</p>
          </a>
          <a
            href="/scenarios"
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow transform hover:scale-105"
          >
            <h2 className="text-2xl font-bold text-blue-900 mb-2">Scenarios</h2>
            <p className="text-gray-600">Browse all available scenarios</p>
          </a>
        </div>
      </div>
    </div>
  );
}
