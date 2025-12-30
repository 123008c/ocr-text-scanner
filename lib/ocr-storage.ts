import AsyncStorage from "@react-native-async-storage/async-storage";
import type { OcrRecord, OcrSettings } from "@/types/ocr";

const STORAGE_KEY = "ocr_records";
const SETTINGS_KEY = "ocr_settings";

const DEFAULT_SETTINGS: OcrSettings = {
  autoSave: true,
  language: "zh-CN",
  imageQuality: 0.8,
};

export const OcrStorage = {
  // 获取所有记录
  async getRecords(): Promise<OcrRecord[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Failed to load OCR records:", error);
      return [];
    }
  },

  // 保存记录
  async saveRecord(record: OcrRecord): Promise<void> {
    try {
      const records = await this.getRecords();
      records.unshift(record); // 添加到开头
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch (error) {
      console.error("Failed to save OCR record:", error);
      throw error;
    }
  },

  // 删除记录
  async deleteRecord(id: string): Promise<void> {
    try {
      const records = await this.getRecords();
      const filtered = records.filter((r) => r.id !== id);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    } catch (error) {
      console.error("Failed to delete OCR record:", error);
      throw error;
    }
  },

  // 清空所有记录
  async clearRecords(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error("Failed to clear OCR records:", error);
      throw error;
    }
  },

  // 获取设置
  async getSettings(): Promise<OcrSettings> {
    try {
      const data = await AsyncStorage.getItem(SETTINGS_KEY);
      return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
    } catch (error) {
      console.error("Failed to load settings:", error);
      return DEFAULT_SETTINGS;
    }
  },

  // 保存设置
  async saveSettings(settings: Partial<OcrSettings>): Promise<void> {
    try {
      const current = await this.getSettings();
      const updated = { ...current, ...settings };
      await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error("Failed to save settings:", error);
      throw error;
    }
  },
};
