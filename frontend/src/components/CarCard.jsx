import React from 'react';

const CarCard = ({ car }) => {
  return (
    <div className="border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white">
      <img src={car.imageUrl} alt={`${car.make} ${car.model}`} className="w-full h-56 object-cover" />
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800">{car.make} {car.model}</h3>
        <p className="text-gray-600">{car.year} &bull; {car.location}</p>
        <div className="mt-4 flex justify-between items-center">
          <p className="text-lg font-semibold text-gray-900">
            ${car.pricePerDay} <span className="text-sm font-normal text-gray-500">/ day</span>
          </p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300">
            Rent Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;