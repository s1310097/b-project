import TopMenuBar from "../Timeline/MenuBar/Top/bar";
import BottomMenuBar from "../Timeline/MenuBar/Bottom/bar";
import NewTourForm from "./NewTourForm";

const PostPage = () => {
    return (
        <div
            style={{
                minHeight: "200vh",
                paddingTop: "60px",   // 上部メニュー高さ分
                paddingBottom: "60px", // 下部メニュー高さ分
                background: "#f9fafb",
            }}
        >
            <TopMenuBar/>
            <h1>新規投稿ページ</h1>
            <NewTourForm/>
            <BottomMenuBar/>
        </div>
    );
}

export default PostPage;