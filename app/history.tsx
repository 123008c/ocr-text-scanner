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
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import { OcrStorage } from "@/lib/ocr-storage";
import type { OcrRecord } from "@/types/ocr";

export default function HistoryScreen() {
  const router = useRouter();
  const [records, setRecords] = useState<OcrRecord[]>([]);
  const [loading, setLoading] = useState(true);

  // 加载历史记录
  const loadRecords = useCallback(async () => {
    try {
      const data = await OcrStorage.getRecords();
      setRecords(data);
    } catch (error) {
      console.error("Failed to load records:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  // 删除记录
  const handleDelete = async (id: string) => {
    Alert.alert("确认删除", "确定要删除这条记录吗？", [
      { text: "取消", style: "cancel" },
      {
        text: "删除",
        style: "destructive",
        onPress: async () => {
          try {
            await OcrStorage.deleteRecord(id);
            setRecords((prev) => prev.filter((r) => r.id !== id));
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

  // 清空所有记录
  const handleClearAll = () => {
    Alert.alert("确认清空", "确定要清空所有历史记录吗？此操作不可恢复。", [
      { text: "取消", style: "cancel" },
      {
        text: "清空",
        style: "destructive",
        onPress: async () => {
          try {
            await OcrStorage.clearRecords();
            setRecords([]);
            if (Platform.OS !== "web") {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            }
          } catch (error) {
            Alert.alert("错误", "清空失败");
          }
        },
      },
    ]);
  };

  // 查看详情
  const handleRecordPress = (record: OcrRecord) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.push({
      pathname: "/result",
      params: {
        recordId: record.id,
        imageUri: record.imageUri,
        text: record.text,
      },
    });
  };

  // 格式化时间
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // 渲染记录项
  const renderRecord = ({ item }: { item: OcrRecord }) => (
    <TouchableOpacity
      onPress={() => handleRecordPress(item)}
      className="flex-row bg-surface rounded-xl p-3 mb-3 border border-border"
      activeOpacity={0.7}
    >
      <Image
        source={{ uri: item.imageUri }}
        className="w-20 h-20 rounded-lg bg-muted"
        resizeMode="cover"
      />
      <View className="flex-1 ml-3 justify-between py-1">
        <Text className="text-foreground text-sm font-medium" numberOfLines={3}>
          {item.text || "未识别到文字"}
        </Text>
        <Text className="text-muted text-xs">{formatTime(item.timestamp)}</Text>
      </View>
      <TouchableOpacity
        onPress={() => handleDelete(item.id)}
        className="justify-center px-2"
        activeOpacity={0.7}
      >
        <Text className="text-error text-xl">🗑️</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <ScreenContainer className="bg-background">
      {/* 顶部导航栏 */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-border">
        <TouchableOpacity
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Text className="text-primary text-base font-medium">← 返回</Text>
        </TouchableOpacity>
        <Text className="text-foreground font-semibold text-lg">历史记录</Text>
        {records.length > 0 && (
          <TouchableOpacity onPress={handleClearAll} activeOpacity={0.7}>
            <Text className="text-error text-sm font-medium">清空</Text>
          </TouchableOpacity>
        )}
        {records.length === 0 && <View style={{ width: 50 }} />}
      </View>

      {/* 记录列表 */}
      <View className="flex-1 px-4 pt-4">
        {loading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color="#2563EB" />
          </View>
        ) : records.length === 0 ? (
          <View className="flex-1 items-center justify-center">
            <Text className="text-6xl mb-4">📝</Text>
            <Text className="text-muted text-base">暂无历史记录</Text>
            <Text className="text-muted text-sm mt-1">开始识别文字后会显示在这里</Text>
          </View>
        ) : (
          <FlatList
            data={records}
            keyExtractor={(item) => item.id}
            renderItem={renderRecord}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}
      </View>
    </ScreenContainer>
  );
}
