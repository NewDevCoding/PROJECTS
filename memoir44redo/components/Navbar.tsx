import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-900 to-purple-900 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-blue-900">M44</span>
            </div>
            <span className="text-xl font-bold">Memoir44 Squad</span>
          </Link>
          <ul className="flex space-x-6">
            <li>
              <Link href="/terrain" className="hover:text-yellow-300 transition-colors font-medium">
                Terrain
              </Link>
            </li>
            <li>
              <Link href="/troops" className="hover:text-yellow-300 transition-colors font-medium">
                Troops
              </Link>
            </li>
            <li>
              <Link href="/actions" className="hover:text-yellow-300 transition-colors font-medium">
                Actions
              </Link>
            </li>
            <li>
              <Link href="/scenarios" className="hover:text-yellow-300 transition-colors font-medium">
                Scenarios
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}


