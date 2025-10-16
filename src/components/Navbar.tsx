const Navbar = () => {
  return (
    <div className="w-full py-2 bg-white border-b border-gray-200  flex  justify-between items-center px-50 fixed top-0 z-50">
      <div className="container mx-auto flex gap-20 items-center">
        <h1 className="text-xl ">
          {" "}
          <span className="font-bold">Wander</span> Travels
        </h1>

        <ul className="flex space-x-10 items-center font-light text-sm">
          <li className="hover:text-green-500 cursor-pointer">
            Holidays & Tours
          </li>
          <li className="hover:text-green-500 cursor-pointer">
            Success Stories
          </li>
          <li className="hover:text-green-500 cursor-pointer">About us</li>
          <li className="hover:text-green-500 cursor-pointer">FAQ</li>
        </ul>
      </div>

      <div className="flex items-center gap-4  w-1/4 justify-end">
        <a className="bg-green-500 text-white text-sm font-bold px-6 py-3 rounded-full hover:bg-green-600 transition cursor-pointer">
            Get a Quote
        </a>
        <a className="text-sm font-bold px-6 py-3 rounded-full hover:bg-gray-100 transition cursor-pointer">
            Contact Us
        </a>
        
      </div>
    </div>
  );
};

export default Navbar;
