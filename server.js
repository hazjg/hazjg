const express = require('express');
const path = require('path');
const puppeteer = require('puppeteer');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use('/public', express.static(path.join(__dirname, 'public')));

// 示例数据
const orders = require('./sample-data/orders.json');

app.get('/', (req, res) => {
  res.send('Delivery note MVP. Use /invoice?orderId=sample or /pdf?orderId=sample');
});

// HTML 预览
app.get('/invoice', (req, res) => {
  const id = req.query.orderId || 'sample';
  const order = orders[id];
  if (!order) return res.status(404).send('Order not found');
  res.render('invoice', { order });
});

// 生成 PDF 并返回
app.get('/pdf', async (req, res) => {
  const id = req.query.orderId || 'sample';
  const order = orders[id];
  if (!order) return res.status(404).send('Order not found');

  try {
    // 渲染模板为 HTML 字符串
    const html = await new Promise((resolve, reject) => {
      app.render('invoice', { order }, (err, rendered) => {
        if (err) return reject(err);
        resolve(rendered);
      });
    });

    // 启动 Puppeteer
    const browser = await puppeteer.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();

    // 设置内容并等待网络空闲（确保字体/图片加载）
    await page.setContent(html, { waitUntil: 'networkidle0' });

    // 生成 PDF（A4，包含背景）
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '15mm', bottom: '15mm', left: '10mm', right: '10mm' }
    });

    await browser.close();

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="delivery_${id}.pdf"`,
      'Content-Length': pdfBuffer.length
    });
    res.send(pdfBuffer);
  } catch (err) {
    console.error('PDF generation error:', err);
    res.status(500).send('Error generating PDF');
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));
