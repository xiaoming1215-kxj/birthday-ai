import { promises as fs } from "fs";
import path from "path";
import LetterClient from "./LetterClient";

export default async function LetterPage() {
  let letterContent = "";

  try {
    const filePath = path.join(process.cwd(), "generated", "letter.txt");
    letterContent = await fs.readFile(filePath, "utf-8");
  } catch {
    // Fallback letter if file doesn't exist
    letterContent =
      "亲爱的 XXX：\n\n这是写给你的第一封生日信。\n\n希望你喜欢这份礼物。\n\n——";
  }

  return <LetterClient letterContent={letterContent} />;
}
