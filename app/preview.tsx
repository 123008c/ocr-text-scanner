import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Alert,
  Platform,
  ActivityIndicator,
} from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter, useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";
import { getApiBaseUrl } from "@/constants/oauth";

export default function PreviewScreen() {
  const router = useRouter();
  const { imageUri, source } = useLocalSearchParams();
  const [isRecognizing, setIsRecognizing] = useState(false);

  const handleCrop = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    // 进入裁剪/编辑页面
    router.push({
      pathname: "/edit",
      params: { imageUri },
    });
  };

  const handleSave = async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    try {
      Alert.alert("成功", "文档已保存");
      router.back();
    } catch (error) {
      Alert.alert("错误", "保存失败");
    }
  };

  const handleRetake = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.back();
  };

  const handleRecognize = async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    setIsRecognizing(true);

    try {
      // 调用 OCR API
      const apiUrl = getApiBaseUrl() || "http://127.0.0.1:3000";
      const response = await fetch(`${apiUrl}/api/trpc/ocr.recognizeText`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          0: {
            json: {
              imageUrl: String(imageUri),
            },
          },
        }),
      });

      const data = await response.json();

      if (data[0]?.result?.data?.json?.text) {
        // 跳转到识别结果页面
        router.push({
          pathname: "/ocr-result",
          params: {
            recognizedText: data[0].result.data.json.text,
            imageUri,
          },
        });
      } else {
        Alert.alert("识别失败", "未能识别到文字，请尝试其他图片");
      }
    } catch (error) {
      console.error("OCR error:", error);
      Alert.alert("错误", "识别过程中出错，请重试");
    } finally {
      setIsRecognizing(false);
    }
  };

  return (
    <ScreenContainer className="bg-background">
      {/* 顶部导航 */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-border">
        <TouchableOpacity onPress={handleRetake} activeOpacity={0.7}>
          <Text className="text-primary text-base font-medium">返回</Text>
        </TouchableOpacity>
        <Text className="text-foreground font-semibold">预览</Text>
        <View style={{ width: 50 }} />
      </View>

      {/* 图片预览 */}
      <View className="flex-1 items-center justify-center px-4 py-6">
        <View className="bg-surface rounded-xl overflow-hidden border border-border w-full max-w-sm">
          <Image
            source={{ uri: String(imageUri) }}
            className="w-full h-96"
            resizeMode="contain"
          />
        </View>
      </View>

      {/* 底部操作按钮 */}
      <View className="px-4 pb-6 gap-3">
        {/* OCR 识别按钮 */}
        <TouchableOpacity
          onPress={handleRecognize}
          disabled={isRecognizing}
          className="bg-success rounded-lg py-3 items-center justify-center flex-row gap-2"
          activeOpacity={0.8}
        >
          {isRecognizing ? (
            <>
              <ActivityIndicator size="small" color="white" />
              <Text className="text-white font-semibold">识别中...</Text>
            </>
          ) : (
            <>
              <Text className="text-lg">✨</Text>
              <Text className="text-white font-semibold">识别文字</Text>
            </>
          )}
        </TouchableOpacity>

        {/* 裁剪按钮 */}
        <TouchableOpacity
          onPress={handleCrop}
          className="bg-primary rounded-lg py-3 items-center justify-center"
          activeOpacity={0.8}
        >
          <Text className="text-white font-semibold">裁剪并编辑</Text>
        </TouchableOpacity>

        {/* 直接保存按钮 */}
        <TouchableOpacity
          onPress={handleSave}
          className="border border-primary rounded-lg py-3 items-center justify-center"
          activeOpacity={0.7}
        >
          <Text className="text-primary font-medium">直接保存</Text>
        </TouchableOpacity>

        {/* 重新拍照按钮 */}
        <TouchableOpacity
          onPress={handleRetake}
          className="border border-border rounded-lg py-3 items-center justify-center"
          activeOpacity={0.7}
        >
          <Text className="text-foreground font-medium">重新拍照</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}
