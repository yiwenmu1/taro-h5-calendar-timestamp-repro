# Taro H5 日历导出时间

运行 `npm install` 和 `npm run build` 后，用浏览器打开 `index.html`。示例直接使用 Taro 的 H5 发布包。

点击“按文档传秒”，用文本编辑器打开下载的 seconds.ics，找到 DTSTART。输入是 1800003600，对应 2027-01-15 09:00 UTC，文件里却是 1970-01-21 20:00 UTC。点击“毫秒对照”可导出同一时刻的对照文件。
