import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  Platform,
  TextInput,
  Share,
  Clipboard,
} from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter, useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";

export default function OCRResultScreen() {
  const router = useRouter();
  const { recognizedText, imageUri } = useLocalSearchParams();
  const [editableText, setEditableText] = useState(String(recognizedText || ""));
  const [isEditing, setIsEditing] = useState(false);

  const handleCopy = async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    try {
      await Clipboard.setString(editableText);
      Alert.alert("成功", "文本已复制到剪贴板");
    } catch (error) {
      Alert.alert("错误", "复制失败");
    }
  };

  const handleShare = async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    try {
      await Share.share({
        message: editableText,
        title: "分享识别的文本",
      });
    } catch (error) {
      Alert.alert("错误", "分享失败");
    }
  };

  const handleSave = async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    try {
      Alert.alert("成功", "文本已保存");
      router.back();
    } catch (error) {
      Alert.alert("错误", "保存失败");
    }
  };

  const handleExport = async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    Alert.alert("导出", "导出功能开发中...");
  };

  return (
    <ScreenContainer className="bg-background">
      {/* 顶部导航 */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-border">
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7}>
          <Text className="text-primary text-base font-medium">返回</Text>
        </TouchableOpacity>
        <Text className="text-foreground font-semibold">识别结果</Text>
        <TouchableOpacity
          onPress={() => setIsEditing(!isEditing)}
          activeOpacity={0.7}
        >
          <Text className="text-primary text-base font-medium">
            {isEditing ? "完成" : "编辑"}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingVertical: 16 }}>
        {/* 原始图片预览 */}
        {imageUri && (
          <View className="px-4 mb-4">
            <Text className="text-foreground font-semibold text-sm mb-2">原始图片</Text>
            <Image
              source={{ uri: String(imageUri) }}
              className="w-full h-40 rounded-lg bg-muted"
              resizeMode="cover"
            />
          </View>
        )}

        {/* 识别结果文本 */}
        <View className="px-4 mb-4">
          <Text className="text-foreground font-semibold text-sm mb-2">识别文本</Text>
          {isEditing ? (
            <TextInput
              value={editableText}
              onChangeText={setEditableText}
              multiline
              numberOfLines={8}
              className="bg-surface border border-border rounded-lg p-3 text-foreground"
              placeholderTextColor="#9BA1A6"
              placeholder="编辑文本..."
            />
          ) : (
            <View className="bg-surface border border-border rounded-lg p-3">
              <Text className="text-foreground leading-relaxed">{editableText}</Text>
            </View>
          )}
        </View>

        {/* 统计信息 */}
        <View className="px-4 mb-6">
          <View className="bg-surface rounded-lg p-3 flex-row justify-around">
            <View className="items-center">
              <Text className="text-muted text-xs">字符数</Text>
              <Text className="text-foreground font-semibold text-lg">
                {editableText.length}
              </Text>
            </View>
            <View className="items-center">
              <Text className="text-muted text-xs">行数</Text>
              <Text className="text-foreground font-semibold text-lg">
                {editableText.split("\n").length}
              </Text>
            </View>
            <View className="items-center">
              <Text className="text-muted text-xs">单词数</Text>
              <Text className="text-foreground font-semibold text-lg">
                {editableText.split(/\s+/).filter((w) => w.length > 0).length}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* 底部操作按钮 */}
      <View className="px-4 pb-6 gap-2">
        {/* 主要操作 */}
        <TouchableOpacity
          onPress={handleSave}
          className="bg-primary rounded-lg py-3 items-center justify-center"
          activeOpacity={0.8}
        >
          <Text className="text-white font-semibold">保存文本</Text>
        </TouchableOpacity>

        {/* 次要操作 */}
        <View className="flex-row gap-2">
          <TouchableOpacity
            onPress={handleCopy}
            className="flex-1 border border-primary rounded-lg py-3 items-center justify-center"
            activeOpacity={0.7}
          >
            <Text className="text-primary font-medium">复制</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleShare}
            className="flex-1 border border-border rounded-lg py-3 items-center justify-center"
            activeOpacity={0.7}
          >
            <Text className="text-foreground font-medium">分享</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleExport}
            className="flex-1 border border-border rounded-lg py-3 items-center justify-center"
            activeOpacity={0.7}
          >
            <Text className="text-foreground font-medium">导出</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScreenContainer>
  );
}
