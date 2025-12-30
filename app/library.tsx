import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  ActivityIndicator,
  TextInput,
  Alert,
  Platform,
} from "react-native";
import { useState, useEffect, useCallback } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import { ScannerStorage } from "@/lib/scanner-storage";
import type { ScannedDocument } from "@/types/scanner";

export default function LibraryScreen() {
  const router = useRouter();
  const [documents, setDocuments] = useState<ScannedDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredDocuments, setFilteredDocuments] = useState<ScannedDocument[]>([]);

  // 加载文档
  const loadDocuments = useCallback(async () => {
    try {
      const data = await ScannerStorage.getDocuments();
      setDocuments(data);
      setFilteredDocuments(data);
    } catch (error) {
      console.error("Failed to load documents:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  // 搜索文档
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredDocuments(documents);
    } else {
      const query = searchQuery.toLowerCase();
      setFilteredDocuments(
        documents.filter(
          (doc) =>
            doc.name.toLowerCase().includes(query) ||
            doc.tags?.some((tag) => tag.toLowerCase().includes(query))
        )
      );
    }
  }, [searchQuery, documents]);

  // 查看文档
  const handleDocumentPress = (document: ScannedDocument) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    // 使用相对路径导航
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

  // 渲染文档项
  const renderDocumentItem = ({ item }: { item: ScannedDocument }) => (
    <TouchableOpacity
      onPress={() => handleDocumentPress(item)}
      onLongPress={() => handleDeleteDocument(item.id, item.name)}
      className="flex-row items-center bg-surface rounded-lg border border-border p-3 mb-2"
      activeOpacity={0.7}
    >
      {item.pages.length > 0 && (
        <Image
          source={{ uri: item.pages[0].imageUri }}
          className="w-16 h-20 rounded bg-muted mr-3"
          resizeMode="cover"
        />
      )}
      <View className="flex-1">
        <Text className="text-foreground font-medium" numberOfLines={1}>
          {item.name}
        </Text>
        <Text className="text-muted text-xs mt-1">{item.pages.length} 页</Text>
        <Text className="text-muted text-xs">
          {new Date(item.updatedAt).toLocaleDateString()}
        </Text>
      </View>
      <Text className="text-muted">›</Text>
    </TouchableOpacity>
  );

  return (
    <ScreenContainer className="px-4 pt-4">
      {/* 顶部导航 */}
      <View className="flex-row items-center justify-between mb-4">
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7}>
          <Text className="text-primary text-base font-medium">‹ 返回</Text>
        </TouchableOpacity>
        <Text className="text-foreground font-semibold text-lg">文档库</Text>
        <View style={{ width: 50 }} />
      </View>

      {/* 搜索框 */}
      <View className="mb-4 flex-row items-center bg-surface rounded-lg border border-border px-3 py-2">
        <Text className="text-muted mr-2">🔍</Text>
        <TextInput
          placeholder="搜索文档..."
          placeholderTextColor="#9BA1A6"
          value={searchQuery}
          onChangeText={setSearchQuery}
          className="flex-1 text-foreground text-base"
        />
      </View>

      {/* 文档列表 */}
      {loading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#2563EB" />
        </View>
      ) : filteredDocuments.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-6xl mb-4">📄</Text>
          <Text className="text-muted text-base">
            {documents.length === 0 ? "暂无文档" : "未找到匹配的文档"}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredDocuments}
          keyExtractor={(item) => item.id}
          renderItem={renderDocumentItem}
          scrollEnabled={true}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </ScreenContainer>
  );
}
