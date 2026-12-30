"use client";

import { useMemo, useState } from "react";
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

function Alpaca({ shaking = false }: { shaking?: boolean }) {
  return (
    <Image
      className={`alpaca ${shaking ? "alpaca-shake" : ""}`}
      src="/alpaca-mascot.png"
      alt="テニスウェアを着た、ふわふわのアルパカ"
      width={300}
      height={450}
      priority
    />
  );
}

function drawWeightedScore(): number {
  // 5点:30%、4点:25%、3点:20%、2点:15%、1点:10%
  const roll = Math.random() * 100;
  if (roll < 30) return 5;
  if (roll < 55) return 4;
  if (roll < 75) return 3;
  if (roll < 90) return 2;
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

  const scoreLabel = useMemo(() => result ? `${result.total} / 30点` : "", [result]);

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
        <p className="lead">アルパカと一緒に、今日のテニス運勢を占ってみよう！</p>

        <div className={`mascot-stage ${phase === "shaking" ? "stage-shaking" : ""}`}>
          <div className="sparkle sparkle-a">✦</div>
          <div className="sparkle sparkle-b">✧</div>
          <Alpaca shaking={phase === "shaking"} />
          <div className="mascot-caption">アルパカの「ふわり」</div>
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
              {/* <div className="result-kicker">YOUR TODAY'S FORTUNE</div> */}

              <div className="result-kicker">YOUR TODAY&apos;S FORTUNE</div>
              <div className={`fortune-title ${result.fortune.color}`}>{result.fortune.name}</div>
              <div className="total-score">{scoreLabel}</div>
              <p className="fortune-message">{result.fortune.message}</p>
              <div className="score-grid">
                {categories.map((category, index) => (
                  <div className="score-item" key={category.key}>
                    <span className="score-icon">{category.icon}</span>
                    <span className="score-name">{category.key}</span>
                    <strong>{result.scores[index]}<small> / 5</small></strong>
                  </div>
                ))}
              </div>
              <div className="result-tip">ふわりからのメッセージ：コートでも、いつもの笑顔を忘れずに！</div>
              <button className="draw-button again-button" onClick={startDraw}>もう一度引く <span>↻</span></button>
            </div>
          )}
        </div>
      </section>

      <footer className="footer">
        <span>テニス運勢おみくじ</span>
        <span>今日もあなたに、ふわっと幸運を。 ☁️</span>
      </footer>
    </main>
  );
}
