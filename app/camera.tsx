import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Platform,
} from "react-native";
import { useState, useRef, useEffect } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";

export default function CameraScreen() {
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  // 模拟相机功能（Web 预览版本）
  const handleCapture = async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    setIsProcessing(true);

    try {
      // 模拟拍照延迟
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // 跳转到编辑页面
      router.push({
        pathname: "/edit",
        params: {
          imageUri: "https://via.placeholder.com/400x600?text=Scanned+Document",
        },
      });
    } catch (error) {
      Alert.alert("错误", "拍照失败，请重试");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCancel = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.back();
  };

  // 长按选择照片
  const handleLongPressCapture = async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: false,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled && result.assets.length > 0) {
        const imageUri = result.assets[0].uri;
        router.push({
          pathname: "/edit",
          params: { imageUri },
        });
      }
    } catch (error) {
      Alert.alert("错误", "打开相册失败");
    }
  };

  return (
    <ScreenContainer className="bg-black justify-between pb-6">
      {/* 顶部导航 */}
      <View className="flex-row items-center justify-between px-4 pt-4">
        <TouchableOpacity onPress={handleCancel} activeOpacity={0.7}>
          <Text className="text-white text-base font-medium">取消</Text>
        </TouchableOpacity>
        <Text className="text-white font-semibold text-lg">扫描文档</Text>
        <View style={{ width: 50 }} />
      </View>

      {/* 相机预览区域 */}
      <View className="flex-1 items-center justify-center bg-black/50 rounded-2xl mx-4 mb-6">
        {isProcessing ? (
          <View className="items-center">
            <ActivityIndicator size="large" color="#FFFFFF" />
            <Text className="text-white mt-4">处理中...</Text>
          </View>
        ) : (
          <View className="items-center">
            <Text className="text-white text-6xl mb-4">📷</Text>
            <Text className="text-white text-base">将文档放在相机中心</Text>
            <Text className="text-white/60 text-sm mt-2">系统将自动检测文档边界</Text>
          </View>
        )}
      </View>

      {/* 底部操作栏 */}
      <View className="flex-row items-center justify-between px-4">
        <TouchableOpacity
          className="w-12 h-12 rounded-full bg-white/20 items-center justify-center"
          activeOpacity={0.7}
        >
          <Text className="text-white text-xl">🔦</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleCapture}
          onLongPress={handleLongPressCapture}
          delayLongPress={500}
          disabled={isProcessing}
          className="w-16 h-16 rounded-full bg-primary items-center justify-center"
          activeOpacity={0.8}
        >
          <View className="w-14 h-14 rounded-full border-2 border-white" />
        </TouchableOpacity>

        <TouchableOpacity
          className="w-12 h-12 rounded-full bg-white/20 items-center justify-center"
          activeOpacity={0.7}
        >
          <Text className="text-white text-xl">⚙️</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}
