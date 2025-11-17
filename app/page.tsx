"use client";

import { useState } from "react";
import ImageUploader from "@/components/ImageUploader";
import StampVariationForm from "@/components/StampVariationForm";
import PromptDisplay from "@/components/PromptDisplay";

export default function Home() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [generatedPrompt, setGeneratedPrompt] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleImageUpload = (imageData: string) => {
    setUploadedImage(imageData);
  };

  const handleGeneratePrompt = async (formData: any) => {
    setIsGenerating(true);
    try {
      const response = await fetch("/api/generate-prompt", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: uploadedImage,
          ...formData,
        }),
      });

      const data = await response.json();
      setGeneratedPrompt(data.prompt);
    } catch (error) {
      console.error("プロンプト生成エラー:", error);
      alert("プロンプトの生成に失敗しました");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            LINEスタンプ作成サポートツール
          </h1>
          <p className="text-gray-600">
            AIを使ってLINEスタンプの画像生成プロンプトを簡単に作成
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <ImageUploader onImageUpload={handleImageUpload} />
          </div>

          <div>
            <StampVariationForm
              onSubmit={handleGeneratePrompt}
              isGenerating={isGenerating}
              hasImage={!!uploadedImage}
            />
          </div>
        </div>

        {generatedPrompt && (
          <PromptDisplay prompt={generatedPrompt} />
        )}
      </div>
    </div>
  );
}
