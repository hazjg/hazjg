# Delivery Note MVP (Node + Express + Puppeteer)

功能
- /invoice?orderId=sample 预览送货单（HTML）
- /pdf?orderId=sample 生成并下载 PDF（A4）

运行
1. 安装依赖：
   ```bash
   npm install
   ```
2. 启动服务：
   ```bash
   npm start
   ```
3. 访问预览：
   - 浏览器打开: http://localhost:3000/invoice?orderId=sample
4. 下载 PDF：
   - 浏览器打开: http://localhost:3000/pdf?orderId=sample
   - 或用 curl：`curl -o invoice.pdf "http://localhost:3000/pdf?orderId=sample"`

注意
- Puppeteer 默认会下载 Chromium，首次安装可能较大；若在生产环境使用系统 Chrome，请考虑使用 `puppeteer-core` 并指定 `executablePath`。
- 若需要热敏打印（58/80mm）或直接发送到打印机，请告诉我你的打印机型号/接口（网络/USB），我可以扩展导出为相应宽度的 PDF 或生成 ESC/POS 指令。
