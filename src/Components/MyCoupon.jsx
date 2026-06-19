import { useState } from "react";
import "./MyCoupon.css";

function MyCoupon() {
  const [filter, setFilter] = useState("all");

  const usedCoupons = [
    {
      id: 1,
      store: "Apollo Pharmacy",
      code: "APOLLO20",
      discount: "20% OFF",
      status: "Used",
      date: "12 Jun 2026",
    },
    {
      id: 2,
      store: "NetMeds",
      code: "NET15",
      discount: "15% OFF",
      status: "Used",
      date: "10 Jun 2026",
    },
    {
      id: 3,
      store: "Payment Money",
      code: "PAYMENTMONEY25",
      discount: "60% OFF",
      status: "Used",
      date: "08 Jun 2026",
    },
    {
      id: 4,
      store: "Pharmeasy",
      code: "PHARM10",
      discount: "10% OFF",
      status: "Used",
      date: "05 Jun 2026",
    },
  ];

  const unusedCoupons = [
    {
      id: 5,
      store: "Medlife",
      code: "MED25",
      discount: "25% OFF",
      status: "Unused",
    },
    {
      id: 6,
      store: "ICICIFC",
      code: "ICICI50",
      discount: "50% OFF",
      status: "Unused",
    },
    {
      id: 7,
      store: "Boat",
      code: "BOAT30",
      discount: "30% OFF",
      status: "Unused",
    },
    {
      id: 8,
      store: "Unacademy",
      code: "LEARN20",
      discount: "20% OFF",
      status: "Unused",
    },
  ];

  const filteredCoupons =
    filter === "used"
      ? usedCoupons
      : filter === "unused"
      ? unusedCoupons
      : [];

  return (
    <>
      <div className="filter-box">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Coupons</option>
          <option value="used">Used Coupons</option>
          <option value="unused">Unused Coupons</option>
        </select>
      </div>

      {filter === "all" ? (
        <div className="my-coupon-page">
          <div className="my-coupon-column">
            <h2 className="my-used-title">Used Coupons</h2>

            {usedCoupons.map((coupon) => (
              <div
                className="my-coupon-card my-used"
                key={coupon.id}
              >
                <h3>{coupon.store}</h3>

                <p>
                  <strong>Coupon Code:</strong> {coupon.code}
                </p>

                <p>
                  <strong>Discount:</strong> {coupon.discount}
                </p>

                <p>
                  <strong>Status:</strong> {coupon.status}
                </p>

                <p>
                  <strong>Used On:</strong> {coupon.date}
                </p>
              </div>
            ))}
          </div>

          <div className="my-coupon-column">
            <h2 className="my-unused-title">Unused Coupons</h2>

            {unusedCoupons.map((coupon) => (
              <div
                className="my-coupon-card my-unused"
                key={coupon.id}
              >
                <h3>{coupon.store}</h3>

                <p>
                  <strong>Coupon Code:</strong> {coupon.code}
                </p>

                <p>
                  <strong>Discount:</strong> {coupon.discount}
                </p>

                <p>
                  <strong>Status:</strong> {coupon.status}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="coupon-grid">
          {filteredCoupons.map((coupon) => (
            <div
              key={coupon.id}
              className={`my-coupon-card ${
                coupon.status === "Used"
                  ? "my-used"
                  : "my-unused"
              }`}
            >
              <h3>{coupon.store}</h3>

              <p>
                <strong>Coupon Code:</strong> {coupon.code}
              </p>

              <p>
                <strong>Discount:</strong> {coupon.discount}
              </p>

              <p>
                <strong>Status:</strong> {coupon.status}
              </p>

              {coupon.status === "Used" && (
                <p>
                  <strong>Used On:</strong> {coupon.date}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default MyCoupon;