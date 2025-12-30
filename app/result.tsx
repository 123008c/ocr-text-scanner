import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  ScrollView,
  Platform,
} from "react-native";
import { useState, useEffect } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import * as Clipboard from "expo-clipboard";
import { OcrApi } from "@/lib/ocr-api";
import { OcrStorage } from "@/lib/ocr-storage";
import type { OcrRecord } from "@/types/ocr";

export default function ResultScreen() {
  const params = useLocalSearchParams<{
    recordId?: string;
    imageUri: string;
    text?: string;
  }>();
  const router = useRouter();

  const [imageUri, setImageUri] = useState(params.imageUri);
  const [text, setText] = useState(params.text || "");
  const [loading, setLoading] = useState(!params.text);
  const [error, setError] = useState("");

  // 如果没有传入文字，则进行 OCR 识别
  useEffect(() => {
    if (!params.text && params.imageUri) {
      recognizeImage();
    }
  }, []);

  // 执行 OCR 识别
  const recognizeImage = async () => {
    setLoading(true);
    setError("");

    try {
      const result = await OcrApi.recognizeText(params.imageUri);
      setText(result.text);

      // 自动保存到历史记录
      const settings = await OcrStorage.getSettings();
      if (settings.autoSave) {
        const record: OcrRecord = {
          id: Date.now().toString(),
          imageUri: params.imageUri,
          text: result.text,
          timestamp: Date.now(),
          language: result.language,
        };
        await OcrStorage.saveRecord(record);
      }
    } catch (err) {
      console.error("Recognition error:", err);
      setError("识别失败，请重试");
    } finally {
      setLoading(false);
    }
  };

  // 复制文本
  const handleCopy = async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    if (!text) {
      Alert.alert("提示", "没有可复制的文字");
      return;
    }

    await Clipboard.setStringAsync(text);
    Alert.alert("成功", "已复制到剪贴板");
  };

  // 重新识别
  const handleRetry = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    recognizeImage();
  };

  // 返回
  const handleBack = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.back();
  };

  return (
    <ScreenContainer className="bg-background">
      <ScrollView className="flex-1" contentContainerStyle={{ flexGrow: 1 }}>
        {/* 顶部导航栏 */}
        <View className="flex-row items-center justify-between px-4 py-3 border-b border-border">
          <TouchableOpacity onPress={handleBack} activeOpacity={0.7}>
            <Text className="text-primary text-base font-medium">← 返回</Text>
          </TouchableOpacity>
          <Text className="text-foreground font-semibold text-lg">识别结果</Text>
          <View style={{ width: 50 }} />
        </View>

        {/* 图片预览 */}
        <View className="px-4 py-4">
          <Image
            source={{ uri: imageUri }}
            className="w-full rounded-xl bg-surface"
            style={{ aspectRatio: 4 / 3 }}
            resizeMode="contain"
          />
        </View>

        {/* 识别结果 */}
        <View className="flex-1 px-4 pb-4">
          <Text className="text-foreground font-semibold text-base mb-2">识别文字</Text>

          {loading ? (
            <View className="flex-1 items-center justify-center bg-surface rounded-xl p-8">
              <ActivityIndicator size="large" color="#2563EB" />
              <Text className="text-muted mt-4">正在识别中...</Text>
            </View>
          ) : error ? (
            <View className="flex-1 items-center justify-center bg-surface rounded-xl p-8">
              <Text className="text-6xl mb-4">⚠️</Text>
              <Text className="text-error text-base mb-4">{error}</Text>
              <TouchableOpacity
                onPress={handleRetry}
                className="bg-primary px-6 py-3 rounded-full"
                activeOpacity={0.8}
              >
                <Text className="text-white font-semibold">重新识别</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              <TextInput
                value={text}
                onChangeText={setText}
                multiline
                placeholder="识别的文字将显示在这里..."
                placeholderTextColor="#9BA1A6"
                className="bg-surface rounded-xl p-4 text-foreground text-base border border-border min-h-[200px]"
                style={{ textAlignVertical: "top" }}
              />

              {/* 操作按钮 */}
              <View className="flex-row gap-3 mt-4">
                <TouchableOpacity
                  onPress={handleCopy}
                  className="flex-1 bg-primary rounded-xl py-3 items-center"
                  activeOpacity={0.8}
                >
                  <Text className="text-white font-semibold text-base">复制文本</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={handleRetry}
                  className="flex-1 bg-surface rounded-xl py-3 items-center border border-border"
                  activeOpacity={0.8}
                >
                  <Text className="text-foreground font-semibold text-base">重新识别</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
