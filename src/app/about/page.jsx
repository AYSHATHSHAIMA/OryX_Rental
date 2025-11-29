export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-4xl font-bold text-center mb-6 text-green-600">
          About Us
        </h1>
        <div className="bg-white rounded-lg shadow-lg p-8 space-y-4 text-gray-700">
          <p className="text-lg leading-relaxed">
            Welcome to Property Rental, your trusted partner in finding the perfect home away from home. 
            We connect property owners with travelers and renters, making the booking process seamless and secure.
          </p>
          <p className="text-lg leading-relaxed">
            Our platform offers a curated selection of verified properties, from cozy apartments to luxurious villas. 
            Whether you're planning a weekend getaway or a long-term stay, we have the perfect place for you.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl mb-2"></div>
              <h3 className="font-semibold text-green-700 mb-1">Quality Properties</h3>
              <p className="text-sm text-gray-600">Handpicked and verified listings</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl mb-2"></div>
              <h3 className="font-semibold text-green-700 mb-1">Easy Booking</h3>
              <p className="text-sm text-gray-600">Simple and secure process</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl mb-2"></div>
              <h3 className="font-semibold text-green-700 mb-1">24/7 Support</h3>
              <p className="text-sm text-gray-600">We're here to help anytime</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
