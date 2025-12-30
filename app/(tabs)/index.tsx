import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  ActivityIndicator,
  Alert,
  Platform,
} from "react-native";
import { useState, useEffect, useCallback } from "react";
import { ScreenContainer } from "@/components/screen-container";
import * as ImagePicker from "expo-image-picker";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import { ScannerStorage } from "@/lib/scanner-storage";
import type { ScannedDocument } from "@/types/scanner";

export default function HomeScreen() {
  const router = useRouter();
  const [documents, setDocuments] = useState<ScannedDocument[]>([]);
  const [loading, setLoading] = useState(true);

  // 加载文档
  const loadDocuments = useCallback(async () => {
    try {
      const data = await ScannerStorage.getDocuments();
      setDocuments(data.slice(0, 12)); // 显示最近 12 个
    } catch (error) {
      console.error("Failed to load documents:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  // 请求相机权限
  const requestCameraPermission = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("需要相机权限", "请在设置中允许访问相机");
      return false;
    }
    return true;
  };

  // 开始扫描
  const handleStartScan = async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    const hasPermission = await requestCameraPermission();
    if (!hasPermission) return;

    router.push("/camera");
  };

  // 查看文档
  const handleDocumentPress = (document: ScannedDocument) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.push({
      pathname: "/document",
      params: { documentId: document.id },
    });
  };

  // 删除文档
  const handleDeleteDocument = (id: string, name: string) => {
    Alert.alert("删除文档", `确定要删除 "${name}" 吗？`, [
      { text: "取消", style: "cancel" },
      {
        text: "删除",
        style: "destructive",
        onPress: async () => {
          try {
            await ScannerStorage.deleteDocument(id);
            setDocuments((prev) => prev.filter((doc) => doc.id !== id));
            if (Platform.OS !== "web") {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            }
          } catch (error) {
            Alert.alert("错误", "删除失败");
          }
        },
      },
    ]);
  };

  // 渲染文档网格项
  const renderDocumentItem = ({ item }: { item: ScannedDocument }) => (
    <TouchableOpacity
      onPress={() => handleDocumentPress(item)}
      onLongPress={() => handleDeleteDocument(item.id, item.name)}
      className="flex-1 m-2 bg-surface rounded-xl overflow-hidden border border-border"
      activeOpacity={0.7}
    >
      {item.pages.length > 0 && (
        <Image
          source={{ uri: item.pages[0].imageUri }}
          className="w-full h-40 bg-muted"
          resizeMode="cover"
        />
      )}
      <View className="p-2">
        <Text className="text-foreground text-xs font-medium" numberOfLines={2}>
          {item.name}
        </Text>
        <Text className="text-muted text-xs mt-1">{item.pages.length} 页</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScreenContainer className="px-4 pt-6">
      {/* 标题 */}
      <View className="mb-6">
        <Text className="text-3xl font-bold text-foreground">文档扫描</Text>
        <Text className="text-muted text-sm mt-1">智能扫描和管理文档</Text>
      </View>

      {/* 拍照按钮 */}
      <TouchableOpacity
        onPress={handleStartScan}
        className="bg-primary rounded-2xl p-6 mb-6 items-center justify-center"
        activeOpacity={0.8}
        style={{ minHeight: 140 }}
      >
        <View className="w-16 h-16 rounded-full bg-white/20 items-center justify-center mb-3">
          <Text className="text-white text-4xl">📷</Text>
        </View>
        <Text className="text-white font-bold text-xl">开始扫描</Text>
        <Text className="text-white/80 text-sm mt-1">拍照或选择图片</Text>
      </TouchableOpacity>

      {/* 最近文档 */}
      <View className="flex-1">
        <View className="flex-row items-center justify-between mb-3">
          <Text className="text-foreground font-semibold text-lg">最近文档</Text>
          {documents.length > 0 && (
            <TouchableOpacity
              onPress={() => router.push("/library")}
              activeOpacity={0.7}
            >
              <Text className="text-primary text-sm">查看全部</Text>
            </TouchableOpacity>
          )}
        </View>

        {loading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color="#2563EB" />
          </View>
        ) : documents.length === 0 ? (
          <View className="flex-1 items-center justify-center">
            <Text className="text-6xl mb-4">📄</Text>
            <Text className="text-muted text-base">暂无扫描文档</Text>
            <Text className="text-muted text-sm mt-1">点击"开始扫描"创建新文档</Text>
          </View>
        ) : (
          <FlatList
            data={documents}
            keyExtractor={(item) => item.id}
            renderItem={renderDocumentItem}
            numColumns={2}
            scrollEnabled={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}
      </View>
    </ScreenContainer>
  );
}
