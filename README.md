# 幼儿成长选礼指南

这是从 Stitch 项目 `12405436912991477339` 生成的响应式前端实现。

## 技术栈

- React 19
- TypeScript
- Vite
- lucide-react
- CSS variables + responsive CSS

选择这个组合是因为它是当前主流的轻量 React 应用搭建方式，适合把 Stitch UI 快速落成可维护代码。

## 页面

- `/` 或 `/?page=finder`：礼品查找器首页
- `/?page=recommendations`：礼品推荐列表页
- `/?page=detail`：礼品详情解析页
- `/?page=dashboard`：家长仪表板

## 启动

```bash
npm install
npm run dev
```

然后打开：

```text
http://localhost:5173
```

## 响应式

样式断点在 `src/styles.css` 中：

- `900px` 以下切换为移动端单列布局
- `520px` 以下压缩卡片、按钮和导航，适配窄屏手机

设计系统颜色、字体、圆角和空间节奏来自 Stitch 的 `Nursery Smart Assistant` 设计主题。

## 测试

```bash
npm run build
npm run test:unit
npm run test:e2e
```

完整测试计划和最新执行报告见 `docs/TEST_PLAN.md`、`docs/TEST_REPORT.md`。

MCP 浏览器测试与调试步骤见 `docs/MCP_TESTING_AND_DEBUGGING.md`。
