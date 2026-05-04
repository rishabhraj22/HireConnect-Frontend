import API from "./api";
import axios from "axios";

export const subscribePlan = (recruiterId, plan) =>
  API.post(
    `/api/subscriptions/subscribe?recruiterId=${recruiterId}&plan=${plan}`
  );

export const renewPlan = (id) =>
  API.put(`/api/subscriptions/renew/${id}`);

export const cancelPlan = (id) =>
  API.put(`/api/subscriptions/cancel/${id}`);

export const getSubscriptions = (recruiterId) =>
  API.get(`/api/subscriptions/recruiter/${recruiterId}`);

export const getActiveSubscription = (recruiterId) =>
  axios.get(`http://localhost:8087/api/subscriptions/active/${recruiterId}`);

export const getInvoices = (subscriptionId) =>
  API.get(`/api/subscriptions/invoice/${subscriptionId}`);


export const createOrder = (amount) =>
  axios.post(`http://localhost:8090/payment/create-order?amount=${amount}`);

export const verifyPayment = (data) =>
  axios.post(`http://localhost:8090/payment/verify`, data);


export const downloadInvoice = (subscriptionId) =>
  axios.get(
    `http://localhost:8087/api/subscriptions/invoice/download/${subscriptionId}`,
    {
      responseType: "blob"
    }
  );