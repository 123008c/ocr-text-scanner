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
      
      // 构建 tRPC 批量请求
      const apiBaseUrl = getApiBaseUrl();
      const apiUrl = `${apiBaseUrl}/api/trpc/ocr.recognizeText?batch=1`;
      
      const requestBody = {
        "0": {
          imageUrl,
          language,
        },
      };

      console.log("API URL:", apiUrl);
      console.log("Request body structure:", Object.keys(requestBody));

      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(requestBody),
      });

      console.log("Response status:", response.status);
      console.log("Response headers:", Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        const errorText = await response.text();
        console.error("API error response:", errorText.substring(0, 500));
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
      }

      const responseText = await response.text();
      console.log("Raw response:", responseText.substring(0, 500));
      
      const data = JSON.parse(responseText);
      console.log("Parsed response structure:", Object.keys(data));

      // tRPC batch 响应格式: [{ result: { data: {...} } }]
      if (Array.isArray(data) && data.length > 0) {
        const firstItem = data[0];
        console.log("First item keys:", Object.keys(firstItem));
        
        if (firstItem.error) {
          console.error("API returned error:", firstItem.error);
          throw new Error(firstItem.error.json?.message || "API error");
        }
        
        const result = firstItem.result?.data;
        if (!result) {
          console.error("No result.data in response:", firstItem);
          throw new Error("Invalid API response structure");
        }

        console.log("OCR result:", result);

        return {
          text: result.text || "",
          confidence: result.confidence || 0.9,
          language: result.language || language,
        };
      }

      throw new Error("Invalid response format");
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
    console.log("Converting image to base64, URI:", uri.substring(0, 100));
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
