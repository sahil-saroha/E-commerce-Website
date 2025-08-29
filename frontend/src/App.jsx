import React, { useState, useEffect } from 'react';

// Helper component for Icons
const Icon = ({ children, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {children}
  </svg>
);

const ShoppingCartIcon = () => (
    <Icon>
        <circle cx="9" cy="21" r="1"></circle>
        <circle cx="20" cy="21" r="1"></circle>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </Icon>
);

const UserIcon = () => (
    <Icon>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
    </Icon>
);

const SearchIcon = () => (
    <Icon>
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </Icon>
);

// --- Components ---

const Header = () => (
  <nav className="navbar navbar-expand-lg navbar-light bg-light sticky-top shadow-sm">
    <div className="container">
      <a className="navbar-brand fw-bold" href="#">Aura</a>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav mx-auto">
          <li className="nav-item">
            <a className="nav-link active" aria-current="page" href="#">Home</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">Shop</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">New Arrivals</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">Contact</a>
          </li>
        </ul>
        <div className="d-flex align-items-center">
            <a href="#" className="text-dark me-3"><SearchIcon /></a>
            <a href="#" className="text-dark me-3"><UserIcon /></a>
            <a href="#" className="text-dark"><ShoppingCartIcon /></a>
        </div>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <div className="container-fluid bg-light py-5" style={{ 
      backgroundImage: 'url(https://placehold.co/1920x800/e2e8f0/64748b?text=Luxe+Collection)',
      backgroundSize: 'cover',
      backgroundPosition: 'center' 
    }}>
    <div className="container text-center py-5">
      <h1 className="display-4 fw-bold text-white">New Season Arrivals</h1>
      <p className="lead text-white-50 mb-4">Check out all the new trends</p>
      <a href="#" className="btn btn-dark btn-lg">Shop Now</a>
    </div>
  </div>
);

const ProductCard = ({ product }) => (
  <div className="col-md-6 col-lg-3 mb-4">
    <div className="card h-100 border-0 shadow-sm product-card">
      <img src={product.image} className="card-img-top" alt={product.name} />
      <div className="card-body text-center">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text text-muted">{product.category}</p>
        <p className="card-text fw-bold">${product.price.toFixed(2)}</p>
        <a href="#" className="btn btn-outline-dark">Add to Cart</a>
      </div>
    </div>
  </div>
);

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Fetch products from our backend
        fetch('http://localhost:3001/api/products')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                setProducts(data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching products:", error);
                setError(error.message);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="text-center p-5"><div className="spinner-border" role="status"><span className="visually-hidden">Loading...</span></div></div>;
    if (error) return <div className="alert alert-danger">Error: Could not load products. Is the server running?</div>;

    return (
        <div className="row">
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
};

const Footer = () => (
  <footer className="py-5 bg-dark text-white">
    <div className="container">
      <div className="row">
        <div className="col-md-3 mb-3">
          <h5>Aura</h5>
          <p className="text-white-50">Luxury & Style Redefined. Find your perfect look with our curated collection.</p>
        </div>
        <div className="col-md-3 mb-3">
          <h5>Shop</h5>
          <ul className="list-unstyled">
            <li><a href="#" className="text-white-50 text-decoration-none">New Arrivals</a></li>
            <li><a href="#" className="text-white-50 text-decoration-none">Clothing</a></li>
            <li><a href="#" className="text-white-50 text-decoration-none">Accessories</a></li>
            <li><a href="#" className="text-white-50 text-decoration-none">Sale</a></li>
          </ul>
        </div>
        <div className="col-md-3 mb-3">
          <h5>About</h5>
          <ul className="list-unstyled">
            <li><a href="#" className="text-white-50 text-decoration-none">Our Story</a></li>
            <li><a href="#" className="text-white-50 text-decoration-none">Careers</a></li>
            <li><a href="#" className="text-white-50 text-decoration-none">Press</a></li>
          </ul>
        </div>
        <div className="col-md-3 mb-3">
          <h5>Follow Us</h5>
          <a href="#" className="text-white-50 me-2 text-decoration-none">Facebook</a>
          <a href="#" className="text-white-50 me-2 text-decoration-none">Instagram</a>
          <a href="#" className="text-white-50 text-decoration-none">Twitter</a>
        </div>
      </div>
      <hr className="bg-white-50"/>
      <p className="text-center text-white-50 mb-0">&copy; 2025 Aura. All Rights Reserved.</p>
    </div>
  </footer>
);


export default function App() {
  return (
    <div>
      <style>{`
        .product-card {
          transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
        }
        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 0.5rem 1rem rgba(0,0,0,.15)!important;
        }
      `}</style>
      <Header />
      <main>
        <Hero />
        <div className="container py-5">
            <h2 className="text-center mb-4">Featured Products</h2>
            <ProductList />
        </div>
      </main>
      <Footer />
    </div>
  );
}
