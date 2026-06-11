# 自动化测试报告

## 项目信息

- 项目名称：幼儿成长选礼指南 / Nursery Gift Assistant
- 仓库：`peijuan0520-max/nursery-gift-assistant`
- 测试日期：2026-06-10
- 测试目标：验证核心页面、路由逻辑、推荐数据、用户主流程、响应式移动端布局和浏览器运行状态。

## 测试环境

- Node.js：本地当前 Node 可正常执行 Vite 7 构建与 Playwright 测试。
- 测试框架：Playwright Test
- E2E 浏览器项目：
  - Desktop Chrome，1280 x 900
  - Mobile Chrome，Pixel 5 设备模拟
- 本地服务：`npm run preview -- --host 127.0.0.1`
- Chrome DevTools 验证地址：`http://127.0.0.1:4173/?page=finder`

## 执行命令

```bash
npm run build
npm run test:unit
npm run test:e2e
```

说明：沙盒内直接启动 `vite preview` 会遇到 `listen EPERM`，因此 E2E 和本地 preview 服务使用提升权限执行；测试本身通过。

## 测试范围

| 类型 | 覆盖点 | 结果 |
| --- | --- | --- |
| 构建 | TypeScript 编译、Vite 生产构建 | 通过 |
| 单元测试 | 推荐数据完整性、最高匹配商品、首页/详情内容配置 | 通过 |
| 单元测试 | 路由白名单、合法查询参数、非法参数回退 | 通过 |
| E2E | 首页、推荐列表、详情页、家长仪表板核心标题渲染 | 通过 |
| E2E | 首页 -> 推荐列表 -> 详情页 -> 仪表板主流程 | 通过 |
| E2E | 仪表板 -> 推荐列表桌面导航流程 | 通过 |
| E2E | 非法 `page` 参数回退到首页 | 通过 |
| E2E | 移动端菜单按钮、隐藏桌面导航、查找表单可操作 | 通过 |
| Chrome DevTools | 本地页面快照、控制台、网络请求、截图 | 通过 |

## 测试结果

```text
npm run build
✓ built in 1.12s

npm run test:unit
6 passed (1.1s)

npm run test:e2e
14 passed
2 skipped
Total time: 7.7s
```

跳过说明：

- Desktop Chrome 跳过移动端专属响应式断言。
- Mobile Chrome 跳过桌面导航专属断言。

## Chrome DevTools 结果

- GitHub 仓库页已通过 DevTools 快照确认：`peijuan0520-max/nursery-gift-assistant`。
- 本地页面快照确认首页标题、主导航、年龄下拉框、预算滑杆和“生成推荐”按钮可访问。
- Console：`<no console messages found>`。
- Network：页面、JS、CSS、Google Fonts、`favicon.svg` 均返回 200。
- 截图：`test-results/chrome-devtools-final.png`。

## MCP 手工自动化结果

- Playwright MCP 已执行表单填写、CTA 点击、推荐页、详情页、仪表板和移动端布局验证。
- Playwright MCP 产物：
  - `test-results/playwright-mcp-finder-snapshot.md`
  - `test-results/playwright-mcp-dashboard-snapshot.md`
  - `test-results/playwright-mcp-mobile-finder-snapshot.md`
- Chrome DevTools MCP 已执行 Console、Network、Performance trace、a11y snapshot 和截图调试。
- Chrome DevTools MCP 产物：
  - `test-results/chrome-devtools-mcp-finder-snapshot.txt`
  - `test-results/chrome-devtools-mcp-finder.png`
  - `test-results/chrome-devtools-performance-trace.json`
- Performance 结果：LCP 244 ms，CLS 0.00，LCP 元素为首页 H1，未发现明显性能风险。

## 报告产物

- HTML 报告：`playwright-report/index.html`
- 单元测试 JSON：`test-results/unit-results.json`
- E2E JSON：`test-results/e2e-results.json`
- DevTools 截图：`test-results/chrome-devtools-final.png`
- 单元测试用例：`tests/unit/giftData.spec.ts`、`tests/unit/routes.spec.ts`
- E2E 测试用例：`tests/e2e/app.spec.ts`
- 配置：`playwright.config.ts`、`playwright.unit.config.ts`
- MCP 测试与调试手册：`docs/MCP_TESTING_AND_DEBUGGING.md`

## 修复与建议

- 新增显式 `id/name` 与语义分组，修复 Chrome DevTools 表单可访问性 issue。
- 新增 `favicon.svg`，修复默认 favicon 404。
- 当前测试覆盖静态原型关键路径。后续接入真实 API 后，应增加数据加载、空状态、错误状态、收藏持久化和推荐筛选逻辑测试。
