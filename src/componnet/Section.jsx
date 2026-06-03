import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Section({ search, category }) {
  const [data, setData] = useState([]);
  const [current, setCurrent] = useState(1);
  const [sortOrder, setSortOrder] = useState("");

  const userpages = 8;

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=194")
      .then((res) => res.json())
      .then((data) => setData(data.products))
      .catch((error) => console.log("Error:", error));
  }, []);

  // Filter Products
  const filterData = data.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) &&
      (!category ||
        item.category.toLowerCase() === category.toLowerCase())
  );

  // Sort Products
  const sortedData = [...filterData].sort((a, b) => {
    if (sortOrder === "Low") return a.price - b.price;
    if (sortOrder === "High") return b.price - a.price;
    return 0;
  });

  // Pagination
  const lastPage = current * userpages;
  const firstPage = lastPage - userpages;
  const currentProducts = sortedData.slice(firstPage, lastPage);
  const totalPages = Math.ceil(sortedData.length / userpages);

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        
        {/* Header & Sort Section */}
       <div className="text-center mb-5 mt-5">
  <h1 className="fw-bold display-5">
    Discover Products
  </h1>

  <p className="text-muted">
    Curated collection of premium products
  </p>
</div>
        {/* Product Grid */}
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-4">
          {currentProducts.length > 0 ? (
            currentProducts.map((item) => (
            <div key={item.id} className="col">
  <div className="card product-card border-0 h-100">

    <div className="product-img-wrapper">
      <span className="category-pill">
        {item.category}
      </span>

      <button className="wishlist-btn">
        ♡
      </button>

      <img
        src={item.thumbnail}
        alt={item.title}
        className="product-image"
      />
    </div>

    <div className="card-body">
      <h5 className="fw-bold mb-2">
        {item.title}
      </h5>

      <p className="text-muted small">
        {item.description.slice(0, 60)}...
      </p>

      <div className="d-flex justify-content-between align-items-center mt-3">
        <h4 className="price mb-0">
          ${item.price}
        </h4>

        <span className="rating-pill">
          ⭐ {item.rating}
        </span>
      </div>

      <Link
        to={`/View-details/${item.id}`}
        className="btn view-btn w-100 mt-4"
      >
        View Product
      </Link>
    </div>
  </div>
</div>
            ))
          ) : (
            <div className="col-12 text-center py-5">
              <h4 className="text-muted">No products found</h4>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="d-flex justify-content-center align-items-center gap-3 mt-5">
            <button
              className="btn btn-outline-primary rounded-circle"
              style={{ width: "45px", height: "45px" }}
              onClick={() => setCurrent(current - 1)}
              disabled={current === 1}
            >
              ←
            </button>
            
            <span className="fw-bold px-3">
              Page {current} of {totalPages}
            </span>
            
            <button
              className="btn btn-outline-primary rounded-circle"
              style={{ width: "45px", height: "45px" }}
              onClick={() => setCurrent(current + 1)}
              disabled={current === totalPages}
            >
              →
            </button>
          </div>
        )}

        {/* Styles for animations */}
        <style>{`
          .product-card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }
          .product-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1) !important;
          }
          .product-image {
            transition: transform 0.4s ease;
          }
          .product-card:hover .product-image {
            transform: scale(1.05);
          }
          .line-clamp-2 {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
        `}</style>
      </div>
    </div>
  );
}

export default Section;