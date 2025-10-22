import { Link } from 'react-router-dom';

const TitlePage = () => {
  return (
    <div>
      <h1>タイトルページ</h1>
      <Link to="/login">ログインページへ</Link>
    </div>
  );
};

export default TitlePage;
