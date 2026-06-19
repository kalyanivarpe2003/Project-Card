import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import './CouponDetail.css';
import {
  medicalCoupons,
  financeCoupons,
  electronicsCoupons,
  onlineTeachingCoupons
} from "../Data/CouponData";

function CouponDetails() {
  const { id } = useParams();

  const allCoupons = [
    ...medicalCoupons,
    ...financeCoupons,
    ...electronicsCoupons,
    ...onlineTeachingCoupons,
  ];
  const navigate = useNavigate();

  const coupon = allCoupons.find(
    (item) => item.id === Number(id)
  );

  if (!coupon) {
    return <h2>Coupon Not Found</h2>;
  }

 return (
  <div className="details-page">

    <div className="details-container">

      <div className="image-section">
        <img
          src={coupon.image}
          alt={coupon.storeName}
          className="details-image"
        />
      </div>

     <div className="info-section">

  <h1>{coupon.storeName}</h1>
  <h3>{coupon.offerTitle}</h3>

  <table className="coupon-table">
    <tbody>
      <tr>
        <th>Coupon Code</th>
        <td>{coupon.couponCode}</td>
      </tr>

      <tr>
        <th>Location</th>
        <td>{coupon.location}</td>
      </tr>

      <tr>
        <th>Discount</th>
        <td>{coupon.discountPercentage}% OFF</td>
      </tr>

      <tr>
        <th>Features</th>
        <td>
          {coupon.features.join(", ")}
        </td>
      </tr>
    </tbody>
  </table>
<div className="btn-container">
  <button className="claim-btn"
     onClick={() => navigate("/my-coupon")}
     >
    Claim Now
  </button>
   
    </div>
</div>
</div>
  <h2 className="about-heading">
  About {coupon.storeName}
</h2>

<div className="about-images">
  {coupon.aboutImages?.map((img, index) => (
    <img key={index} src={img} alt="" />
   
  ))}
  
</div>
   

  </div>
);

}

export default CouponDetails;