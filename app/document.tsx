import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  Platform,
  ActivityIndicator,
} from "react-native";
import { useState, useEffect } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter, useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";
import { ScannerStorage } from "@/lib/scanner-storage";
import type { ScannedDocument } from "@/types/scanner";

export default function DocumentScreen() {
  const router = useRouter();
  const { documentId } = useLocalSearchParams();
  const [document, setDocument] = useState<ScannedDocument | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);

  // 加载文档
  useEffect(() => {
    const loadDocument = async () => {
      try {
        if (!documentId) return;
        const doc = await ScannerStorage.getDocument(String(documentId));
        setDocument(doc);
      } catch (error) {
        console.error("Failed to load document:", error);
        Alert.alert("错误", "加载文档失败");
      } finally {
        setLoading(false);
      }
    };

    loadDocument();
  }, [documentId]);

  const handleDelete = () => {
    Alert.alert("删除文档", `确定要删除 "${document?.name}" 吗？`, [
      { text: "取消", style: "cancel" },
      {
        text: "删除",
        style: "destructive",
        onPress: async () => {
          try {
            if (!document) return;
            await ScannerStorage.deleteDocument(document.id);
            if (Platform.OS !== "web") {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            }
            router.back();
          } catch (error) {
            Alert.alert("错误", "删除失败");
          }
        },
      },
    ]);
  };

  const handleShare = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    Alert.alert("分享", "分享功能开发中...");
  };

  const handleExport = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    Alert.alert("导出", "导出功能开发中...");
  };

  if (loading) {
    return (
      <ScreenContainer className="items-center justify-center">
        <ActivityIndicator size="large" color="#2563EB" />
      </ScreenContainer>
    );
  }

  if (!document) {
    return (
      <ScreenContainer className="items-center justify-center">
        <Text className="text-foreground">文档不存在</Text>
      </ScreenContainer>
    );
  }

  const currentPage = document.pages[currentPageIndex];

  return (
    <ScreenContainer className="bg-background">
      {/* 顶部导航 */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-border">
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7}>
          <Text className="text-primary text-base font-medium">‹ 返回</Text>
        </TouchableOpacity>
        <Text className="text-foreground font-semibold text-lg" numberOfLines={1}>
          {document.name}
        </Text>
        <TouchableOpacity onPress={handleDelete} activeOpacity={0.7}>
          <Text className="text-error text-base">🗑</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingVertical: 16 }}>
        {/* 图片预览 */}
        <View className="px-4 mb-6">
          {currentPage && (
            <Image
              source={{ uri: currentPage.imageUri }}
              className="w-full h-96 rounded-lg bg-muted"
              resizeMode="contain"
            />
          )}
        </View>

        {/* 页码指示 */}
        {document.pages.length > 1 && (
          <View className="px-4 mb-6 flex-row items-center justify-center gap-2">
            <TouchableOpacity
              onPress={() => setCurrentPageIndex(Math.max(0, currentPageIndex - 1))}
              disabled={currentPageIndex === 0}
              className="px-3 py-2 rounded-lg bg-surface border border-border"
              activeOpacity={0.7}
            >
              <Text className="text-foreground">‹</Text>
            </TouchableOpacity>
            <Text className="text-foreground text-sm">
              {currentPageIndex + 1} / {document.pages.length}
            </Text>
            <TouchableOpacity
              onPress={() =>
                setCurrentPageIndex(Math.min(document.pages.length - 1, currentPageIndex + 1))
              }
              disabled={currentPageIndex === document.pages.length - 1}
              className="px-3 py-2 rounded-lg bg-surface border border-border"
              activeOpacity={0.7}
            >
              <Text className="text-foreground">›</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* 操作按钮 */}
        <View className="px-4 gap-3">
          <TouchableOpacity
            onPress={handleExport}
            className="bg-primary rounded-lg py-3 items-center justify-center"
            activeOpacity={0.8}
          >
            <Text className="text-white font-semibold">导出为 PDF</Text>
          </TouchableOpacity>

          <View className="flex-row gap-3">
            <TouchableOpacity
              onPress={handleShare}
              className="flex-1 border border-primary rounded-lg py-3 items-center justify-center"
              activeOpacity={0.7}
            >
              <Text className="text-primary font-medium">分享</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {}}
              className="flex-1 border border-border rounded-lg py-3 items-center justify-center"
              activeOpacity={0.7}
            >
              <Text className="text-foreground font-medium">识别文字</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 文档信息 */}
        <View className="px-4 mt-6 p-4 bg-surface rounded-lg border border-border">
          <Text className="text-foreground font-semibold mb-2">文档信息</Text>
          <Text className="text-muted text-sm">
            页数: {document.pages.length}
          </Text>
          <Text className="text-muted text-sm">
            创建时间: {new Date(document.createdAt).toLocaleString()}
          </Text>
          <Text className="text-muted text-sm">
            修改时间: {new Date(document.updatedAt).toLocaleString()}
          </Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
