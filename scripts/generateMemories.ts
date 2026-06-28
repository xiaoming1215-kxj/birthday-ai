/**
 * generateMemories.ts
 *
 * 扫描 memories/ 文件夹中的图片，
 * 自动生成 generated/memories.json。
 *
 * 如果配置了 OPENAI_API_KEY，则调用 GPT-4o 根据文件名生成 title 和 caption。
 * 否则使用默认占位文案。
 *
 * 用法: npm run generate
 */

import fs from "fs";
import path from "path";

// ---------- Types ----------

interface MemoryPhoto {
  image: string;
  title: string;
  caption: string;
}

// ---------- Constants ----------

const MEMORIES_DIR = path.join(process.cwd(), "memories");
const GENERATED_DIR = path.join(process.cwd(), "generated");
const OUTPUT_PATH = path.join(GENERATED_DIR, "memories.json");

const SUPPORTED_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".gif",
  ".heic",
  ".heif",
]);

const DEFAULT_TITLE = "属于我们的回忆";
const DEFAULT_CAPTION = "谢谢这些瞬间被认真保存下来。";

// ---------- Helpers ----------

function scanImages(dir: string): string[] {
  if (!fs.existsSync(dir)) {
    console.warn(`⚠️ 目录不存在，已创建: ${dir}`);
    fs.mkdirSync(dir, { recursive: true });
    return [];
  }

  const files = fs.readdirSync(dir);

  return files.filter((file) => {
    const ext = path.extname(file).toLowerCase();
    return SUPPORTED_EXTENSIONS.has(ext);
  });
}

async function generateWithAI(
  images: string[]
): Promise<MemoryPhoto[]> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    console.log("ℹ️ 未配置 OPENAI_API_KEY，使用默认文案。");
    return images.map((image) => ({
      image,
      title: DEFAULT_TITLE,
      caption: DEFAULT_CAPTION,
    }));
  }

  console.log("🤖 正在调用 GPT-4o 生成回忆文案...");

  try {
    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o",
          messages: [
            {
              role: "system",
              content: `你是一个温暖、细腻的文案作者。
根据照片文件名，为每一张照片生成 JSON 格式的 title 和 caption。

要求：
- title: 简洁，8 个字以内，像是给一张照片命名
- caption: 温柔简短，20 字以内，像画外音
- 语气温暖但不煽情
- 全部使用中文

输出格式（仅 JSON，不要其他内容）：
[
  { "image": "filename.jpg", "title": "...", "caption": "..." }
]`,
            },
            {
              role: "user",
              content: `请为以下照片生成回忆文案：\n${images
                .map((img, i) => `${i + 1}. ${img}`)
                .join("\n")}`,
            },
          ],
          temperature: 0.8,
          max_tokens: 2000,
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenAI API 错误 (${response.status}): ${errorText}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "";

    // Clean markdown code fences if present
    const cleaned = content.replace(/```json\n?/gi, "").replace(/```\n?/g, "").trim();
    const parsed: MemoryPhoto[] = JSON.parse(cleaned);

    // Validate and fill missing entries
    return images.map((image) => {
      const match = parsed.find((p) => p.image === image);
      return (
        match || {
          image,
          title: DEFAULT_TITLE,
          caption: DEFAULT_CAPTION,
        }
      );
    });
  } catch (error) {
    console.error("❌ AI 生成失败:", error instanceof Error ? error.message : error);
    console.log("ℹ️ 回退到默认文案。");
    return images.map((image) => ({
      image,
      title: DEFAULT_TITLE,
      caption: DEFAULT_CAPTION,
    }));
  }
}

async function generateDefault(images: string[]): Promise<MemoryPhoto[]> {
  return images.map((image) => ({
    image,
    title: DEFAULT_TITLE,
    caption: DEFAULT_CAPTION,
  }));
}

// ---------- Main ----------

async function main() {
  console.log("🔍 正在扫描 memories/ 文件夹...\n");

  const images = scanImages(MEMORIES_DIR);
  console.log(`📸 找到 ${images.length} 张图片\n`);

  if (images.length === 0) {
    console.log("⚠️  没有找到图片，将生成空的 memories.json");
    fs.mkdirSync(GENERATED_DIR, { recursive: true });
    fs.writeFileSync(OUTPUT_PATH, JSON.stringify([], null, 2), "utf-8");
    console.log(`✅ 已生成: ${OUTPUT_PATH}`);
    return;
  }

  // Sort images for consistent output
  images.sort();

  // Generate memories
  let memories: MemoryPhoto[];

  if (process.env.OPENAI_API_KEY) {
    memories = await generateWithAI(images);
  } else {
    memories = await generateDefault(images);
  }

  // Write output
  fs.mkdirSync(GENERATED_DIR, { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(memories, null, 2), "utf-8");

  console.log(`\n✅ 成功生成 ${memories.length} 条回忆`);
  console.log(`📄 输出: ${OUTPUT_PATH}`);
}

main().catch((error) => {
  console.error("❌ 生成失败:", error);
  process.exit(1);
});
