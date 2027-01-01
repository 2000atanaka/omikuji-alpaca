"use client";

import { useState } from "react";
import Image from "next/image";

const fortunes = [
  { name: "大凶", min: 6, max: 10, color: "fortune-bad", message: "今日は無理せず丁寧なプレーを。一本ずつ落ち着いていこう！" },
  { name: "凶", min: 11, max: 14, color: "fortune-low", message: "無理な強打は控えめに。基本を大切にすると流れが変わりそう。" },
  { name: "末吉", min: 15, max: 18, color: "fortune-small", message: "ラリーを楽しむ気持ちが吉。粘り強さがポイントになりそう！" },
  { name: "小吉", min: 19, max: 22, color: "fortune-small", message: "足を動かして準備万端に。丁寧な配球がいい結果につながりそう！" },
  { name: "中吉", min: 23, max: 25, color: "fortune-mid", message: "攻守のバランスが好調。自分から仕掛けるプレーも試してみよう！" },
  { name: "吉", min: 26, max: 28, color: "fortune-good", message: "練習の成果を発揮できそう。仲間との声かけも忘れずに！" },
  { name: "大吉", min: 29, max: 30, color: "fortune-best", message: "最高の運気！思い切ったプレーでコートを楽しもう！" },
];

const categories = [
  { key: "サービス運", icon: "🎾" },
  { key: "レシーブ運", icon: "🛡️" },
  { key: "ストローク運", icon: "🎾" },
  { key: "ボレー運", icon: "⚡" },
  { key: "スマッシュ運", icon: "💥" },
  { key: "ドロップショット運", icon: "🎯" },
];

type Result = { scores: number[]; total: number; fortune: typeof fortunes[number] };

function Alpaca({ phase, fortuneName }: { phase: "idle" | "shaking" | "result"; fortuneName?: string }) {
  const isBest = fortuneName === "大吉" || fortuneName === "吉";
  const isBad = fortuneName === "凶" || fortuneName === "大凶";
  const image = phase === "shaking"
    ? "/alpaca-shaking.png"
    : phase === "result" && isBest
      ? "/alpaca-happy.png"
      : phase === "result" && isBad
        ? "/alpaca-encourage.png"
        : "/alpaca-welcome.png";
  const alt = phase === "shaking"
    ? "おみくじ箱を元気いっぱいに振るふわり"
    : phase === "result" && isBest
      ? "大喜びで飛び跳ねるふわり"
      : phase === "result" && isBad
        ? "テニスボールを抱えて励ましてくれるふわり"
        : "笑顔で手を振ってお出迎えするふわり";
  return <Image className={`alpaca alpaca-${phase}`} src={image} alt={alt} width={330} height={350} priority />;
}


function RadarChart({ scores }: { scores: number[] }) {
  const cx = 220;
  const cy = 178;
  const radius = 112;
  const angles = categories.map((_, index) => (-90 + index * 60) * Math.PI / 180);
  const point = (index: number, value: number, extra = 0) => ({
    x: cx + (radius * value / 5 + extra) * Math.cos(angles[index]),
    y: cy + (radius * value / 5 + extra) * Math.sin(angles[index]),
  });
  const polygon = scores.map((score, index) => { const p = point(index, score); return `${p.x},${p.y}`; }).join(" ");
  const labels = categories.map((category, index) => {
    const p = point(index, 5, 43);
    const anchor = p.x < cx - 18 ? "end" : p.x > cx + 18 ? "start" : "middle";
    return { ...p, anchor, category };
  });

  return (
    <div className="radar-wrap">
      <svg className="radar-chart" viewBox="0 0 440 370" role="img" aria-label={`6項目のレーダーチャート。${categories.map((c, i) => `${c.key}${scores[i]}点`).join("、")}`}>
        {[1, 2, 3, 4, 5].map((level) => {
          const points = angles.map((angle) => `${cx + radius * level / 5 * Math.cos(angle)},${cy + radius * level / 5 * Math.sin(angle)}`).join(" ");
          return <polygon key={level} points={points} className="radar-grid" />;
        })}
        {angles.map((angle, index) => <line key={index} x1={cx} y1={cy} x2={cx + radius * Math.cos(angle)} y2={cy + radius * Math.sin(angle)} className="radar-axis" />)}
        <polygon points={polygon} className="radar-area" />
        {scores.map((score, index) => { const p = point(index, score); return <g key={categories[index].key}><circle cx={p.x} cy={p.y} r="5" className="radar-dot" /><text x={p.x} y={p.y - 11} className="radar-value" textAnchor="middle">{score}</text></g>; })}
        {/* {labels.map((label) => (
          <text key={label.category.key} x={label.x} y={label.y} textAnchor={label.anchor} className="radar-label">
            {label.category.key === "ドロップショット運" ? <><tspan x={label.x} dy="-6">ドロップ</tspan><tspan x={label.x} dy="14">ショット運</tspan></> : label.category.key}
          </text>
        ))} */}
        {labels.map((label) => (
        <text key={label.category.key} x={label.x} y={label.y} textAnchor={label.anchor as "start" | "middle" | "end"} className="radar-label">
        {label.category.key === "ドロップショット運" ? (
          <>
        <tspan x={label.x} dy="-6">ドロップ</tspan>
        <tspan x={label.x} dy="14">ショット運</tspan>
          </>
        ) : (
          label.category.key
          )}</text>
        ))}
      </svg>
      <div className="radar-caption"><span className="radar-caption-mark" /> 今日の運勢スコア <span>外側ほど高評価（5点）</span></div>
    </div>
  );
}

