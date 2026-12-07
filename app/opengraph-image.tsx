import { ImageResponse } from "next/og";

export const alt = "TWOGO — Санхүүгийн 238 нэр томьёог тоглонгоо цээжил. FIN122 flashcard тоглоомын дэлгэц.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const navy = "#0f1b3d";
const pink = "#e72d7a";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#f5f6fa", color: navy, padding: "48px 64px", fontFamily: "sans-serif", position: "relative", overflow: "hidden" }}>
      <div style={{ display: "flex", flexDirection: "column", width: 600 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", width: 65, height: 65, borderRadius: 15, background: navy, color: "white", fontWeight: 800, lineHeight: 1 }}><span style={{ fontSize: 23 }}>TWO</span><span style={{ fontSize: 26, color: "#ff8dbd" }}>GO</span></div>
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}><span style={{ fontSize: 29, fontWeight: 700, letterSpacing: -1 }}>TWOGO</span><span style={{ fontSize: 17, color: "#647087" }}>FIN122 Flashcards</span></div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 56, fontSize: 64, fontWeight: 700, lineHeight: 1.13, letterSpacing: -2 }}><span>Бага багаар.</span><span>Баттай цээжил.</span></div>
        <div style={{ width: 76, height: 5, borderRadius: 5, background: pink, marginTop: 23 }} />
        <div style={{ display: "flex", fontSize: 22, color: "#5b6881", marginTop: 25, maxWidth: 490, lineHeight: 1.5 }}>Санхүүгийн үгсээ тоглонгоо өөрийн болго.</div>
        <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
          {["238 нэр томьёо", "4 сэдэв", "EN → MN"].map(label => <div key={label} style={{ display: "flex", padding: "10px 16px", background: "white", border: "1px solid #e3e6ee", borderRadius: 24, fontSize: 17 }}>{label}</div>)}
        </div>
        <div style={{ display: "flex", marginTop: "auto", fontSize: 17, color: "#647087" }}>flashcard-fin122.vercel.app</div>
      </div>
      <div style={{ position: "absolute", right: 45, top: 92, width: 366, height: 484, borderRadius: 32, background: "#e7d3e0", transform: "rotate(8deg)", display: "flex" }} />
      <div style={{ position: "absolute", right: 64, top: 24, width: 346, height: 582, padding: "17px 22px", background: "white", border: "1px solid #e2e6ee", borderRadius: 32, boxShadow: "0 18px 36px #0f1b3d18", display: "flex", flexDirection: "column", transform: "rotate(-4deg)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexShrink: 0 }}><div style={{ display: "flex", flexDirection: "column", fontSize: 17, fontWeight: 800, lineHeight: 1 }}><span>TWO</span><span style={{ color: pink }}>GO</span></div><span style={{ fontSize: 11, color: "#647087" }}>FIN122 · Flashcards</span></div>
        <div style={{ display: "flex", fontSize: 19, fontWeight: 700, marginBottom: 12, flexShrink: 0 }}>Энэ үгийг мэдэх үү?</div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: 126, flexShrink: 0, background: navy, borderRadius: 15, padding: "18px 20px", color: "white", marginBottom: 12 }}><div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, letterSpacing: 1.5, color: "#c2cbe1" }}><span>ENGLISH</span><span>#005</span></div><span style={{ fontSize: 29, fontWeight: 700, letterSpacing: -.5 }}>Capital market</span><span style={{ fontSize: 9, color: "#c2cbe1" }}>Англи → Монгол</span></div>
        {["Мөнгөний зах зээл", "Хөрөнгийн зах зээл", "Хөрөнгө оруулалтын багц", "Анхдагч зах зээл"].map((label, i) => <div key={label} style={{ display: "flex", alignItems: "center", gap: 10, border: `1px solid ${i === 1 ? "#77a28b" : "#e0e5ed"}`, background: i === 1 ? "#eaf4ef" : "white", borderRadius: 10, padding: "8px 12px", marginBottom: 6, flexShrink: 0, fontSize: 12 }}><span style={{ display: "flex", width: 22, height: 22, alignItems: "center", justifyContent: "center", background: i === 1 ? "#d7eade" : "#f0f2f7", borderRadius: 6, fontSize: 10 }}>{"ABCD"[i]}</span><span>{label}</span>{i === 1 && <svg width="14" height="14" viewBox="0 0 24 24" style={{marginLeft:"auto"}}><path d="m5 12 4 4L19 6" fill="none" stroke="#246341" strokeWidth="2" /></svg>}</div>)}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginTop: 4, minHeight: 34, flexShrink: 0, background: navy, color: "white", borderRadius: 24, fontSize: 11 }}>Дараагийн үг →</div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 12, fontSize: 9, color: "#69758b" }}>made by @two_go_11</div>
      </div>
    </div>, size,
  );
}

