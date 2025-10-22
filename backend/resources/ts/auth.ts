
import axios from "axios";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = "http://localhost:8000"; // Laravel側のURL

export async function login(email: string, password: string) {
  await axios.get("/sanctum/csrf-cookie"); // CSRFトークンを取得
  return axios.post("/login", { email, password });
}

export async function logout() {
  return axios.post("/logout");
}


// パスワードリセットメール送信
export async function sendResetPasswordEmail(email: string) {
  return axios.post("/forgot-password", { email });
}

// パスワードリセット
export async function resetPassword(
  email: string,
  token: string,
  password: string,
  password_confirmation: string
) {
  return axios.post("/reset-password", {
    email,
    token,
    password,
    password_confirmation,
  });
}

export async function register(data: { name: string; email: string; password: string; password_confirmation: string }) {
  return axios.post("/register", data);
}
