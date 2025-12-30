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
import { OcrStorage } from "@/lib/ocr-storage";
import type { OcrRecord } from "@/types/ocr";

export default function HomeScreen() {
  const router = useRouter();
  const [records, setRecords] = useState<OcrRecord[]>([]);
  const [loading, setLoading] = useState(true);

  // 加载历史记录
  const loadRecords = useCallback(async () => {
    try {
      const data = await OcrStorage.getRecords();
      setRecords(data.slice(0, 10)); // 只显示最近 10 条
    } catch (error) {
      console.error("Failed to load records:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  // 请求相机权限
  const requestCameraPermission = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("需要相机权限", "请在设置中允许访问相机");
      return false;
    }
    return true;
  };

  // 请求相册权限
  const requestMediaLibraryPermission = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("需要相册权限", "请在设置中允许访问相册");
      return false;
    }
    return true;
  };

  // 拍照识别
  const handleTakePhoto = async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    const hasPermission = await requestCameraPermission();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: "images" as any,
        quality: 0.8,
        allowsEditing: false,
      });

      if (!result.canceled && result.assets[0]) {
        router.push({
          pathname: "/result",
          params: { imageUri: result.assets[0].uri },
        });
      }
    } catch (error) {
      console.error("Camera error:", error);
      Alert.alert("错误", "无法打开相机");
    }
  };

  // 从相册选择
  const handlePickImage = async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    const hasPermission = await requestMediaLibraryPermission();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: "images" as any,
        quality: 0.8,
        allowsEditing: false,
      });

      if (!result.canceled && result.assets[0]) {
        router.push({
          pathname: "/result",
          params: { imageUri: result.assets[0].uri },
        });
      }
    } catch (error) {
      console.error("Image picker error:", error);
      Alert.alert("错误", "无法打开相册");
    }
  };

  // 查看历史记录详情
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
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "刚刚";
    if (minutes < 60) return `${minutes}分钟前`;
    if (hours < 24) return `${hours}小时前`;
    if (days < 7) return `${days}天前`;
    return date.toLocaleDateString("zh-CN");
  };

  // 渲染历史记录项
  const renderRecord = ({ item }: { item: OcrRecord }) => (
    <TouchableOpacity
      onPress={() => handleRecordPress(item)}
      className="flex-row bg-surface rounded-xl p-3 mb-3 border border-border"
      activeOpacity={0.7}
    >
      <Image
        source={{ uri: item.imageUri }}
        className="w-16 h-16 rounded-lg bg-muted"
        resizeMode="cover"
      />
      <View className="flex-1 ml-3 justify-center">
        <Text className="text-foreground text-sm font-medium" numberOfLines={2}>
          {item.text || "未识别到文字"}
        </Text>
        <Text className="text-muted text-xs mt-1">{formatTime(item.timestamp)}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScreenContainer className="px-4 pt-6">
      {/* 标题 */}
      <View className="mb-6">
        <Text className="text-3xl font-bold text-foreground">文字扫描王</Text>
        <Text className="text-muted text-sm mt-1">拍照或选择图片，智能识别文字</Text>
      </View>

      {/* 操作按钮 */}
      <View className="flex-row gap-3 mb-6">
        <TouchableOpacity
          onPress={handleTakePhoto}
          className="flex-1 bg-primary rounded-2xl p-4 items-center justify-center"
          activeOpacity={0.8}
          style={{ minHeight: 120 }}
        >
          <View className="w-12 h-12 rounded-full bg-white/20 items-center justify-center mb-2">
            <Text className="text-white text-2xl">📷</Text>
          </View>
          <Text className="text-white font-semibold text-base">拍照识别</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handlePickImage}
          className="flex-1 bg-surface rounded-2xl p-4 items-center justify-center border-2 border-primary"
          activeOpacity={0.8}
          style={{ minHeight: 120 }}
        >
          <View className="w-12 h-12 rounded-full bg-primary/10 items-center justify-center mb-2">
            <Text className="text-2xl">🖼️</Text>
          </View>
          <Text className="text-primary font-semibold text-base">选择图片</Text>
        </TouchableOpacity>
      </View>

      {/* 历史记录 */}
      <View className="flex-1">
        <View className="flex-row items-center justify-between mb-3">
          <Text className="text-foreground font-semibold text-lg">最近识别</Text>
          {records.length > 0 && (
            <TouchableOpacity
              onPress={() => router.push("/history")}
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
        ) : records.length === 0 ? (
          <View className="flex-1 items-center justify-center">
            <Text className="text-6xl mb-4">📝</Text>
            <Text className="text-muted text-base">暂无识别记录</Text>
            <Text className="text-muted text-sm mt-1">开始拍照或选择图片识别文字</Text>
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
