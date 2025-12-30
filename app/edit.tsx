import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  Platform,
} from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter, useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";
import { ImageProcessor } from "@/lib/image-processor";
import type { FilterType } from "@/types/scanner";

const FILTERS: FilterType[] = ["original", "bw", "grayscale", "enhance", "warm", "cool"];

export default function EditScreen() {
  const router = useRouter();
  const { imageUri } = useLocalSearchParams();
  const [selectedFilter, setSelectedFilter] = useState<FilterType>("original");
  const [brightness, setBrightness] = useState(0);
  const [rotation, setRotation] = useState(0);

  const handleFilterSelect = (filter: FilterType) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setSelectedFilter(filter);
  };

  const handleRotate = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setRotation((prev) => (prev + 90) % 360);
  };

  const handleSave = async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    try {
      // 这里应该保存文档到数据库
      Alert.alert("成功", "文档已保存");
      router.back();
    } catch (error) {
      Alert.alert("错误", "保存失败");
    }
  };

  const styles = ImageProcessor.combineFilters(selectedFilter, brightness, rotation);

  return (
    <ScreenContainer className="bg-background">
      {/* 顶部导航 */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-border">
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7}>
          <Text className="text-primary text-base font-medium">取消</Text>
        </TouchableOpacity>
        <Text className="text-foreground font-semibold">编辑扫描</Text>
        <TouchableOpacity onPress={handleSave} activeOpacity={0.7}>
          <Text className="text-primary text-base font-medium">保存</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingVertical: 16 }}>
        {/* 图片预览 */}
        <View className="px-4 mb-6">
          <View className="bg-surface rounded-xl overflow-hidden border border-border">
            <View
              style={{
                filter: styles.filter,
              }}
            >
              <Image
                source={{ uri: String(imageUri) }}
                className="w-full h-80"
                resizeMode="cover"
                style={{
                  transform: [{ rotate: `${rotation}deg` }],
                }}
              />
            </View>
          </View>
        </View>

        {/* 滤镜选择 */}
        <View className="px-4 mb-6">
          <Text className="text-foreground font-semibold text-base mb-3">滤镜效果</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8 }}
          >
            {FILTERS.map((filter) => (
              <TouchableOpacity
                key={filter}
                onPress={() => handleFilterSelect(filter)}
                className={`px-4 py-2 rounded-full border ${
                  selectedFilter === filter
                    ? "bg-primary border-primary"
                    : "bg-surface border-border"
                }`}
                activeOpacity={0.7}
              >
                <Text
                  className={`text-sm font-medium ${
                    selectedFilter === filter ? "text-white" : "text-foreground"
                  }`}
                >
                  {ImageProcessor.getFilterLabel(filter)}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* 调整选项 */}
        <View className="px-4 mb-6">
          <Text className="text-foreground font-semibold text-base mb-4">调整</Text>

          {/* 亮度 */}
          <View className="mb-4">
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-foreground text-sm">亮度</Text>
              <Text className="text-muted text-sm">{brightness > 0 ? "+" : ""}{brightness}</Text>
            </View>
            <View className="flex-row items-center gap-3">
              <TouchableOpacity
                onPress={() => setBrightness(Math.max(-50, brightness - 10))}
                className="w-8 h-8 rounded-full bg-surface border border-border items-center justify-center"
              >
                <Text className="text-foreground">−</Text>
              </TouchableOpacity>
              <View className="flex-1 h-1 bg-surface rounded-full border border-border" />
              <TouchableOpacity
                onPress={() => setBrightness(Math.min(50, brightness + 10))}
                className="w-8 h-8 rounded-full bg-surface border border-border items-center justify-center"
              >
                <Text className="text-foreground">+</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* 旋转 */}
          <TouchableOpacity
            onPress={handleRotate}
            className="flex-row items-center justify-between p-3 bg-surface rounded-lg border border-border"
            activeOpacity={0.7}
          >
            <Text className="text-foreground font-medium">旋转</Text>
            <Text className="text-muted">{rotation}°</Text>
          </TouchableOpacity>
        </View>

        {/* 操作按钮 */}
        <View className="px-4 mb-6 flex-row gap-3">
          <TouchableOpacity
            onPress={() => router.back()}
            className="flex-1 py-3 rounded-lg border border-border items-center justify-center"
            activeOpacity={0.7}
          >
            <Text className="text-foreground font-medium">重新拍照</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {}}
            className="flex-1 py-3 rounded-lg border border-border items-center justify-center"
            activeOpacity={0.7}
          >
            <Text className="text-foreground font-medium">添加页面</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
