# 自动化测试流程

## 测试目标

确保 “幼儿成长选礼指南” 的核心用户流程、页面路由和响应式体验在发布前可自动验证。

## 测试类型

- 构建测试：`npm run build`
- E2E 冒烟测试：`npm run test:e2e`
- 测试报告：`playwright-report/index.html` 和 `test-results/e2e-results.json`

## 覆盖范围

- 首页、推荐列表、详情页、家长仪表板均能渲染核心标题。
- 首页 CTA 可进入推荐列表。
- 推荐列表的“查看解析”可进入详情页。
- 详情页的“加入成长计划”可进入仪表板。
- 移动端显示菜单按钮、隐藏桌面导航，并保持礼品查找表单可用。

## 本地运行

```bash
npm install
npx playwright install chromium
npm run test:e2e
```

查看 HTML 报告：

```bash
npm run test:report
```

## CI 建议

在 GitHub Actions 中执行：

```bash
npm ci
npx playwright install --with-deps chromium
npm run build
npm run test:e2e
```

## 发布准入

- TypeScript 构建必须通过。
- E2E 测试必须全部通过。
- 如有失败，需查看 `playwright-report` 中的 trace、截图和错误堆栈后再发布。
