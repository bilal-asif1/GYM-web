import React from "react";
import { Link } from "react-router-dom";
import { FaCheck } from "react-icons/fa";  

const Pricing = () => {
  const plans = [
    { imgUrl: "/pricing.jpg", title: "QUARTERLY",   price: 18000, length: 3 },
    { imgUrl: "/pricing.jpg", title: "HEAL_YEARLY", price: 34000, length: 6 },
    { imgUrl: "/pricing.jpg", title: "YEARLY",      price: 67000, length: 12 },
  ];

  return (
    <section className="pricing">
      <h1>ELITE EDGE FITNESS PLANS</h1>
      <div className="wrapper">
        {plans.map(plan => (
          <div className="card" key={plan.title}>
            <img src={plan.imgUrl} alt={plan.title} />
            <div className="title">
              <h1>{plan.title}</h1>
              <h1>PACKAGE</h1>
              <h3>Rs {plan.price}</h3>
              <p>For {plan.length} Months</p>
            </div>
            <div className="description">
              <p><FaCheck /> Equipment</p>
              <p><FaCheck /> All Day Free Training</p>
              <p><FaCheck /> Free Restroom</p>
              <p><FaCheck /> 20 Days Freeing Option</p>
              <Link to="/">Join Now</Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;

