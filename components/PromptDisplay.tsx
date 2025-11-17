"use client";

import { useState } from "react";

interface PromptDisplayProps {
  prompt: string;
}

export default function PromptDisplay({ prompt }: PromptDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("コピーに失敗しました:", err);
      alert("クリップボードへのコピーに失敗しました");
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800">
          生成されたプロンプト
        </h2>
        <button
          onClick={handleCopy}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            copied
              ? "bg-green-500 text-white"
              : "bg-blue-500 text-white hover:bg-blue-600"
          }`}
        >
          {copied ? (
            <span className="flex items-center">
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              コピーしました!
            </span>
          ) : (
            <span className="flex items-center">
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
              コピー
            </span>
          )}
        </button>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
        <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono">
          {prompt}
        </pre>
      </div>

      <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4">
        <h3 className="font-bold text-blue-900 mb-2">次のステップ:</h3>
        <ol className="list-decimal list-inside space-y-2 text-sm text-blue-800">
          <li>上記のプロンプトをコピーボタンでコピー</li>
          <li>
            画像生成AI (DALL-E, Midjourney, Stable Diffusion など) に貼り付け
          </li>
          <li>アップロードした画像も一緒に添付</li>
          <li>生成された画像をLINEスタンプの規格に合わせて調整</li>
          <li>LINE Creators Marketにアップロード</li>
        </ol>
      </div>

      <div className="mt-4 text-sm text-gray-600 space-y-2">
        <p className="font-semibold">💡 画像生成のヒント:</p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>複数のバリエーションを生成する場合は、プロンプトを少しずつ変更</li>
          <li>LINEスタンプの推奨サイズ: 370×320px (最大1MB)</li>
          <li>背景は透明 (PNG形式) が推奨</li>
          <li>文字は読みやすい大きさとフォントを選択</li>
        </ul>
      </div>
    </div>
  );
}
