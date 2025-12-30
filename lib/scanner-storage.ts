import AsyncStorage from "@react-native-async-storage/async-storage";
import type { ScannedDocument, ScannerSettings } from "@/types/scanner";

const DOCUMENTS_KEY = "scanned_documents";
const SETTINGS_KEY = "scanner_settings";

const DEFAULT_SETTINGS: ScannerSettings = {
  defaultFilter: "original",
  autoEnhance: true,
  imageQuality: 0.9,
  cloudSyncEnabled: false,
};

export const ScannerStorage = {
  // 获取所有文档
  async getDocuments(): Promise<ScannedDocument[]> {
    try {
      const data = await AsyncStorage.getItem(DOCUMENTS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Failed to load documents:", error);
      return [];
    }
  },

  // 获取单个文档
  async getDocument(id: string): Promise<ScannedDocument | null> {
    try {
      const documents = await this.getDocuments();
      return documents.find((doc) => doc.id === id) || null;
    } catch (error) {
      console.error("Failed to get document:", error);
      return null;
    }
  },

  // 保存文档
  async saveDocument(document: ScannedDocument): Promise<void> {
    try {
      const documents = await this.getDocuments();
      const index = documents.findIndex((doc) => doc.id === document.id);

      if (index >= 0) {
        documents[index] = document;
      } else {
        documents.unshift(document);
      }

      await AsyncStorage.setItem(DOCUMENTS_KEY, JSON.stringify(documents));
    } catch (error) {
      console.error("Failed to save document:", error);
      throw error;
    }
  },

  // 删除文档
  async deleteDocument(id: string): Promise<void> {
    try {
      const documents = await this.getDocuments();
      const filtered = documents.filter((doc) => doc.id !== id);
      await AsyncStorage.setItem(DOCUMENTS_KEY, JSON.stringify(filtered));
    } catch (error) {
      console.error("Failed to delete document:", error);
      throw error;
    }
  },

  // 搜索文档
  async searchDocuments(query: string): Promise<ScannedDocument[]> {
    try {
      const documents = await this.getDocuments();
      const lowerQuery = query.toLowerCase();
      return documents.filter(
        (doc) =>
          doc.name.toLowerCase().includes(lowerQuery) ||
          doc.tags?.some((tag) => tag.toLowerCase().includes(lowerQuery))
      );
    } catch (error) {
      console.error("Failed to search documents:", error);
      return [];
    }
  },

  // 获取设置
  async getSettings(): Promise<ScannerSettings> {
    try {
      const data = await AsyncStorage.getItem(SETTINGS_KEY);
      return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
    } catch (error) {
      console.error("Failed to load settings:", error);
      return DEFAULT_SETTINGS;
    }
  },

  // 保存设置
  async saveSettings(settings: Partial<ScannerSettings>): Promise<void> {
    try {
      const current = await this.getSettings();
      const updated = { ...current, ...settings };
      await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error("Failed to save settings:", error);
      throw error;
    }
  },

  // 清空所有文档
  async clearDocuments(): Promise<void> {
    try {
      await AsyncStorage.removeItem(DOCUMENTS_KEY);
    } catch (error) {
      console.error("Failed to clear documents:", error);
      throw error;
    }
  },
};
