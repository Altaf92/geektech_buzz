'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const plans = [
  {
    id: 1,
    name: 'Basic Plan',
    price: '$49/Year',
    features: [
      { text: 'Basic Support', included: true },
      { text: 'Access to Limited Services', included: true },
      { text: 'No Priority Booking', included: false },
      { text: 'Email Support Only', included: true },
      { text: 'No Dedicated Manager', included: false },
      { text: 'No Weekend Support', included: false },
      { text: 'Limited Monthly Usage (5 requests)', included: true },
      { text: 'No Custom Requests', included: false },
    ],
  },
  {
    id: 2,
    name: 'Standard Plan',
    price: '$99/Year',
    features: [
      { text: 'Standard Support', included: true },
      { text: 'Access to All Services', included: true },
      { text: 'Priority Booking', included: true },
      { text: 'Email & Chat Support', included: true },
      { text: 'Limited Weekend Support', included: true },
      { text: 'No Dedicated Manager', included: false },
      { text: '10 Monthly Service Requests', included: true },
      { text: 'Custom Request with Approval', included: true },
    ],
  },
  {
    id: 3,
    name: 'Premium Plan',
    price: '$199/Year',
    features: [
      { text: 'Premium Support', included: true },
      { text: 'All Services + Bonus', included: true },
      { text: 'Dedicated Manager', included: true },
      { text: '24/7 Support', included: true },
      { text: 'Unlimited Service Requests', included: true },
      { text: 'Priority Scheduling', included: true },
      { text: 'Custom Requests Included', included: true },
      { text: 'Annual Maintenance Checkups', included: true },
    ],
  },
  {
    id: 4,
    name: 'Enterprise Plan',
    price: 'Custom Pricing',
    features: [
      { text: 'All Premium Features', included: true },
      { text: 'Custom Integrations', included: true },
      { text: 'Dedicated (Service Level Agreement)', included: true },
      { text: 'On-Site Support', included: true },
      { text: 'Quarterly Review Meetings', included: true },
      { text: 'Dedicated Account Manager', included: true },
      { text: 'Custom Workflows and Reporting', included: true },
      { text: 'Unlimited Users and Departments', included: true },
    ],
  },
];


const PricingPlans = () => {
  return (

    <div id="page-content">
      {/* Breadcrumb */}
      <div className="page-header text-center" style={{
        backgroundImage: `url('/assets/images/category/price.webp')`,
        backgroundSize: 'center',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}>
        <div className="container-fluid">
          <div className="row">
            <div className="col-12 d-flex justify-content-center">
              {/* <div className="page-title"><h1>{product.name}</h1></div> */}
              <div className="breadcrumbs">
                <Link href="/">Home</Link>
                <span className="main-title">
                  <i className="icon anm anm-angle-right-l"></i> Pricing
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4 px-4 px-md-5 mb-5">
        {plans.map((plan, index) => (
          <div className="col" key={plan.id}>
            <div
              className="card shadow-lg text-center border-0 pricing-card h-100 position-relative overflow-hidden"
            >
              {/* Card Header */}
              <div className="p-4">
                <h2 className="fw-bold text-white fs-3 mb-2">{plan.name}</h2>
                <p className="fs-4 fw-semibold text-light mb-0">{plan.price}</p>
              </div>

              {/* Features */}
              <ul className="list-group list-group-flush text-start px-3 px-md-4 mb-4">
                {plan.features.map((feature, i) => (
                  <li
                    key={i}
                    className={`list-group-item d-flex align-items-center gap-2 border-0 ps-0 ${feature.included ? 'text-white' : 'text-danger'}`}
                    style={{
                      background: 'transparent',
                      fontSize: '0.95rem',
                      transition: 'transform 0.2s ease'
                    }}
                  >
                    {feature.included ? (
                      <i className="bi bi-check text-white fs-5"></i>
                    ) : (
                        <i className="bi bi-x text-danger fs-5"></i>
                    )}
                    {feature.text}
                  </li>
                ))}
              </ul>

              {/* Button */}
              <div className="p-3 mt-auto">
                <Link
                  href="/contact"
                  className="btn btn-light fw-semibold w-100 rounded-pill shadow-lg choose-btn"
                >
                  Choose Plan
                </Link>
              </div>
            </div>
          </div>
        ))}

        <style jsx>{`
          .pricing-card {
            background: linear-gradient(180deg, rgba(27, 139, 245, 0.85) 100%);
            backdrop-filter: blur(10px);
            border-radius: 18px;
            box-shadow: 0 10px 15px rgba(0, 0, 0, 0.15);
            transition: transform 0.35s ease, box-shadow 0.35s ease;
          }
          .pricing-card:hover {
            transform: translate(2px) scale(1.01);
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.25);
          }
          .choose-btn:hover {
            background: #fff;
            color: #6820c7;
            box-shadow: 0 0 12px rgba(255, 255, 255, 0.8);
          }

          .list-group-item:hover {
            transform: translateX(3px);
          }
        `}
        </style>
      </div>


    </div>

  );
};

export default PricingPlans;
