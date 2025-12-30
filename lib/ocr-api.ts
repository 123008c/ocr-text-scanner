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
      
      console.log("Starting OCR recognition...");
      console.log("Image URL length:", imageUrl.length);
      
      // 调用服务器 OCR 接口 - 使用正确的 tRPC batch 格式
      const apiUrl = `${getApiBaseUrl()}/api/trpc/ocr.recognizeText`;
      
      const requestBody = {
        "0": {
          imageUrl,
          language,
        },
      };

      console.log("API URL:", apiUrl);
      console.log("Request body keys:", Object.keys(requestBody));

      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(requestBody),
      });

      console.log("Response status:", response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("API error response:", errorText);
        throw new Error(`API request failed: ${response.statusText}`);
      }

      const data = await response.json();
      console.log("API response:", JSON.stringify(data).substring(0, 200));

      // tRPC batch 响应格式: [{ result: { data: {...} } }]
      const result = data[0]?.result?.data;

      if (!result) {
        console.error("Invalid response structure:", data);
        throw new Error("Invalid API response");
      }

      console.log("OCR result:", result);

      return {
        text: result.text || "",
        confidence: result.confidence || 0.9,
        language: result.language || language,
      };
    } catch (error) {
      console.error("OCR recognition failed:", error);
      if (error instanceof Error) {
        throw new Error(`文字识别失败: ${error.message}`);
      }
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
    console.log("Converting image to base64, URI:", uri);
    const response = await fetch(uri);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.statusText}`);
    }
    
    const blob = await response.blob();
    console.log("Image blob size:", blob.size, "type:", blob.type);
    
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        console.log("Base64 conversion complete, length:", result.length);
        resolve(result);
      };
      reader.onerror = () => {
        console.error("FileReader error:", reader.error);
        reject(reader.error);
      };
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    console.error("Failed to convert image to base64:", error);
    throw error;
  }
}
