const Footer = () => {
  return (
    <footer className="bg-gray-100 mt-auto">
      <div className="container mx-auto px-4 py-6 flex justify-between items-center">
        <p className="text-gray-600">© 2023 SkillSwap. All rights reserved.</p>
        <div className="flex space-x-4">
          <a href="#" className="text-gray-600 hover:text-gray-800">
            About
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-800">
            Contact
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-800">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;