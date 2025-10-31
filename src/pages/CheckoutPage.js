import React, {useEffect, useState} from "react";
import Navbar from "../components/Navbar";
import { useParams } from "react-router-dom";
import { getCourseById } from "../api/courseService";
import { createOrder, verifyPayment } from "../api/paymentService";

export default function CheckoutPage(){
  const { courseId } = useParams();
  const [course,setCourse] = useState(null);

  useEffect(()=>{ getCourseById(courseId).then(setCourse).catch(()=>setCourse(null)); },[courseId]);

  const pay = async () => {
    if(!course) return;
    try {
      const order = await createOrder(course.price, `rcpt_${course.id}`);
      const options = {
        key: "YOUR_RAZORPAY_TEST_KEY", // replace in testing
        amount: order.amount || course.price*100,
        currency: order.currency || "INR",
        name: "EduPlatform",
        description: course.title,
        order_id: order.id || undefined,
        handler: async function(response){
          const res = await verifyPayment(response);
          alert(res);
        },
        prefill: { name: "Test User", email: "test@example.com" },
        theme: { color: "#2563EB" }
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch(err){ alert("Payment failed: "+(err.response?.data || err.message)); }
  };

  return (
    <div>
      <Navbar />
      <div className="container-centered py-5">
        {!course ? <p>Loading...</p> : (
          <div className="card card-shadow p-4" style={{maxWidth:700, margin:"0 auto"}}>
            <h4>Checkout — {course.title}</h4>
            <p className="lead">Amount: <strong>₹{course.price}</strong></p>
            <button className="btn btn-primary" onClick={pay}>Pay with Razorpay</button>
          </div>
        )}
      </div>
    </div>
  );
}
