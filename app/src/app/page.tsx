"use client";

import { useState, useEffect } from "react";
import { invoke } from "@tauri-apps/api/core";
import styles from "./page.module.css";

export default function Home() {
  const [greetMessage, setGreetMessage] = useState<string>("");
  const [sumResult, setSumResult] = useState<number | null>(null);
  const [systemInfo, setSystemInfo] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("Tauri");

  useEffect(() => {
    // 앱 로드 시 시스템 정보 가져오기
    loadSystemInfo();
  }, []);

  const loadSystemInfo = async () => {
    try {
      const info = await invoke("get_system_info");
      setSystemInfo(info);
    } catch (error) {
      console.error("Failed to get system info:", error);
    }
  };

  const handleGreet = async () => {
    setLoading(true);
    try {
      const message = await invoke<string>("greet", { name });
      setGreetMessage(message);
    } catch (error) {
      console.error("Failed to greet:", error);
      setGreetMessage("Error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    setLoading(true);
    try {
      const result = await invoke<number>("add", { a: 10, b: 20 });
      setSumResult(result);
    } catch (error) {
      console.error("Failed to add:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>Tauri + Next.js</h1>
        <p className={styles.subtitle}>데스크톱 앱 개발 시작!</p>

        {/* 시스템 정보 섹션 */}
        {systemInfo && (
          <div className={styles.infoBox}>
            <h3>시스템 정보</h3>
            <p>OS: {systemInfo.os}</p>
            <p>Architecture: {systemInfo.arch}</p>
            <p>Family: {systemInfo.family}</p>
          </div>
        )}

        {/* Greet 커맨드 섹션 */}
        <div className={styles.section}>
          <h2>IPC 통신 테스트</h2>
          <div className={styles.inputGroup}>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className={styles.input}
            />
            <button
              onClick={handleGreet}
              disabled={loading}
              className={styles.button}
            >
              {loading ? "처리 중..." : "인사하기"}
            </button>
          </div>
          {greetMessage && (
            <div className={styles.resultBox}>
              <p>{greetMessage}</p>
            </div>
          )}
        </div>

        {/* Add 커맨드 섹션 */}
        <div className={styles.section}>
          <button
            onClick={handleAdd}
            disabled={loading}
            className={styles.button}
          >
            {loading ? "계산 중..." : "계산 (10 + 20)"}
          </button>
          {sumResult !== null && (
            <div className={styles.resultBox}>
              <p>결과: {sumResult}</p>
            </div>
          )}
        </div>

        {/* 안내 텍스트 */}
        <div className={styles.info}>
          <h3>다음 단계:</h3>
          <ul>
            <li>
              <code>src-tauri/src/main.rs</code>에서 더 많은 Rust 커맨드 추가
            </li>
            <li>
              <code>app/src</code>에서 UI 컴포넌트 개발
            </li>
            <li>
              <a
                href="https://v2.tauri.app"
                target="_blank"
                rel="noopener noreferrer"
              >
                Tauri 문서
              </a>{" "}
              확인
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
