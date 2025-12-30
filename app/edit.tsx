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
const CORNER_SIZE = 40;

interface Corner {
  x: number;
  y: number;
}

export default function EditScreen() {
  const router = useRouter();
  const { imageUri } = useLocalSearchParams();
  const [selectedFilter, setSelectedFilter] = useState<FilterType>("original");
  const [brightness, setBrightness] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [showCornerAdjuster, setShowCornerAdjuster] = useState(false);
  const [imageWidth, setImageWidth] = useState(300);
  const [imageHeight, setImageHeight] = useState(400);

  // 四个角的位置
  const [corners, setCorners] = useState<{
    topLeft: Corner;
    topRight: Corner;
    bottomLeft: Corner;
    bottomRight: Corner;
  }>({
    topLeft: { x: 0, y: 0 },
    topRight: { x: 300, y: 0 },
    bottomLeft: { x: 0, y: 400 },
    bottomRight: { x: 300, y: 400 },
  });

  // 当前拖动的角
  const [draggingCorner, setDraggingCorner] = useState<
    "topLeft" | "topRight" | "bottomLeft" | "bottomRight" | null
  >(null);

  // 处理图片加载完成，获取实际尺寸
  const handleImageLoad = (event: any) => {
    const { width, height } = event.nativeEvent.source;
    const maxWidth = 300;
    const scale = maxWidth / width;
    const scaledHeight = height * scale;

    setImageWidth(maxWidth);
    setImageHeight(scaledHeight);

    setCorners({
      topLeft: { x: 0, y: 0 },
      topRight: { x: maxWidth, y: 0 },
      bottomLeft: { x: 0, y: scaledHeight },
      bottomRight: { x: maxWidth, y: scaledHeight },
    });
  };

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

  // 处理角点拖动
  const handleCornerPressIn = (
    corner: "topLeft" | "topRight" | "bottomLeft" | "bottomRight"
  ) => {
    setDraggingCorner(corner);
  };

  const handleCornerPressOut = () => {
    setDraggingCorner(null);
  };

  // 移动角点
  const moveCorner = (
    corner: "topLeft" | "topRight" | "bottomLeft" | "bottomRight",
    dx: number,
    dy: number
  ) => {
    setCorners((prev) => {
      const newCorner = { ...prev[corner] };
      newCorner.x = Math.max(0, Math.min(imageWidth, newCorner.x + dx));
      newCorner.y = Math.max(0, Math.min(imageHeight, newCorner.y + dy));
      return {
        ...prev,
        [corner]: newCorner,
      };
    });
  };

  // 绘制角点
  const renderCorner = (
    position: Corner,
    cornerName: "topLeft" | "topRight" | "bottomLeft" | "bottomRight"
  ) => {
    const isActive = draggingCorner === cornerName;

    return (
      <View
        key={cornerName}
        style={{
          position: "absolute",
          left: position.x - CORNER_SIZE / 2,
          top: position.y - CORNER_SIZE / 2,
          width: CORNER_SIZE,
          height: CORNER_SIZE,
          justifyContent: "center",
          alignItems: "center",
          zIndex: isActive ? 10 : 5,
        }}
      >
        {/* 外圆 */}
        <View
          style={{
            width: CORNER_SIZE,
            height: CORNER_SIZE,
            borderRadius: CORNER_SIZE / 2,
            borderWidth: 2,
            borderColor: isActive ? "#EF4444" : "#2563EB",
            backgroundColor: isActive ? "rgba(239, 68, 68, 0.2)" : "rgba(37, 99, 235, 0.1)",
          }}
        />
        {/* 内圆点 */}
        <View
          style={{
            position: "absolute",
            width: 12,
            height: 12,
            borderRadius: 6,
            backgroundColor: isActive ? "#EF4444" : "#2563EB",
          }}
        />

        {/* 方向按钮 */}
        {showCornerAdjuster && (
          <View style={{ position: "absolute", gap: 4 }}>
            {/* 上下左右微调按钮 */}
            <View style={{ flexDirection: "row", gap: 2 }}>
              <TouchableOpacity
                onPress={() => moveCorner(cornerName, -5, 0)}
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  backgroundColor: "#2563EB",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Text style={{ color: "white", fontSize: 12 }}>←</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => moveCorner(cornerName, 5, 0)}
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  backgroundColor: "#2563EB",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Text style={{ color: "white", fontSize: 12 }}>→</Text>
              </TouchableOpacity>
            </View>
            <View style={{ flexDirection: "row", gap: 2 }}>
              <TouchableOpacity
                onPress={() => moveCorner(cornerName, 0, -5)}
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  backgroundColor: "#2563EB",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Text style={{ color: "white", fontSize: 12 }}>↑</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => moveCorner(cornerName, 0, 5)}
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  backgroundColor: "#2563EB",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Text style={{ color: "white", fontSize: 12 }}>↓</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    );
  };

  // 绘制边界线
  const renderBoundaryLines = () => {
    return (
      <>
        {/* 上边线 */}
        <View
          style={{
            position: "absolute",
            left: corners.topLeft.x,
            top: corners.topLeft.y,
            width: corners.topRight.x - corners.topLeft.x,
            height: 1,
            backgroundColor: "#2563EB",
            borderTopWidth: 1,
            borderTopColor: "#2563EB",
          }}
        />
        {/* 右边线 */}
        <View
          style={{
            position: "absolute",
            left: corners.topRight.x,
            top: corners.topRight.y,
            width: 1,
            height: corners.bottomRight.y - corners.topRight.y,
            backgroundColor: "#2563EB",
            borderRightWidth: 1,
            borderRightColor: "#2563EB",
          }}
        />
        {/* 下边线 */}
        <View
          style={{
            position: "absolute",
            left: corners.bottomLeft.x,
            top: corners.bottomRight.y,
            width: corners.bottomRight.x - corners.bottomLeft.x,
            height: 1,
            backgroundColor: "#2563EB",
            borderBottomWidth: 1,
            borderBottomColor: "#2563EB",
          }}
        />
        {/* 左边线 */}
        <View
          style={{
            position: "absolute",
            left: corners.topLeft.x,
            top: corners.topLeft.y,
            width: 1,
            height: corners.bottomLeft.y - corners.topLeft.y,
            backgroundColor: "#2563EB",
            borderLeftWidth: 1,
            borderLeftColor: "#2563EB",
          }}
        />
      </>
    );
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
          <View
            className="bg-surface rounded-xl overflow-hidden border border-border relative"
            style={{
              width: imageWidth,
              height: imageHeight,
              alignSelf: "center",
            }}
          >
            <View
              style={{
                filter: styles.filter,
              }}
            >
              <Image
                source={{ uri: String(imageUri) }}
                className="w-full h-full"
                resizeMode="cover"
                onLoad={handleImageLoad}
                style={{
                  transform: [{ rotate: `${rotation}deg` }],
                }}
              />
            </View>

            {/* 四角拖动调整层 */}
            {showCornerAdjuster && (
              <>
                {renderBoundaryLines()}
                {renderCorner(corners.topLeft, "topLeft")}
                {renderCorner(corners.topRight, "topRight")}
                {renderCorner(corners.bottomLeft, "bottomLeft")}
                {renderCorner(corners.bottomRight, "bottomRight")}
              </>
            )}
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
              <Text className="text-muted text-sm">
                {brightness > 0 ? "+" : ""}
                {brightness}
              </Text>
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
            className="flex-row items-center justify-between p-3 bg-surface rounded-lg border border-border mb-4"
            activeOpacity={0.7}
          >
            <Text className="text-foreground font-medium">旋转</Text>
            <Text className="text-muted">{rotation}°</Text>
          </TouchableOpacity>

          {/* 边界调整 */}
          <TouchableOpacity
            onPress={() => setShowCornerAdjuster(!showCornerAdjuster)}
            className={`flex-row items-center justify-between p-3 rounded-lg border ${
              showCornerAdjuster
                ? "bg-primary/10 border-primary"
                : "bg-surface border-border"
            }`}
            activeOpacity={0.7}
          >
            <Text
              className={`font-medium ${
                showCornerAdjuster ? "text-primary" : "text-foreground"
              }`}
            >
              调整边界
            </Text>
            <Text className="text-lg">{showCornerAdjuster ? "✓" : "→"}</Text>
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
