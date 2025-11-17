import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

// OpenAI APIクライアントの初期化
// 環境変数OPENAI_API_KEYが設定されている場合のみ使用
const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })
  : null;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      image,
      theme,
      style,
      emotions,
      messages,
      customMessages,
      variations,
      additionalNotes,
    } = body;

    // OpenAI APIキーが設定されていない場合は、サンプルプロンプトを返す
    if (!openai) {
      const samplePrompt = generateSamplePrompt(body);
      return NextResponse.json({ prompt: samplePrompt });
    }

    // AIを使ってプロンプトを生成
    const allMessages = [...messages];
    if (customMessages) {
      const customList = customMessages.split(",").map((m: string) => m.trim());
      allMessages.push(...customList);
    }

    const systemPrompt = `あなたは、LINEスタンプの画像生成プロンプトを作成する専門家です。
ユーザーが提供した情報を基に、画像生成AI(DALL-E、Midjourney、Stable Diffusionなど)で使用できる
高品質な英語プロンプトを作成してください。

プロンプト作成の重要なポイント:
1. LINEスタンプに適したサイズとレイアウト(370×320px推奨)
2. 背景は透明または単色
3. キャラクターや要素は中央に配置
4. 表情や感情が明確に伝わる
5. メッセージテキストが読みやすい
6. スタンプとして使いやすいシンプルなデザイン
7. 一貫性のあるアートスタイル`;

    const userPrompt = `以下の情報を基に、LINEスタンプ用の画像生成プロンプトを作成してください:

テーマ: ${theme}
イラストスタイル: ${style}
表現したい感情: ${emotions.join(", ")}
スタンプのメッセージ: ${allMessages.join(", ")}
バリエーション数: ${variations}個
${additionalNotes ? `追加の要望: ${additionalNotes}` : ""}

画像も提供されていますので、この画像のスタイルや特徴を参考にしてください。

英語で、画像生成AIに直接使用できる詳細なプロンプトを作成してください。
プロンプトには以下を含めてください:
- アートスタイルとテクニック
- キャラクターの詳細な説明
- 表情や感情の表現
- 色使いや雰囲気
- レイアウトと構図
- LINEスタンプに適した仕様`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: [
            { type: "text", text: userPrompt },
            {
              type: "image_url",
              image_url: {
                url: image,
              },
            },
          ],
        },
      ],
      max_tokens: 1000,
      temperature: 0.7,
    });

    const generatedPrompt = response.choices[0]?.message?.content || "";

    return NextResponse.json({ prompt: generatedPrompt });
  } catch (error) {
    console.error("プロンプト生成エラー:", error);

    // エラー時はサンプルプロンプトを返す
    const body = await request.json();
    const samplePrompt = generateSamplePrompt(body);

    return NextResponse.json({
      prompt: samplePrompt,
      note: "OpenAI APIが利用できないため、サンプルプロンプトを生成しました。"
    });
  }
}

// サンプルプロンプトを生成する関数
function generateSamplePrompt(data: any): string {
  const {
    theme,
    style,
    emotions,
    messages,
    customMessages,
    variations,
    additionalNotes,
  } = data;

  const allMessages = [...(messages || [])];
  if (customMessages) {
    const customList = customMessages.split(",").map((m: string) => m.trim());
    allMessages.push(...customList);
  }

  const styleMap: { [key: string]: string } = {
    可愛い: "cute, kawaii",
    ゆるい: "loose, relaxed, yuru-chara style",
    リアル: "realistic, detailed",
    アニメ風: "anime style, manga style",
    シンプル: "simple, minimalist",
    ポップ: "pop art, vibrant",
    おしゃれ: "stylish, fashionable, trendy",
  };

  const englishStyle = styleMap[style] || style;

  return `LINE Sticker Design Prompt:

Create ${variations} variations of ${englishStyle} ${theme} character stickers for LINE messaging app.

Art Style:
- ${englishStyle} illustration style
- Clean lines and clear expressions
- Optimized for 370×320px format
- Transparent or simple background
- Bold, easy-to-read text overlay

Character Details:
- Theme: ${theme}
- Emotions to express: ${emotions.join(", ")}
- Messages to include: ${allMessages.join(", ")}

Technical Specifications:
- PNG format with transparent background
- Clear, centered character composition
- Expressive facial features and body language
- Text integrated naturally into design
- Consistent character design across all variations
${additionalNotes ? `\nAdditional Notes:\n- ${additionalNotes}` : ""}

Style Reference:
- Use the uploaded image as a style reference
- Match the color palette and artistic approach
- Maintain character consistency
- Ensure each sticker clearly conveys its message

Generate variations that are visually cohesive while expressing different emotions and messages suitable for daily conversation in LINE chats.`;
}
