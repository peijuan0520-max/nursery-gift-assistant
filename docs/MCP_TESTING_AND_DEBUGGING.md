# MCP 测试与调试手册

## 目标

使用 `@playwright/mcp@latest` 执行浏览器自动化流程，使用 `chrome-devtools-mcp@latest` 做 Console、Network、Performance、a11y snapshot 和截图调试。

本项目验证地址：

```text
http://127.0.0.1:4173/
```

启动方式：

```bash
npm run build
npm run preview -- --host 127.0.0.1
```

## Playwright MCP 自动化测试

### 用例 1：首页表单填写与推荐跳转

目的：验证礼品查找器表单可操作，并能进入推荐列表页。

MCP 操作：

```text
1. browser_resize(width=1280, height=900)
2. browser_navigate(url="http://127.0.0.1:4173/?page=finder")
3. browser_snapshot(depth=8)
4. browser_fill_form:
   - 宝宝年龄 combobox = "3-5岁"
   - 预算 slider = "650"
5. browser_click(target="生成推荐按钮")
6. browser_snapshot(depth=8)
```

断言：

- 页面标题为 `幼儿成长选礼指南`。
- 首页 H1 可见：`给每个成长阶段，找到刚刚好的礼物。`
- 年龄下拉框可选择 `3-5岁`。
- 预算滑杆可填写到 `650`。
- 点击 `生成推荐` 后 URL 变为 `/?page=recommendations`。
- 推荐页 H1 可见：`为 1-3 岁宝宝找到 12 个高匹配礼物`。

### 用例 2：推荐页到详情页

目的：验证推荐卡片的详情入口。

MCP 操作：

```text
1. 在推荐页 browser_snapshot(depth=8)
2. browser_click(target="第一个商品的查看解析按钮")
3. browser_snapshot(depth=7)
```

断言：

- 点击第一个 `查看解析` 后 URL 变为 `/?page=detail`。
- 详情页 H1 可见：`云朵感官积木套装`。
- 详情页显示评分：`安全性 A+`、`耐玩度 4.8`、`收纳压力 低`。
- `加入成长计划` 按钮可见。

### 用例 3：详情页到家长仪表板

目的：验证主路径最后一步。

MCP 操作：

```text
1. browser_click(target="加入成长计划按钮")
2. browser_snapshot(depth=7)
```

断言：

- 点击 `加入成长计划` 后 URL 变为 `/?page=dashboard`。
- 仪表板 H1 可见：`你的育儿礼物助手`。
- 仪表板展示 `今天可以问我`、`近期提醒`、`成长洞察`、`收藏清单`。

### 用例 4：移动端响应式布局

目的：验证移动端布局可用。

MCP 操作：

```text
1. browser_resize(width=393, height=851)
2. browser_navigate(url="http://127.0.0.1:4173/?page=finder")
3. browser_snapshot(depth=8)
```

断言：

- `打开菜单` 按钮可见。
- 桌面导航在移动端隐藏。
- `礼品查找表单` 可见。
- `生成推荐` 按钮可见且可点击。

### 本次 Playwright MCP 执行结果

- 首页 a11y snapshot 已保存：`test-results/playwright-mcp-finder-snapshot.md`
- 仪表板 a11y snapshot 已保存：`test-results/playwright-mcp-dashboard-snapshot.md`
- 移动端首页 a11y snapshot 已保存：`test-results/playwright-mcp-mobile-finder-snapshot.md`
- 主流程执行结果：`finder -> recommendations -> detail -> dashboard` 通过。
- 表单操作结果：年龄选择 `3-5岁`、预算填写 `650` 通过。

## Chrome DevTools MCP 调试步骤

### 1. 打开页面

```text
new_page(url="http://127.0.0.1:4173/?page=finder")
```

### 2. a11y / DOM 快照

```text
take_snapshot(filePath="test-results/chrome-devtools-mcp-finder-snapshot.md")
```

检查点：

- 首页 H1、主导航、年龄下拉框、预算滑杆、`生成推荐` 按钮都出现在快照中。
- 表单字段有可访问名称。
- 没有明显缺失 label 的 issue。

### 3. Console 调试

```text
list_console_messages(pageSize=50)
```

检查点：

- 不应有 `error`。
- 不应有 `warn`。
- 不应有 Chrome issue，例如表单 label、资源加载失败、安全策略问题。

本次结果：

```text
<no console messages found>
```

### 4. Network 调试

```text
list_network_requests(pageSize=50)
```

检查点：

- Document 请求应为 200 或缓存命中 304。
- JS、CSS、字体、favicon 不应出现 4xx/5xx。
- 静态资源体积和加载链路应符合预期。

本次结果：

```text
GET /?page=finder [304]
GET /assets/index-CS-iFt4D.js [200]
GET /assets/index-Bqco48_X.css [200]
GET Google Fonts CSS [200]
GET Google Fonts woff2 [200]
```

### 5. Screenshot 截图

```text
take_screenshot(
  filePath="test-results/chrome-devtools-mcp-finder.png",
  fullPage=true
)
```

用途：

- 快速确认页面没有空白、错位、遮挡。
- 与 Playwright MCP 的 a11y snapshot 互补。

### 6. Performance 调试

```text
performance_start_trace(
  reload=true,
  autoStop=true,
  filePath="test-results/chrome-devtools-performance-trace.json"
)
```

可继续分析：

```text
performance_analyze_insight(
  insightSetId="NAVIGATION_0",
  insightName="LCPBreakdown"
)
```

本次结果：

```text
LCP: 244 ms
LCP 元素: 首页 H1
TTFB: 3 ms
Element render delay: 241 ms
CLS: 0.00
Network throttling: none
CPU throttling: 1x
```

解读：

- 当前页面 LCP 很快，主要 LCP 元素是文本 H1，不依赖图片下载。
- CLS 为 0.00，当前首屏没有观察到布局偏移。
- 可优化方向主要是字体加载和首屏渲染路径，但当前指标没有明显风险。

## 推荐执行顺序

```text
1. npm run build
2. npm run preview -- --host 127.0.0.1
3. 用 @playwright/mcp 跑主流程和移动端流程
4. 用 chrome-devtools-mcp 查 Console
5. 用 chrome-devtools-mcp 查 Network
6. 用 chrome-devtools-mcp 采集 Performance trace
7. 保存 snapshot、screenshot、trace 到 test-results/
8. 更新 docs/TEST_REPORT.md
```
