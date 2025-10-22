import { useState } from "react";
import { register } from "../../api";

function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await register({
        name,
        email,
        password,
        password_confirmation: passwordConfirm,
      });
      alert("登録成功！");
    } catch (err: any) {
      alert(err.response.data.message || "登録失敗");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="名前" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="メールアドレス" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="パスワード" value={password} onChange={e => setPassword(e.target.value)} />
      <input type="password" placeholder="パスワード確認" value={passwordConfirm} onChange={e => setPasswordConfirm(e.target.value)} />
      <button type="submit">登録</button>
    </form>
  );
}

export default RegisterPage;
