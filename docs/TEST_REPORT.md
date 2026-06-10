# 自动化测试报告

## 项目信息

- 项目名称：幼儿成长选礼指南 / Nursery Gift Assistant
- 仓库：`peijuan0520-max/nursery-gift-assistant`
- 测试日期：2026-06-10
- 测试目标：验证核心页面、用户主流程和响应式移动端布局。

## 测试环境

- Node.js：本地默认 Node 为 `20.16.0`，低于 Vite 7 推荐版本；本次测试使用 Codex 内置 Node `24.14.0` 执行。
- 测试框架：Playwright
- 浏览器项目：
  - Desktop Chrome，1280 x 900
  - Mobile Chrome，Pixel 5 设备模拟
- 本地服务：Playwright webServer 自动执行 `npm run build && npm run preview -- --host 127.0.0.1`

## 执行命令

```bash
env -u HTTP_PROXY -u HTTPS_PROXY -u ALL_PROXY -u http_proxy -u https_proxy -u all_proxy \
  PATH=/Users/perali/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH \
  npm run test:e2e
```

## 测试范围

| 模块 | 覆盖点 | 结果 |
| --- | --- | --- |
| 首页 | 首页标题、顶部导航、礼品查找表单可见 | 通过 |
| 推荐列表 | 推荐页标题、商品卡片、查看解析入口 | 通过 |
| 礼品详情 | 礼品标题、评分卡片、加入成长计划 CTA | 通过 |
| 家长仪表板 | 仪表板标题、助手卡片、提醒、收藏入口 | 通过 |
| 主流程 | 首页 -> 推荐列表 -> 详情页 -> 仪表板 | 通过 |
| 响应式 | 移动端显示菜单按钮、隐藏桌面导航、表单可操作 | 通过 |

## 测试结果

```text
Running 12 tests using 5 workers

11 passed
1 skipped
Total time: 11.2s
```

说明：`1 skipped` 是桌面浏览器项目中跳过移动端专属断言，属于预期跳过，不代表失败。

## 报告产物

- HTML 报告：`playwright-report/index.html`
- JSON 结果：`test-results/e2e-results.json`
- 测试用例：`tests/app.spec.ts`
- Playwright 配置：`playwright.config.ts`

## 发现与建议

- 本地默认 Node `20.16.0` 会触发 Vite 7 的版本警告。建议开发环境升级到 Node `22.12+` 或使用项目固定 Node 版本。
- 当前测试覆盖静态原型的关键路径。后续接入真实 API 后，应增加数据加载、空状态、错误状态、收藏持久化和推荐筛选逻辑测试。
- 发布流水线建议执行 `npm ci`、`npx playwright install --with-deps chromium`、`npm run build`、`npm run test:e2e`。
