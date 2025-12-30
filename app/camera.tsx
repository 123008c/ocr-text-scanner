import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Platform,
} from "react-native";
import { useState, useRef } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";

export default function CameraScreen() {
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 拍照（Web 环境模拟）
  const handleCapture = async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    setIsProcessing(true);

    try {
      // 模拟拍照延迟
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // 跳转到预览页面（不直接进入编辑）
      router.push({
        pathname: "/preview",
        params: {
          imageUri: "https://via.placeholder.com/400x600?text=Scanned+Document",
          source: "camera",
        },
      });
    } catch (error) {
      Alert.alert("错误", "拍照失败，请重试");
    } finally {
      setIsProcessing(false);
    }
  };

  // 从相册选择照片（Web 版本）
  const handleSelectFromLibrary = async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    if (Platform.OS === "web") {
      // Web 环境：使用文件输入
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "image/*";
      input.onchange = async (e: any) => {
        const file = e.target.files?.[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (event: any) => {
            const imageUri = event.target.result;
            router.push({
              pathname: "/preview",
              params: {
                imageUri,
                source: "library",
              },
            });
          };
          reader.readAsDataURL(file);
        }
      };
      input.click();
    } else {
      // 原生环境：使用 ImagePicker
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
            pathname: "/preview",
            params: {
              imageUri,
              source: "library",
            },
          });
        }
      } catch (error) {
        Alert.alert("错误", "打开相册失败");
      }
    }
  };

  const handleCancel = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.back();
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
      <View className="flex-row items-center justify-between px-4 gap-4">
        {/* 左侧：相册选择按钮 */}
        <TouchableOpacity
          onPress={handleSelectFromLibrary}
          className="flex-1 flex-row items-center justify-center gap-2 bg-white/20 rounded-full py-3"
          activeOpacity={0.7}
        >
          <Text className="text-white text-xl">📁</Text>
          <Text className="text-white font-medium text-sm">相册</Text>
        </TouchableOpacity>

        {/* 中间：拍照按钮 */}
        <TouchableOpacity
          onPress={handleCapture}
          disabled={isProcessing}
          className="w-16 h-16 rounded-full bg-primary items-center justify-center"
          activeOpacity={0.8}
        >
          <View className="w-14 h-14 rounded-full border-2 border-white" />
        </TouchableOpacity>

        {/* 右侧：闪光灯按钮 */}
        <TouchableOpacity
          className="flex-1 flex-row items-center justify-center gap-2 bg-white/20 rounded-full py-3"
          activeOpacity={0.7}
        >
          <Text className="text-white text-xl">🔦</Text>
          <Text className="text-white font-medium text-sm">闪光灯</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}
