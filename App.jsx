import React from 'react';

const products = [
  { id: 1, name: "Gaming Mouse", price: 1290, img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500" },
  { id: 2, name: "Mechanical Keyboard", price: 3500, img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500" },
  { id: 3, name: "Wireless Headset", price: 2800, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
  { id: 4, name: "Monitor 24 inch", price: 4500, img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500" },
];

function App() {
  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <h1 className="text-3xl font-bold text-center mb-10 text-gray-800">IT Gadget Shop</h1>
      
      {/* ส่วนแสดงสินค้าโดยใช้ .map() */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((item) => (
          <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
            <img src={item.img} alt={item.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">{item.name}</h2>
              <p className="text-blue-600 font-bold text-lg">ราคา {item.price} บาท</p>
              <button className="mt-4 w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition-colors">
                หยิบใส่ตะกร้า
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
