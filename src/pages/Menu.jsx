import MenuHeroSection from "./MenuHeroSection";

import { Link } from "react-router-dom";

import bakeryimg from "../assets/bakery.webp";

import nakeen from "../assets/namkeen.jpg";

import sweet from "../assets/sweetnew.jpeg";

import snack from "../assets/snacks.jpg";

const Menu = () => {
  return (
    <div className="mb-36">
      <MenuHeroSection />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10 mx-5 md:mx-16 lg:mx-20 my-10">
        {/* Card 01 */}
        <div className="w-full h-full mb-10 hover:scale-105 transition-all">
          <Link to="/namkeen">
            <img
              className="w-full h-72 object-cover rounded-2xl shadow-xl"
              src={nakeen}
              alt="Namkeen"
            />
          </Link>
          <h1 className="text-center mb-3 font-bold text-xl">Namkeen</h1>
          <p className="text-center px-2">
            From crispy kachoris, samosa, and pakodas to the desi Mumbai Pav
            Bhaji, we serve every iconic Indian street food in Dubai; bold,
            spicy, and bursting with flavor.
          </p>
        </div>

        {/* Card 02 */}
        <div className="w-full h-full mb-10 hover:scale-105 transition-all">
          <Link to="/bakery">
            <img
              className="w-full h-72 object-cover rounded-2xl shadow-xl"
              src={bakeryimg}
              alt="Bakery"
            />
          </Link>
          <h1 className="text-center mb-3 font-bold text-xl">Bakery</h1>
          <p className="text-center px-2">
            From fresh loaves and buns to creamy pastries and flavored cakes,
            our bakery menu blends taste with pure indulgence.
          </p>
        </div>

        {/* Card 03 */}
        <div className="w-full h-full mb-10 hover:scale-105 transition-all">
          <Link to="/sweets">
            <img
              className="w-full h-72 object-cover rounded-2xl shadow-xl"
              src={sweet}
              alt="Sweets"
            />
          </Link>
          <h1 className="text-center mb-3 font-bold text-xl">Sweet</h1>
          <p className="text-center px-2">
            Taste the pure richness of traditional Indian sweets crafted with
            love, premium ingredients, and authentic heritage.
          </p>
        </div>

        {/* Card 04 */}
        <div className="w-full h-full mb-10 hover:scale-105 transition-all">
          <Link to="/snacks">
            <img
              className="w-full h-72 object-cover rounded-2xl shadow-xl"
              src={snack}
              alt="Snacks"
            />
          </Link>
          <h1 className="text-center mb-3 font-bold text-xl">Snacks</h1>
          <p className="text-center px-2">
            Burgers, sandwiches, pizzas, rolls — the perfect blend of cheesy,
            crunchy, and flavorful snacking goodness.
          </p>
        </div>

        {/* Download Button Row */}
        <div className="flex justify-center w-full items-center mt-5 md:mt-10 col-span-1 md:col-span-2">
          <Link
            to=""
            target="_blank"
            download
            className="px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Download food menu
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Menu;
