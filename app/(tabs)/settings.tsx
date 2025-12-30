import { View, Text, TouchableOpacity, Switch, Platform, Alert } from "react-native";
import { useState, useEffect } from "react";
import { ScreenContainer } from "@/components/screen-container";
import * as Haptics from "expo-haptics";
import { OcrStorage } from "@/lib/ocr-storage";
import type { OcrSettings } from "@/types/ocr";

export default function SettingsScreen() {
  const [settings, setSettings] = useState<OcrSettings>({
    autoSave: true,
    language: "zh-CN",
    imageQuality: 0.8,
  });

  // 加载设置
  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const data = await OcrStorage.getSettings();
    setSettings(data);
  };

  // 保存设置
  const updateSetting = async (key: keyof OcrSettings, value: any) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    await OcrStorage.saveSettings({ [key]: value });
    
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  // 清空历史记录
  const handleClearHistory = () => {
    Alert.alert("确认清空", "确定要清空所有历史记录吗？此操作不可恢复。", [
      { text: "取消", style: "cancel" },
      {
        text: "清空",
        style: "destructive",
        onPress: async () => {
          try {
            await OcrStorage.clearRecords();
            Alert.alert("成功", "历史记录已清空");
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

  return (
    <ScreenContainer className="px-4 pt-6">
      {/* 标题 */}
      <View className="mb-6">
        <Text className="text-3xl font-bold text-foreground">设置</Text>
        <Text className="text-muted text-sm mt-1">配置应用偏好设置</Text>
      </View>

      {/* 设置项 */}
      <View className="bg-surface rounded-2xl border border-border overflow-hidden">
        {/* 自动保存 */}
        <View className="flex-row items-center justify-between px-4 py-4 border-b border-border">
          <View className="flex-1">
            <Text className="text-foreground font-medium text-base">自动保存历史</Text>
            <Text className="text-muted text-sm mt-1">识别后自动保存到历史记录</Text>
          </View>
          <Switch
            value={settings.autoSave}
            onValueChange={(value) => updateSetting("autoSave", value)}
            trackColor={{ false: "#E5E7EB", true: "#2563EB" }}
            thumbColor="#FFFFFF"
          />
        </View>

        {/* 识别语言 */}
        <View className="px-4 py-4 border-b border-border">
          <Text className="text-foreground font-medium text-base mb-3">识别语言</Text>
          <View className="flex-row flex-wrap gap-2">
            {[
              { label: "中文", value: "zh-CN" },
              { label: "English", value: "en" },
              { label: "日本語", value: "ja" },
              { label: "한국어", value: "ko" },
            ].map((lang) => (
              <TouchableOpacity
                key={lang.value}
                onPress={() => updateSetting("language", lang.value)}
                className={`px-4 py-2 rounded-full border ${
                  settings.language === lang.value
                    ? "bg-primary border-primary"
                    : "bg-background border-border"
                }`}
                activeOpacity={0.7}
              >
                <Text
                  className={`font-medium ${
                    settings.language === lang.value ? "text-white" : "text-foreground"
                  }`}
                >
                  {lang.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 图片质量 */}
        <View className="px-4 py-4">
          <Text className="text-foreground font-medium text-base mb-3">图片质量</Text>
          <View className="flex-row flex-wrap gap-2">
            {[
              { label: "标准", value: 0.6 },
              { label: "高清", value: 0.8 },
              { label: "超清", value: 1.0 },
            ].map((quality) => (
              <TouchableOpacity
                key={quality.value}
                onPress={() => updateSetting("imageQuality", quality.value)}
                className={`px-4 py-2 rounded-full border ${
                  settings.imageQuality === quality.value
                    ? "bg-primary border-primary"
                    : "bg-background border-border"
                }`}
                activeOpacity={0.7}
              >
                <Text
                  className={`font-medium ${
                    settings.imageQuality === quality.value ? "text-white" : "text-foreground"
                  }`}
                >
                  {quality.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      {/* 数据管理 */}
      <View className="mt-6">
        <Text className="text-foreground font-semibold text-lg mb-3">数据管理</Text>
        <TouchableOpacity
          onPress={handleClearHistory}
          className="bg-surface rounded-2xl px-4 py-4 border border-border"
          activeOpacity={0.7}
        >
          <Text className="text-error font-medium text-base">清空历史记录</Text>
          <Text className="text-muted text-sm mt-1">删除所有识别历史记录</Text>
        </TouchableOpacity>
      </View>

      {/* 关于 */}
      <View className="mt-6 mb-4">
        <Text className="text-foreground font-semibold text-lg mb-3">关于</Text>
        <View className="bg-surface rounded-2xl px-4 py-4 border border-border">
          <Text className="text-foreground font-medium text-base">文字扫描王</Text>
          <Text className="text-muted text-sm mt-1">版本 1.0.0</Text>
          <Text className="text-muted text-sm mt-2">
            智能 OCR 文字识别应用，支持拍照和相册图片识别，快速提取图片中的文字内容。
          </Text>
        </View>
      </View>
    </ScreenContainer>
  );
}
