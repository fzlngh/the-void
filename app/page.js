"use client";
import { useEffect, useState } from "react";
import { classify, playThrow } from "./fx";

const REPLIES = ["…", "Kehampaan menelannya.", "Sudah hilang.", "Tidak ada gema.", "Diterima oleh ketiadaan."];

export default function Home() {
  const [text, setText] = useState("");
  const [falling, setFalling] = useState("");
  const [reply, setReply] = useState("");
  const [count, setCount] = useState(null);
  const [mood, setMood] = useState("normal");

  const sync = (method) =>
    fetch("/api/void", { method })
      .then((r) => r.json())
      .then((d) => d.count !== null && setCount(d.count))
      .catch(() => {});

  useEffect(() => { sync("GET"); }, []);

  function send(e) {
    e.preventDefault();
    if (!text.trim() || falling) return;
    const m = classify(text);
    const echo = m !== "self" && Math.random() < 0.5;
    playThrow(m, echo);
    setMood(m);
    setFalling(text.trim());
    setText("");
    setReply("");
    sync("POST");
    setTimeout(() => {
      setFalling("");
      setReply(
        m === "self" ? "Kamu tidak harus menanggung ini sendirian."
        : echo ? "Gemanya kembali… lalu hilang."
        : REPLIES[Math.floor(Math.random() * REPLIES.length)]
      );
    }, 3200);
  }

  return (
    <main className={mood}>
      <h1>The Void</h1>
      <div className="hole">
        {falling && <p className="falling">{falling}</p>}
        <p role="status">{reply}</p>
      </div>
      {mood !== "normal" && (
        <div className="notice" role="alert">
          <strong>Pesan ini tidak akan dibaca siapa pun.</strong>{" "}
          {mood === "self"
            ? "Kalau kamu sedang ingin mati atau menyakiti diri, tolong beri tahu orang yang kamu percaya sekarang, atau hubungi 112 atau healing119.id."
            : "Kalau ada yang dalam bahaya, atau kamu merasa bisa menyakiti seseorang, menjauhlah dulu dan hubungi 112 atau orang yang kamu percaya."}
        </div>
      )}
      <form onSubmit={send}>
        <textarea value={text} onChange={(e) => setText(e.target.value)} maxLength={280} rows={3}
          aria-label="Pesanmu" placeholder="Katakan sesuatu yang tidak perlu dijawab" />
        <button disabled={!text.trim() || !!falling}>Lepaskan ke kehampaan</button>
      </form>
      {count !== null && <p>{count.toLocaleString("id-ID")} pesan sudah ditelan</p>}
      <footer>
        Pesanmu tidak dikirim, disimpan, atau dibaca siapa pun. Kalau kamu sedang dalam bahaya atau ingin
        menyakiti diri, jangan hanya ke sini: hubungi orang terdekat atau 112.
      </footer>
    </main>
  );
}
