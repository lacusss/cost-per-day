# 日均成本 · Cost per Day

**👉 立即使用 / Try it: https://lacusss.github.io/cost-per-day/**

[中文](#中文) · [English](#english)

---

## 中文

**这样东西，每天花你多少钱？**

1000 块的手机用了 10 天，每天 100 块；用满 3 年，每天不到 1 块。「日均成本」帮你记下买过的东西，自动算出它每天真正花了你多少钱，让你买得更明白、用得更安心。

免费、开源、不用注册，打开网页就能用。

### 功能

- **我的物品**：记录价格、购买日期、预计用几年，自动算出每天的成本和已用寿命。
  算法：(价格 + 修理费 − 现在能卖的钱) ÷ 已用天数。
- **卖掉 / 不用了**：填上停用日期和卖价，锁定最终的日均成本，移到「历史」里。
- **买前算账**：输入价格和打算用多久，算出每天、每月、每年多少钱；还能把两个选择放在一起比，看哪个其实更省。
- **该换吗**：根据用了多久、好不好用、修了多少钱，给出「继续用 / 再观察 / 可以换了」的建议；还能并排比较「修好继续用」和「买新的」每天各花多少。
- **统计**：每天的钱花在哪些类别、各类别一共花了多少、最近 12 个月每月花了多少。
- **113 个类别**，分 10 组，每个都有图标和默认使用年数。
- **中英文切换**；**美元 / 人民币 / 欧元**，按实时汇率自动换算。
- **搜索和排序**、上传物品照片、备份提醒。
- **可以装成手机 App**：手机浏览器打开后「添加到主屏幕」，没网也能用。

### 隐私

你的数据**只保存在你自己设备的浏览器里**，不会上传到任何服务器，作者也看不到。
换设备或清理浏览器之前，请在页面底部点「导出备份」，到新设备上再「导入备份」。

### 装到手机上

- **iPhone**：用 Safari 打开 → 分享按钮 → 「添加到主屏幕」。
  注意：iPhone 上主屏幕 App 和 Safari 的数据是分开的，需要先在 Safari「导出备份」，再在 App 里「导入备份」。
- **安卓**：用 Chrome 打开 → 右上角 ⋮ → 「添加到主屏幕」或「安装应用」。
- **电脑**：Chrome / Edge 地址栏右侧的「安装」图标。

### 自己运行

纯 HTML + CSS + JavaScript，没有任何依赖，不需要编译。下载代码后，用任意静态网页服务器打开文件夹即可，例如：

```bash
python -m http.server 8000
```

然后访问 http://localhost:8000 。也可以 Fork 这个仓库，在仓库设置里开启 GitHub Pages，免费得到你自己的版本。

### 数据来源

- 汇率：[Frankfurter](https://frankfurter.dev)（欧洲央行数据），备用 [ExchangeRate-API](https://www.exchangerate-api.com)。
- 顶部插画由 AI 生成。

### 反馈与贡献

发现问题或有好想法，欢迎在 [Issues](https://github.com/lacusss/cost-per-day/issues) 里提出，也欢迎提交 Pull Request。

### 开源协议

[MIT](LICENSE)：可以免费使用、修改和分发，只需保留版权声明。

---

## English

**What does it cost you per day?**

A $1,000 phone used for 10 days costs $100 a day; keep it for 3 years and it's under $1 a day. Cost per Day tracks what you buy and shows what each thing really costs you per day, so you can buy smarter and use things longer with confidence.

Free, open source, no sign-up. Just open the page and start.

### Features

- **My Items**: log the price, purchase date and expected lifespan, and see the daily cost and how much of its life you've used.
  Formula: (price + repairs − current resale value) ÷ days in use.
- **Sold or retired**: enter the date you stopped using it and what it sold for to lock in the final daily cost; it moves to History.
- **Before You Buy**: enter a price and how long you'll use it to see the cost per day, month and year. Compare two options to see which is really cheaper.
- **Replace It?**: get a "keep it / give it time / time to replace" suggestion based on age, how well it works and repair costs, plus a side-by-side "repair vs. buy new" daily cost.
- **Stats**: daily cost by category, total spent by category, and spending by month for the last 12 months.
- **113 categories** in 10 groups, each with an icon and a typical lifespan.
- **Chinese / English**; **USD / CNY / EUR** with live exchange rates.
- **Search and sort**, item photos, and backup reminders.
- **Install it like an app**: add it to your home screen and it works offline.

### Privacy

Your data **stays in your own browser on your own device**. Nothing is uploaded, and the author can't see it.
Before switching devices or clearing your browser, use **Export backup** at the bottom of the page, then **Import backup** on the new device.

### Install on your phone

- **iPhone**: open in Safari → Share → **Add to Home Screen**.
  Note: on iPhone, the home-screen app and Safari keep separate data. Export a backup in Safari, then import it in the app.
- **Android**: open in Chrome → ⋮ → **Add to Home screen** / **Install app**.
- **Computer**: the **Install** icon on the right of the address bar in Chrome or Edge.

### Run it yourself

Plain HTML, CSS and JavaScript: no dependencies, no build step. Serve the folder with any static web server, for example:

```bash
python -m http.server 8000
```

Then open http://localhost:8000. Or fork this repo and turn on GitHub Pages in its settings to get your own copy for free.

### Data sources

- Exchange rates: [Frankfurter](https://frankfurter.dev) (European Central Bank data), with [ExchangeRate-API](https://www.exchangerate-api.com) as a fallback.
- The header illustration is AI-generated.

### Feedback and contributing

Found a bug or have an idea? Open an [issue](https://github.com/lacusss/cost-per-day/issues). Pull requests are welcome.

### License

[MIT](LICENSE): free to use, modify and share; just keep the copyright notice.
