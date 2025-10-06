import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-gray-800">
          SkillSwap
        </Link>
        <nav>
          <ul className="flex space-x-4">
            <li>
              <Link href="/explore" className="text-gray-600 hover:text-gray-800">
                Explore
              </Link>
            </li>
            <li>
              <Link href="/profile" className="text-gray-600 hover:text-gray-800">
                My Profile
              </Link>
            </li>
            <li>
              <Link href="/messages" className="text-gray-600 hover:text-gray-800">
                Messages
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <button className="bg-blue-500 text-white px-4 py-2 rounded-md">
            Login
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;