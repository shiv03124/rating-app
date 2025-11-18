import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Home.css';
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const [stores, setStores] = useState([
    {
      id: 1,
      name: "Appa coffie",
      category: "Cafe",
      rating: 4.5,
      reviews: 128,
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=250&fit=crop"
    },
    {
      id: 2,
      name: "Tech hub",
      category: "Electronics",
      rating: 4.2,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?w=400&h=250&fit=crop"
    },
    {
      id: 3,
      name: "Book your future",
      category: "Bookstore",
      rating: 4.8,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=250&fit=crop"
    }
  ]);

  const [newStore, setNewStore] = useState({
    name: '',
    category: '',
    description: ''
  });

  const [showAddForm, setShowAddForm] = useState(false);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`star ${index < Math.floor(rating) ? 'filled' : ''} ${
          index === Math.floor(rating) && rating % 1 >= 0.5 ? 'half-filled' : ''
        }`}
      >
        {index < Math.floor(rating) ? '★' : index === Math.floor(rating) && rating % 1 >= 0.5 ? '★' : '☆'}
      </span>
    ));
  };

  return (
    <div className="home-page">
      
      {/* Hero Section */}
      <section className="hero-section bg-primary text-white py-5">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-3">Discover & Rate Local Stores</h1>
              <p className="lead mb-4">
                Find the best stores in your area and share your experiences.
                Your reviews help the community.
              </p>

              <button
                className="btn btn-light btn-lg me-3"
                onClick={() => navigate("/login")}
              >
                Add a Store
              </button>

              <button
                className="btn btn-outline-light btn-lg"
                onClick={() => navigate("/login")}
              >
                Browse Stores
              </button>
            </div>

            <div className="col-lg-6 text-center">
              <i className="fas fa-store fa-10x opacity-75"></i>
            </div>

          </div>
        </div>
      </section>

      {/* Featured Stores Section */}
      <section className="featured-stores py-5">
        <div className="container">
          <div className="row mb-4">
            <div className="col-12">
              <h2 className="text-center mb-3">Featured Stores</h2>
              <p className="text-center text-muted">
                Check out these highly-rated stores in our community
              </p>
            </div>
          </div>

          <div className="row">
            {stores.map(store => (
              <div key={store.id} className="col-lg-4 col-md-6 mb-4">
                <div className="card store-card h-100 shadow-sm">

                  <img
                    src={store.image}
                    className="card-img-top"
                    alt={store.name}
                    style={{ height: '200px', objectFit: 'cover' }}
                  />

                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="card-title">{store.name}</h5>
                      <span className="badge bg-primary">{store.category}</span>
                    </div>

                    <div className="rating mb-2">
                      {renderStars(store.rating)}
                      <span className="ms-2 text-muted">({store.reviews})</span>
                    </div>

                    <p className="card-text text-muted">
                      {store.description || "A great place to visit."}
                    </p>
                  </div>

                  <div className="card-footer bg-transparent">
                    <div className="d-grid gap-2">
                      <button
                        className="btn btn-outline-primary"
                        onClick={() => navigate("/login")}
                      >
                        Rate This Store
                      </button>

                      <button
                        className="btn btn-link text-decoration-none"
                        onClick={() => navigate("/login")}
                      >
                        View Details
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section bg-light py-5">
        <div className="container">
          <div className="row text-center">

            <div className="col-md-3 col-6 mb-4">
              <h3 className="text-primary fw-bold">500+</h3>
              <p className="text-muted">Stores Listed</p>
            </div>

            <div className="col-md-3 col-6 mb-4">
              <h3 className="text-primary fw-bold">10K+</h3>
              <p className="text-muted">Reviews</p>
            </div>

            <div className="col-md-3 col-6 mb-4">
              <h3 className="text-primary fw-bold">5K+</h3>
              <p className="text-muted">Active Users</p>
            </div>

            <div className="col-md-3 col-6 mb-4">
              <h3 className="text-primary fw-bold">50+</h3>
              <p className="text-muted">Cities</p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5 bg-primary text-white">
        <div className="container text-center">
          <h2 className="mb-3">Ready to Share Your Experience?</h2>
          <p className="lead mb-4">
            Join our community of reviewers and help others discover amazing stores.
          </p>

          <button
            className="btn btn-light btn-lg"
            onClick={() => navigate("/login")}
          >
            Add Your First Store
          </button>
        </div>
      </section>

    </div>
  );
};

export default Home;
