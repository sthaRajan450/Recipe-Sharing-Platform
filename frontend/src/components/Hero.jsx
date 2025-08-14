import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="h-full w-full grid grid-cols-1 md:grid-cols-2 space-y-6 place-content-center items-center  ">
      <div className=" space-y-6 mt-10 sm:mt-5 ">
        <h1 className="text-4xl text-center  sm:text-left sm:mt-40 md:mt-10 md:text-6xl font-extrabold text-gray-800 uppercase leading-tight">
          Learn. Cook. Share. <br />
          <span className="text-blue-600">Cooking Made Easy.</span>
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed hidden  sm:hidden md:block">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto
          fuga molestias error modi voluptate necessitatibus, debitis non
          dolorem quasi cumque. Impedit sed in totam aspernatur accusamus
          delectus doloribus alias aliquam maiores voluptatem nemo commodi.
        </p>

        <Link  to="/recipes" className="bg-blue-600  w-full md:w-1/2  hover:bg-blue-700 text-white px-6 py-3 rounded-full cursor-pointer shadow-lg transform transition-all duration-300 hover:scale-105 text-lg">
          Browse Recipes
        </Link>
      </div>

      <div className="flex justify-center items-center  ">
        <img
          src="images/food.png"
          alt="Delicious food"
          className="w-[80%] rounded-2xl  transition-transform duration-500 hover:scale-105"
        />
      </div>
    </section>
  );
};

export default Hero;
