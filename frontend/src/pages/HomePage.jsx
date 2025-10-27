import React from 'react';
import CarCard from '../components/CarCard';

// Mock data - later this will come from your API
const mockCars = [
  { id: 1, make: 'Toyota', model: 'Camry', year: 2022, pricePerDay: 50, location: 'New York', imageUrl: 'https://images.unsplash.com/photo-1554224311-5328748c0fd5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=60' },
  { id: 2, make: 'Honda', model: 'Accord', year: 2023, pricePerDay: 55, location: 'Los Angeles', imageUrl: 'https://images.unsplash.com/photo-1596769025211-2c6532454d62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=60' },
  { id: 3, make: 'Ford', model: 'Mustang', year: 2021, pricePerDay: 75, location: 'Chicago', imageUrl: 'https://images.unsplash.com/photo-1542282088-fe84a45a7da0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=60' },
  { id: 4, make: 'Tesla', model: 'Model 3', year: 2023, pricePerDay: 90, location: 'San Francisco', imageUrl: 'https://images.unsplash.com/photo-1617704548623-340376564e68?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=60' },
];

const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <div
        className="relative h-[70vh] min-h-[500px] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1533106418989-87423862327c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80')" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">
            Drive Your Next Adventure
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto drop-shadow-md">
            Unbeatable prices, unlimited miles, and flexible booking options. Your perfect car rental is just a click away.
          </p>
          
          {/* Search Form */}
          <div className="mt-8 max-w-4xl mx-auto bg-white/20 backdrop-blur-md p-4 rounded-lg shadow-xl">
            <form className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              <div className="w-full">
                <label htmlFor="location" className="sr-only">Location</label>
                <input type="text" id="location" placeholder="Enter a city or airport" className="w-full p-3 rounded-md bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div className="w-full">
                <label htmlFor="pickup-date" className="sr-only">Pick-up Date</label>
                <input type="date" id="pickup-date" className="w-full p-3 rounded-md bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div className="w-full">
                <label htmlFor="dropoff-date" className="sr-only">Drop-off Date</label>
                <input type="date" id="dropoff-date" className="w-full p-3 rounded-md bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <button type="submit" className="w-full md:col-span-1 bg-blue-600 text-white p-3 rounded-md font-bold text-lg hover:bg-blue-700 transition duration-300">
                Search
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Car Listings Section */}
      <div className="container mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Our Top Vehicles
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {mockCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;