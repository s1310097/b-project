import BottomMenuBar from "../Timeline/MenuBar/Bottom/bar";
import TopMenuBar from "../Timeline/MenuBar/Top/bar";

const GachaponPage = () => {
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
            <h1>ガシャガシャページ</h1>
            <BottomMenuBar/>
        </div>
    );
}

export default GachaponPage;