import React, { useState, useEffect } from 'react';
import '../App.css';

const myproducts=[
  {
    id: 1,
    name: 'Red Roses',
    price: 700,
    image: 'https://www.fnp.com/images/pr/l/v20231117183645/forever-yours-red-rose-bouquet_1.jpg',
  },
  {
    id: 2,
    name: 'Luxe Floral',
    price: 1500,
    image: 'https://d3cif2hu95s88v.cloudfront.net/live-site-2016/product-image/dad/17484211311-600x600.jpg',
  },
  {
    id: 3,
    name: 'Orchid Oasis',
    price: 800,
    image: 'data:image/jpeg;base64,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',
  },
  {
    id: 4,
    name: 'Pink Gerbera',
    price: 850,
    image: 'https://cdn.igp.com/f_auto,q_auto,t_pnopt19prodlp/products/p-bouquet-of-10-pink-gerberas-6646-1.jpg',
  },
  {
    id: 5,
    name: 'Garden Delight',
    price: 2500,
    image: 'https://floristchennai.com/cdn/shop/files/WhatsAppImage2024-07-28at09.01.04_fa898ff7_large.jpg?v=1722154028',
  },
  {
    id: 6,
    name: 'Yellow Symphony',
    price: 900,
    image: 'https://imgcdn.floweraura.com/DSC_3628.jpg',
  },
  {
    id: 7,
    name: 'Garden Splendor',
    price: 200,
    image: 'https://image.floranext.com/shared/catalog/product/F/C/FC2PK-33WD2.png.webp?h=700&w=700&r=255&g=255&b=255',
  },
  {
    id: 8,
    name: 'Floral Symphony',
    price: 2900,
    image: 'https://www.fnp.com/images/pr/l/v20231214112221/wondrous-beauty-floral-bouquet_1.jpg',
  },
  {
    id: 9,
    name: 'Red Gypso Vase',
    price: 1500,
    image: 'https://d3cif2hu95s88v.cloudfront.net/live-site-2016/product-image/Jewellery/171144064386-350x350.jpg',
  },
  {
    id: 10,
    name: 'Snow White Bouquet',
    price: 1300,
    image: 'https://d3cif2hu95s88v.cloudfront.net/live-site-2016/product-image/2023/16710920243-600x600.jpg',
  },
  {
    id: 11,
    name: 'Pink Carnations Bouquet',
    price: 1100,
    image: 'https://d3cif2hu95s88v.cloudfront.net/live-site-2016/product-image/25thfeb/pink-and-white-tales-350x350.JPG',
  },
  {
    id: 12,
    name: 'Roses on Exotic Box',
    price: 2300,
    image: 'https://d3cif2hu95s88v.cloudfront.net/live-site-2016/product-image/2022018/16685128711-600x600.jpg',
  },
];
const CART_STORAGE_KEY = 'myCart';

const Product = () => {
  const [cart, setCart] = useState(() => {
    // Load initial cart from localStorage or fallback to empty array
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Sync cart changes to localStorage
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const itemExists = prevCart.find((item) => item.id === product.id);
      if (itemExists) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const increaseQuantity = (productId) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const reduceQuantity = (productId) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  return (
    <div className="container py-5">
      <h1 className="mb-5 text-uppercase text-center">Products</h1>
      <div className="row g-4">
        {myproducts.map((product) => (
          <div key={product.id} className="col-md-4">
            <div className="card h-100 ">
              <img
                src={product.image}
                alt={product.name}
                className="card-img-top"
                style={{ objectFit: 'cover', height: '330px'}}
              />
              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <h5 className="card-title text-center fs-3">{product.name}</h5>
                  <p className="card-text text-center" style={{marginTop: '20px'}}> Price: ${product.price.toFixed(2)}</p>
                  <p className='text-center'>★★★★☆</p>
                </div>
                <button
                  className="btn btn-dark mt-auto "
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <hr className="my-5" />

      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p className="text-muted">Your cart is empty.</p>
      ) : (
        <ul className="list-group">
          {cart.map((item) => (
            <li
              key={item.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <strong>{item.name}</strong> × {item.quantity} = $
                {(item.quantity * item.price).toFixed(2)}
              </div>
              <div>
                <button
                  className="btn btn-outline-success btn-sm me-2"
                  onClick={() => increaseQuantity(item.id)}
                  title="Increase quantity by 1"
                >
                  +
                </button>
                <button
                  className="btn btn-outline-warning btn-sm me-2"
                  onClick={() => reduceQuantity(item.id)}
                  title="Reduce quantity by 1"
                >
                  -
                </button>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => removeFromCart(item.id)}
                  title="Remove from cart"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};


export default Product;
