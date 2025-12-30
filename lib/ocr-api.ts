import { getApiBaseUrl } from "@/constants/oauth";

export interface OcrResult {
  text: string;
  confidence?: number;
  language?: string;
}

export const OcrApi = {
  /**
   * 识别图片中的文字
   * @param imageUri 图片 URI (可以是 base64 或文件路径)
   * @param language 识别语言
   */
  async recognizeText(imageUri: string, language: string = "zh-CN"): Promise<OcrResult> {
    try {
      // 将图片转换为 base64 data URL
      const imageUrl = await convertImageToBase64(imageUri);
      
      // 调用服务器 OCR 接口
      const apiUrl = `${getApiBaseUrl()}/api/trpc/ocr.recognizeText`;
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          imageUrl,
          language,
        }),
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.statusText}`);
      }

      const data = await response.json();
      const result = data.result?.data;

      if (!result) {
        throw new Error("Invalid API response");
      }

      return {
        text: result.text || "",
        confidence: result.confidence || 0.9,
        language: result.language || language,
      };
    } catch (error) {
      console.error("OCR recognition failed:", error);
      throw new Error("文字识别失败，请重试");
    }
  },
};

/**
 * 将图片转换为 base64 data URL 格式
 */
async function convertImageToBase64(uri: string): Promise<string> {
  // 如果已经是 data URL，直接返回
  if (uri.startsWith("data:image")) {
    return uri;
  }

  // 对于文件路径，需要读取并转换
  try {
    const response = await fetch(uri);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    console.error("Failed to convert image to base64:", error);
    throw error;
  }
}
