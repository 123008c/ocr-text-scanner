import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Alert,
  Platform,
} from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter, useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";

export default function PreviewScreen() {
  const router = useRouter();
  const { imageUri, source } = useLocalSearchParams();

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
