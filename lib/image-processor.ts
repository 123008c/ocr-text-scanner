import type { FilterType } from "@/types/scanner";

/**
 * 图片处理工具库
 * 用于应用滤镜、调整亮度、旋转等操作
 */

export const ImageProcessor = {
  /**
   * 应用滤镜效果
   * 注：实际实现需要使用图片处理库（如 react-native-image-filters）
   * 这里提供 CSS 滤镜方案用于 Web 预览
   */
  getFilterStyle(filter: FilterType): string {
    const filters: Record<FilterType, string> = {
      original: "none",
      bw: "grayscale(100%) contrast(1.2)",
      grayscale: "grayscale(100%)",
      enhance: "contrast(1.3) brightness(1.1) saturate(1.2)",
      warm: "sepia(0.3) brightness(1.05)",
      cool: "hue-rotate(180deg) saturate(0.8)",
    };
    return filters[filter] || "none";
  },

  /**
   * 获取滤镜标签
   */
  getFilterLabel(filter: FilterType): string {
    const labels: Record<FilterType, string> = {
      original: "原始",
      bw: "黑白",
      grayscale: "灰度",
      enhance: "增强",
      warm: "暖色",
      cool: "冷色",
    };
    return labels[filter] || "原始";
  },

  /**
   * 计算亮度调整的 CSS 值
   * brightness: -100 到 100，0 为原始亮度
   */
  getBrightnessStyle(brightness: number): string {
    const value = 1 + brightness / 100;
    return `brightness(${Math.max(0.3, Math.min(2, value))})`;
  },

  /**
   * 计算旋转角度
   */
  getRotationStyle(rotation: number): string {
    return `rotate(${rotation}deg)`;
  },

  /**
   * 合并多个 CSS 滤镜
   */
  combineFilters(
    filter: FilterType,
    brightness: number,
    rotation: number
  ): {
    filter: string;
    transform: string;
  } {
    return {
      filter: `${this.getFilterStyle(filter)} ${this.getBrightnessStyle(brightness)}`,
      transform: this.getRotationStyle(rotation),
    };
  },
};

/**
 * 文档检测工具
 * 使用 AI 视觉能力检测文档边界
 */
export const DocumentDetector = {
  /**
   * 检测文档边界
   * 返回四个角点的坐标
   */
  async detectBounds(imageUri: string): Promise<{
    topLeft: { x: number; y: number };
    topRight: { x: number; y: number };
    bottomLeft: { x: number; y: number };
    bottomRight: { x: number; y: number };
  }> {
    // 这里应该调用服务器的 AI 视觉能力
    // 暂时返回默认值（全屏）
    return {
      topLeft: { x: 0.1, y: 0.1 },
      topRight: { x: 0.9, y: 0.1 },
      bottomLeft: { x: 0.1, y: 0.9 },
      bottomRight: { x: 0.9, y: 0.9 },
    };
  },
};
