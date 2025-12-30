import { z } from "zod";
import { COOKIE_NAME } from "../shared/const.js";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { invokeLLM } from "./_core/llm";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // OCR 文字识别路由
  ocr: router({
    recognizeText: publicProcedure
      .input(
        z.object({
          imageUrl: z.string().min(1),
          language: z.string().default("zh-CN"),
        })
      )
      .mutation(async ({ input }) => {
        const { imageUrl, language } = input;

        // 使用 LLM 的视觉能力进行 OCR 识别
        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: `You are an OCR text recognition assistant. Extract all text from the image accurately. Return the result in JSON format:
{
  "text": "extracted text content",
  "confidence": 0.95,
  "language": "detected language code"
}

Rules:
- Preserve original formatting (line breaks, spacing)
- Return empty string if no text found
- Confidence should be between 0 and 1
- Language code should be ISO 639-1 format (e.g., "zh", "en", "ja")`,
            },
            {
              role: "user",
              content: [
                {
                  type: "text",
                  text: `Extract all text from this image. Target language: ${language}`,
                },
                {
                  type: "image_url",
                  image_url: {
                    url: imageUrl,
                    detail: "high",
                  },
                },
              ],
            },
          ],
          response_format: { type: "json_object" },
        });

        const result = JSON.parse(response.choices[0].message.content as string);

        return {
          text: result.text || "",
          confidence: result.confidence || 0.9,
          language: result.language || language,
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
