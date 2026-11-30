import React, { useState } from 'react';
import './ProductList.css';
import CartItem from './CartItem';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  // Calculate total quantity of items in cart dynamically
  const calculateTotalQuantity = () => {
    return cartItems ? cartItems.reduce((total, item) => total + item.quantity, 0) : 0;
  };

  const plantsArray = [
    {
      category: 'Air Purifying Plants',
      plants: [
        {
          name: 'Snake Plant',
          image: 'https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg',
          description: 'Produces oxygen at night, improving air quality.',
          cost: '$15',
        },
        {
          name: 'Spider Plant',
          image: 'https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg',
          description: 'Filters formaldehyde and xylene from the air.',
          cost: '$12',
        },
        {
          name: 'Peace Lily',
          image: 'https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg',
          description: 'Removes mold spores and purifies indoor air.',
          cost: '$18',
        },
        {
          name: 'Boston Fern',
          image: 'https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg',
          description: 'Adds humidity to the air and removes toxins.',
          cost: '$20',
        },
        {
          name: 'Rubber Plant',
          image: 'https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg',
          description: 'Easy to care for and effective at removing toxins.',
          cost: '$17',
        },
        {
          name: 'Aloe Vera',
          image: 'https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg',
          description: 'Purifies the air and has healing gel for skin.',
          cost: '$14',
        },
      ],
    },
    {
      category: 'Aromatic Fragrant Plants',
      plants: [
        {
          name: 'Lavender',
          image: 'https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?q=80&w=1074&auto=format&fit=crop',
          description: 'Calming scent, used in aromatherapy.',
          cost: '$20',
        },
        {
          name: 'Jasmine',
          image: 'https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?q=80&w=1170&auto=format&fit=crop',
          description: 'Sweet fragrance, promotes relaxation.',
          cost: '$18',
        },
        {
          name: 'Rosemary',
          image: 'https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg',
          description: 'Invigorating scent, often used in cooking.',
          cost: '$15',
        },
        {
          name: 'Mint',
          image: 'https://cdn.pixabay.com/photo/2016/01/07/18/16/mint-1126282_1280.jpg',
          description: 'Refreshing aroma, used in teas and cooking.',
          cost: '$12',
        },
        {
          name: 'Lemon Balm',
          image: 'https://cdn.pixabay.com/photo/2019/09/16/07/41/balm-4480134_1280.jpg',
          description: 'Citrusy scent, relieves stress and promotes sleep.',
          cost: '$14',
        },
        {
          name: 'Hyacinth',
          image: 'https://cdn.pixabay.com/photo/2019/04/07/20/20/hyacinth-4110726_1280.jpg',
          description: 'Beautiful flowering plant known for its fragrant blooms.',
          cost: '$22',
        },
      ],
    },
    {
      category: 'Low Maintenance Plants',
      plants: [
        {
          name: 'ZZ Plant',
          image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?q=80&w=464&auto=format&fit=crop',
          description: 'Thrives in low light and requires minimal watering.',
          cost: '$25',
        },
        {
          name: 'Pothos',
          image: 'https://cdn.pixabay.com/photo/2018/11/15/10/32/plants-3816945_1280.jpg',
          description: 'Tolerates neglect and can grow in various conditions.',
          cost: '$10',
        },
        {
          name: 'Cast Iron Plant',
          image: 'https://cdn.pixabay.com/photo/2017/02/16/18/04/cast-iron-plant-2072008_1280.jpg',
          description: 'Hardy plant that tolerates low light and neglect.',
          cost: '$20',
        },
        {
          name: 'Succulents',
          image: 'https://cdn.pixabay.com/photo/2016/11/21/16/05/cacti-1846147_1280.jpg',
          description: 'Drought-tolerant plants with unique shapes and colors.',
          cost: '$18',
        },
        {
          name: 'Aglaonema',
          image: 'https://cdn.pixabay.com/photo/2014/10/10/04/27/aglaonema-482915_1280.jpg',
          description: 'Requires minimal care and adds color to indoor spaces.',
          cost: '$22',
        },
        {
          name: 'Jade Plant',
          image: 'https://cdn.pixabay.com/photo/2015/04/10/17/03/pots-716579_1280.jpg',
          description: 'Long-lived succulent that thrives on infrequent watering.',
          cost: '$16',
        },
      ],
    },
  ];

  const handleHomeClick = (e) => {
    e.preventDefault();
    onHomeClick();
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleAddToCart = (product) => {
    dispatch(addItem(product));
    setAddedToCart((prevState) => ({
      ...prevState,
      [product.name]: true,
    }));
  };

  // Check if item is currently in the Redux cart (re-enables button if removed from cart)
  const isItemInCart = (plantName) => {
    return cartItems.some((item) => item.name === plantName);
  };

  return (
    <div>
      {/* Navbar shown on both Product Listing and Cart pages */}
      <div className="navbar" style={{ backgroundColor: '#4CAF50', color: '#fff', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="tag">
          <div className="luxury" style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={handleHomeClick}>
            <img src="https://cdn.pixabay.com/photo/2020/08/05/13/12/eco-5465432_1280.png" alt="Paradise Nursery Logo" style={{ width: '50px', height: '50px', borderRadius: '50%' }} />
            <div>
              <h3 style={{ color: 'white', margin: 0 }}>Paradise Nursery</h3>
              <i style={{ color: 'white', fontSize: '0.9rem' }}>Where Green Meets Serenity</i>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '30px', fontSize: '1.2rem' }}>
          <a href="#home" onClick={handleHomeClick} style={{ color: 'white', textDecoration: 'none' }}>Home</a>
          <a href="#plants" onClick={handlePlantsClick} style={{ color: 'white', textDecoration: 'none' }}>Plants</a>
          <a href="#cart" onClick={handleCartClick} style={{ color: 'white', textDecoration: 'none', position: 'relative', display: 'flex', alignItems: 'center' }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" height="40" width="40">
              <circle cx="80" cy="216" r="12" fill="white" />
              <circle cx="184" cy="216" r="12" fill="white" />
              <path d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8" fill="none" stroke="#faf9f9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="14" />
            </svg>
            <span style={{ position: 'absolute', top: '8px', right: '13px', fontSize: '0.9rem', fontWeight: 'bold', color: 'white' }}>
              {calculateTotalQuantity()}
            </span>
          </a>
        </div>
      </div>

      {/* Toggle between Product Grid and Shopping Cart */}
      {!showCart ? (
        <div className="product-grid" style={{ padding: '20px 40px' }}>
          {plantsArray.map((categoryObj, index) => (
            <div key={index} style={{ marginBottom: '40px' }}>
              <h1 style={{ textAlign: 'center', borderBottom: '2px solid #4CAF50', paddingBottom: '10px', marginBottom: '25px' }}>
                {categoryObj.category}
              </h1>
              <div className="product-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px' }}>
                {categoryObj.plants.map((plant, plantIndex) => {
                  const alreadyAdded = addedToCart[plant.name] && isItemInCart(plant.name);
                  return (
                    <div className="product-card" key={plantIndex} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px', textAlign: 'center', backgroundColor: '#fff', boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}>
                      <img src={plant.image} alt={plant.name} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '6px' }} />
                      <h3 style={{ margin: '12px 0 6px' }}>{plant.name}</h3>
                      <p style={{ color: '#e74c3c', fontWeight: 'bold', fontSize: '1.1rem', margin: '4px 0' }}>{plant.cost}</p>
                      <p style={{ fontSize: '0.95rem', color: '#555', minHeight: '40px' }}>{plant.description}</p>
                      <button
                        onClick={() => handleAddToCart(plant)}
                        disabled={alreadyAdded}
                        style={{
                          marginTop: '10px',
                          padding: '10px 20px',
                          border: 'none',
                          borderRadius: '5px',
                          backgroundColor: alreadyAdded ? '#9e9e9e' : '#4CAF50',
                          color: 'white',
                          cursor: alreadyAdded ? 'not-allowed' : 'pointer',
                          fontSize: '1rem',
                        }}
                      >
                        {alreadyAdded ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
