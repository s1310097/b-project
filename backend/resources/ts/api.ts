import axios from 'axios';
import { SNSLink } from './types';

const api = axios.create({
  baseURL: 'http://localhost:8000', // Laravel の API エンドポイント
  withCredentials: true,                // Cookie を使う場合は必須
});

export async function register(data: { name: string; email: string; password: string; password_confirmation: string }) {
  return axios.post("/register", data);
}


export async function updateProfile(userId: number, formData: FormData) {
  return api.post(`/users/${userId}/profile`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}

export async function createTour(data: FormData) {
  return api.post("/tours", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}

export default api;
