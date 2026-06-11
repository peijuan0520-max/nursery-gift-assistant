import type { LucideIcon } from "lucide-react";
import { Baby, Heart, ShieldCheck } from "lucide-react";

export type ProductTone = "blue" | "mint" | "peach";

export type Product = {
  title: string;
  age: string;
  price: string;
  match: string;
  tone: ProductTone;
  tags: string[];
  summary: string;
};

export type FeatureCard = {
  title: string;
  text: string;
  Icon: LucideIcon;
};

export const products: Product[] = [
  {
    title: "云朵感官积木套装",
    age: "6-18个月",
    price: "¥189",
    match: "98%",
    tone: "blue",
    tags: ["精细动作", "安全材质", "早教"],
    summary: "柔软圆角与不同纹理帮助宝宝练习抓握、堆叠和触觉探索。"
  },
  {
    title: "森林音乐启蒙盒",
    age: "1-3岁",
    price: "¥269",
    match: "94%",
    tone: "mint",
    tags: ["节奏感", "亲子互动", "耐用"],
    summary: "低分贝木质乐器组合，适合睡前或周末的轻松音乐游戏。"
  },
  {
    title: "小小园艺观察站",
    age: "3-5岁",
    price: "¥229",
    match: "91%",
    tone: "peach",
    tags: ["自然认知", "责任感", "创造力"],
    summary: "用透明观察盒和成长卡片记录种子发芽，让礼物延续数周惊喜。"
  }
];

export const featureCards: FeatureCard[] = [
  { title: "安全优先", text: "过滤尖锐边缘、小零件风险和过高音量。", Icon: ShieldCheck },
  { title: "按阶段匹配", text: "结合月龄发展任务，避免买得太早或太晚。", Icon: Baby },
  { title: "少一点负担", text: "减少信息噪声，把选择压缩成可行动清单。", Icon: Heart }
];

export const milestones = [
  "开始主动模仿大人动作",
  "喜欢重复搭建和推倒",
  "对声音、颜色和触感更敏感",
  "适合加入简单规则和轮流游戏"
];

export function getTopMatchedProduct(productList: Product[] = products) {
  return productList.reduce((best, product) => {
    const bestScore = Number.parseInt(best.match, 10);
    const score = Number.parseInt(product.match, 10);
    return score > bestScore ? product : best;
  }, productList[0]);
}
