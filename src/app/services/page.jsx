'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ServiceList from '@/components/ServiceList';

// Extract unique categories
const categories = [...new Set(ServiceList.map(service => service.category.trim()))];

const slugify = (str) =>
  str.toLowerCase().replace(/&/g, 'and').replace(/\s+/g, '-').trim();

const ServicePage = () => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const maxPrice = Math.max(...ServiceList.map(s => s.price));
  const [maxAllowedPrice, setMaxAllowedPrice] = useState(maxPrice); // start at full range

  // Handle checkbox change
  const handleCategoryChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setSelectedCategories(prev => [...prev, value]);
    } else {
      setSelectedCategories(prev => prev.filter(cat => cat !== value));
    }
  };

  // Handle price slider change
  const handlePriceChange = (e) => {
    setMaxAllowedPrice(Number(e.target.value));
  };

  // Filter services based on selected categories & price
  const filteredServices = ServiceList.filter(service => {
    const inCategory =
      selectedCategories.length === 0 || selectedCategories.includes(service.category.trim());
    const inPriceRange = service.price <= maxAllowedPrice;
    return inCategory && inPriceRange;
  });

  return (
    <div>
      <div id="page-content">
        {/* Breadcrumb */}
        <div className="page-header text-center" style={{
            backgroundImage: `url('/assets/images/category/service.webp')`,
            backgroundSize: 'center',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
            }}>
          <div className="container-fluid">
            <div className="row">
              <div className="col-12 d-flex justify-content-between align-items-center">
                <div className="page-title">
                  <h1>Services</h1>
                </div>
                <div className="breadcrumbs">
                  <Link href="/">Home</Link>
                  <span className="main-title">
                    <i className="icon anm anm-angle-right-l"></i> Services
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container-fluid">
          <div className="row">
            {/* Sidebar */}
            <div className="col-lg-3 sidebar sidebar-bg filterbar">
              <div className="closeFilter d-block d-lg-none">
                <i className="icon anm anm-times-r"></i>
              </div>
              <div className="sidebar-tags sidebar-sticky clearfix">

                {/* Price Filter */}
                <div className="sidebar-widget filterBox filter-widget">
                  <div className="widget-title">
                    <h2>Price</h2>
                  </div>
                  <div className="widget-content price-filter">
                    <label>Up to: ${maxAllowedPrice}</label>
                    <input
                      type="range"
                      min={0}
                      max={maxPrice}
                      value={maxAllowedPrice}
                      onChange={handlePriceChange}
                    />
                  </div>
                </div>

                {/* Category Filter */}
                <div className="sidebar-widget filterBox filter-widget brand-filter">
                  <div className="widget-title">
                    <h2>Service Categories</h2>
                  </div>
                  <div className="widget-content filterDD">
                    <ul className="clearfix">
                      {categories.map((category, index) => (
                        <li key={index}>
                          <input
                            type="checkbox"
                            value={category}
                            id={`cat-${index}`}
                            onChange={handleCategoryChange}
                          />
                          <label htmlFor={`cat-${index}`}>
                            <span></span> {category}
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            </div>

            {/* Services Grid */}
            <div className="col-lg-9 main-col">
              <div className="grid-products grid-view-items">
                <div className="row col-row product-options row-cols-xl-4 row-cols-lg-4 row-cols-md-3 row-cols-sm-3 row-cols-2">
                  {filteredServices.map(service => (
                    <div key={service.id} className="item col-item">
                      <div className="product-box">
                        <div className="product-image">
                          <Link href={`/services/${slugify(service.category)}/${service.id}`}>
                            <Image
                              className="lazyloaded"
                              src={service.image}
                              alt={service.name}
                              title={service.name}
                              width={625}
                              height={759}
                            />
                          </Link>
                        </div>
                        <div className="product-details text-left">
                          <div className="product-name-price">
                            <div className="product-name">
                              <Link href={`/services/${slugify(service.category)}/${service.id}`}>
                                {service.name}
                              </Link>
                            </div>
                            <div className="product-price m-0">
                              <span className="price">${service.price}</span>
                            </div>
                          </div>
                          <div className="product-review">
                            <i className="icon anm anm-star"></i>
                            <i className="icon anm anm-star"></i>
                            <i className="icon anm anm-star"></i>
                            <i className="icon anm anm-star"></i>
                            <i className="icon anm anm-star-o"></i>
                            <span className="caption ms-1">{service.review} Reviews</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* If no services match */}
                  {filteredServices.length === 0 && (
                    <div className="col-12 text-center py-5">
                      <p>No services found for selected filters.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
            {/* End Main Col */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicePage;
