"use client";

import { useState } from "react";

interface StampVariationFormProps {
  onSubmit: (formData: FormData) => void;
  isGenerating: boolean;
  hasImage: boolean;
}

interface FormData {
  theme: string;
  style: string;
  emotions: string[];
  messages: string[];
  customMessages: string;
  variations: string;
  additionalNotes: string;
}

const EMOTION_OPTIONS = [
  "喜び", "悲しみ", "怒り", "驚き", "笑顔", "泣き顔",
  "照れ", "疲れ", "眠い", "元気", "落ち込み", "興奮"
];

const MESSAGE_OPTIONS = [
  "おはよう", "おやすみ", "ありがとう", "ごめんね", "了解",
  "お疲れ様", "頑張って", "大好き", "お願い", "OK",
  "NG", "考え中", "急いで", "待って"
];

export default function StampVariationForm({
  onSubmit,
  isGenerating,
  hasImage,
}: StampVariationFormProps) {
  const [formData, setFormData] = useState<FormData>({
    theme: "",
    style: "可愛い",
    emotions: [],
    messages: [],
    customMessages: "",
    variations: "8",
    additionalNotes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasImage) {
      alert("まず画像をアップロードしてください");
      return;
    }
    onSubmit(formData);
  };

  const toggleEmotion = (emotion: string) => {
    setFormData((prev) => ({
      ...prev,
      emotions: prev.emotions.includes(emotion)
        ? prev.emotions.filter((e) => e !== emotion)
        : [...prev.emotions, emotion],
    }));
  };

  const toggleMessage = (message: string) => {
    setFormData((prev) => ({
      ...prev,
      messages: prev.messages.includes(message)
        ? prev.messages.filter((m) => m !== message)
        : [...prev.messages, message],
    }));
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        ステップ2: スタンプの詳細を入力
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* テーマ */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            スタンプのテーマ
          </label>
          <input
            type="text"
            value={formData.theme}
            onChange={(e) =>
              setFormData({ ...formData, theme: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="例: 可愛い猫、ゆるいクマ、おしゃれな女の子"
            required
          />
        </div>

        {/* スタイル */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            イラストスタイル
          </label>
          <select
            value={formData.style}
            onChange={(e) =>
              setFormData({ ...formData, style: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="可愛い">可愛い</option>
            <option value="ゆるい">ゆるい</option>
            <option value="リアル">リアル</option>
            <option value="アニメ風">アニメ風</option>
            <option value="シンプル">シンプル</option>
            <option value="ポップ">ポップ</option>
            <option value="おしゃれ">おしゃれ</option>
          </select>
        </div>

        {/* 感情バリエーション */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            表現したい感情 (複数選択可)
          </label>
          <div className="grid grid-cols-3 gap-2">
            {EMOTION_OPTIONS.map((emotion) => (
              <button
                key={emotion}
                type="button"
                onClick={() => toggleEmotion(emotion)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  formData.emotions.includes(emotion)
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {emotion}
              </button>
            ))}
          </div>
        </div>

        {/* メッセージ選択 */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            スタンプに入れたいメッセージ (複数選択可)
          </label>
          <div className="grid grid-cols-3 gap-2 mb-3">
            {MESSAGE_OPTIONS.map((message) => (
              <button
                key={message}
                type="button"
                onClick={() => toggleMessage(message)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  formData.messages.includes(message)
                    ? "bg-green-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {message}
              </button>
            ))}
          </div>
        </div>

        {/* カスタムメッセージ */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            その他のメッセージ (自由記入)
          </label>
          <textarea
            value={formData.customMessages}
            onChange={(e) =>
              setFormData({ ...formData, customMessages: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="カンマ区切りで入力 例: よろしく, いってきます, ただいま"
            rows={2}
          />
        </div>

        {/* バリエーション数 */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            作成するバリエーション数
          </label>
          <select
            value={formData.variations}
            onChange={(e) =>
              setFormData({ ...formData, variations: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="8">8個 (ミニマム)</option>
            <option value="16">16個 (スタンダード)</option>
            <option value="24">24個 (デラックス)</option>
            <option value="32">32個 (プレミアム)</option>
            <option value="40">40個 (マックス)</option>
          </select>
        </div>

        {/* 追加の要望 */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            追加の要望・こだわり
          </label>
          <textarea
            value={formData.additionalNotes}
            onChange={(e) =>
              setFormData({ ...formData, additionalNotes: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="例: 背景は透明で、輪郭線は太めに、パステルカラーで..."
            rows={3}
          />
        </div>

        {/* 送信ボタン */}
        <button
          type="submit"
          disabled={isGenerating || !hasImage}
          className={`w-full py-3 px-6 rounded-lg font-bold text-white transition-colors ${
            isGenerating || !hasImage
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600"
          }`}
        >
          {isGenerating ? (
            <span className="flex items-center justify-center">
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              プロンプト生成中...
            </span>
          ) : (
            "画像生成プロンプトを作成"
          )}
        </button>

        {!hasImage && (
          <p className="text-sm text-red-500 text-center">
            ※ まず画像をアップロードしてください
          </p>
        )}
      </form>
    </div>
  );
}
