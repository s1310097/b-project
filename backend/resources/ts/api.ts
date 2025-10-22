import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000', // Laravel の API エンドポイント
  withCredentials: true,                // Cookie を使う場合は必須
});

export async function register(data: { name: string; email: string; password: string; password_confirmation: string }) {
  return axios.post("/register", data);
}


export default api;
