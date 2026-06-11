# 自动化测试流程

## 测试目标

确保 “幼儿成长选礼指南” 的核心页面、路由逻辑、推荐数据、主用户流程和响应式体验在发布前可自动验证。

## 测试类型

- 构建测试：`npm run build`
- 单元测试：`npm run test:unit`
- E2E 测试：`npm run test:e2e`
- 全量测试：`npm test`
- HTML 报告：`playwright-report/index.html`
- JSON 结果：`test-results/unit-results.json`、`test-results/e2e-results.json`

## 单元测试覆盖范围

- 路由白名单：只接受 `finder`、`recommendations`、`detail`、`dashboard`。
- 查询参数解析：合法 `page` 参数进入对应页面，非法或缺失参数回退到首页。
- 推荐数据完整性：标题、摘要、标签、价格和匹配度格式完整。
- 推荐排序假设：详情页默认礼物保持为最高匹配商品。
- 内容配置：首页功能卡与详情页成长节点数量符合页面需要。

## E2E 覆盖范围

- 首页、推荐列表、详情页、家长仪表板均能渲染核心标题。
- 首页 CTA 可进入推荐列表。
- 推荐列表的“查看解析”可进入详情页。
- 详情页的“加入成长计划”可进入仪表板。
- 仪表板的“查看推荐”可回到推荐列表。
- 非法 `page` 参数会回退到礼品查找器首页。
- 移动端显示菜单按钮、隐藏桌面导航，并保持礼品查找表单可用。

## 浏览器验证

使用 Chrome DevTools 打开：

```text
http://127.0.0.1:4173/?page=finder
```

验证项：

- 可访问性快照包含首页标题、导航、年龄选择、预算滑杆和推荐按钮。
- 控制台无 error/warn/issue 消息。
- 页面、JS、CSS、字体和 favicon 网络请求均为 200。
- 截图保存到 `test-results/chrome-devtools-final.png`。

## 本地运行

```bash
npm install
npx playwright install chromium
npm run build
npm test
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
npm test
```

## 发布准入

- TypeScript 构建必须通过。
- 单元测试必须全部通过。
- E2E 测试必须通过；互斥布局场景允许明确跳过。
- Chrome DevTools 复查不应出现控制台错误、资源 404 或表单可访问性 issue。