function drawWeightedScore(): number {
  // 5点:40%、4点:35%、3点:10%、2点:10%、1点:5%
  const roll = Math.random() * 100;
  if (roll < 40) return 5;
  if (roll < 75) return 4;
  if (roll < 85) return 3;
  if (roll < 95) return 2;
  return 1;
}

function drawResult(): Result {
  const scores = categories.map(() => drawWeightedScore());
  const total = scores.reduce((sum, score) => sum + score, 0);
  const fortune = fortunes.find((item) => total >= item.min && total <= item.max) ?? fortunes[0];
  return { scores, total, fortune };
}

export default function Home() {
  const [phase, setPhase] = useState<"idle" | "shaking" | "result">("idle");
  const [result, setResult] = useState<Result | null>(null);

  const startDraw = () => {
    if (phase === "shaking") return;
    setResult(null);
    setPhase("shaking");
    window.setTimeout(() => {
      setResult(drawResult());
      setPhase("result");
    }, 1700);
  };


  return (
    <main className="page-shell">
      <div className="bubble bubble-one" />
      <div className="bubble bubble-two" />
      <header className="site-header">
        <span className="brand-mark">テニス運勢</span>
        <span className="header-note">ALPACA FORTUNE · 2027</span>
      </header>

      <section className="hero">
        <div className="eyebrow"><span>🐑</span> 2027 YEAR OF THE SHEEP <span>✨</span></div>
        <h1>テニス運勢<br /><span>おみくじ</span></h1>
        <p className="lead">ひつじを意識したアルパカと一緒に、今日のテニス運勢を占ってみよう！</p>

        <div className={`mascot-stage ${phase === "shaking" ? "stage-shaking" : ""}`}>
          <div className="sparkle sparkle-a">✦</div>
          <div className="sparkle sparkle-b">✧</div>
          <Alpaca phase={phase} fortuneName={result?.fortune.name} />
          <div className={`mascot-speech speech-${phase}`} aria-live="polite">
            {phase === "idle" && "今日もいっしょに楽しもう！"}
            {phase === "shaking" && "いい運勢が出ますように…！"}
            {phase === "result" && result && (result.fortune.name === "大吉" || result.fortune.name === "吉"
              ? "やったー！今日は絶好調だよ！"
              : result.fortune.name === "凶" || result.fortune.name === "大凶"
                ? "だいじょうぶ！一球ずついこうね。"
                : "いい感じ！自分のペースでいこう♪")}
          </div>
          <div className="mascot-caption">アルパカの「もふ」</div>
        </div>

        <div className="draw-card">
          {phase === "idle" && (
            <>
              <div className="draw-icon">🎾</div>
              <h2>今日の運勢はどうかな？</h2>
              <p>ボタンを押すと、アルパカがラケットを持って箱をふりふり！</p>
              <button className="draw-button" onClick={startDraw}>おみくじを引く <span>✦</span></button>
            </>
          )}
          {phase === "shaking" && (
            <div className="shaking-message" aria-live="polite">
              <div className="loading-stars">✦ ✧ ✦</div>
              <h2>ふりふり…ぽんっ！</h2>
              <p>アルパカが運勢を占っています</p>
            </div>
          )}
          {phase === "result" && result && (
            <div className="result-content" aria-live="polite">
              <div className="result-confetti" aria-hidden="true"><span>✦</span><span>✧</span><span>✦</span></div>
              <div className="result-kicker">YOUR TODAY&apos;S FORTUNE</div>
              <div className="fortune-heading">もふが占った今日の運勢</div>
              <div className={`fortune-seal ${result.fortune.color}`}>
                <span className="seal-top">TENNIS</span>
                <div className="fortune-title">{result.fortune.name}</div>
                <span className="seal-bottom">LUCKY DAY!</span>
              </div>
              <div className="total-panel">
                <span className="total-caption">あなたのテニス運スコア</span>
                <div className="total-score">{result.total}<small> / 30点</small></div>
                <div className="total-meter" role="img" aria-label={`30点中${result.total}点`}>
                  <span style={{ width: `${(result.total / 30) * 100}%` }} />
                </div>
                <span className="total-note">今日の運気を6つのプレーでチェック！</span>
              </div>
              <p className="fortune-message">{result.fortune.message}</p>
              <div className="score-heading"><span>🎾</span> 6つのテニス運 <span>🎾</span></div>
              <RadarChart scores={result.scores} />
              <div className="result-tip"><span className="tip-icon">💌</span><span><b>ふわりからのメッセージ</b><br />コートでも、いつもの笑顔を忘れずに！</span></div>
              <button className="draw-button again-button" onClick={startDraw}>もう一度引く <span>↻</span></button>
            </div>
          )}
        </div>
      </section>

      <footer className="footer">
        <span>テニス運勢おみくじ</span>
        <span>今日もあなたに、もふっと幸運を。 ☁️</span>
      </footer>
    </main>
  );
}
