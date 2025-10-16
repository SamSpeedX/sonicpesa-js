import axios from "axios";

const API_KEY = "pk_YOUR_API_KEY";

const createPayment = async () => {
  try {
    const paymentData =  {
        phone: "255657779003",
        amount: 5000,
        name: "Benjamini Omary",
        email: "sam@gmail.com",
    };

    const response = await axios.post(
      "https://sonicpesa.com/api/payment/create", paymentData,
      {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${API_KEY}`,
        },
      }
    );

    console.log("Payment created successfully: ", response.data);
  } catch (error) {
    if (error.response) {
        console.error("❌ API Error:", error.response.data);
    } else {
        console.error("❌ Request Error:", error.message);
    }
  }
}

createPayment();
