## 文件说明
- proxy.js: 搭建服务器代理发送请求，解决前端跨域的问题
- rename.js: 根据自定义的正则表达式和替换规则，批量重命名当前目录的所有文件
- server.js: 搭建 http 本地服务器，默认运行在 4100 端口
- send.js: 用于接收局域网内不同设备的文件
- remote-console: 远程控制台，用于调试老古董浏览器，使用说明见 `remote-console/readme.md`
- util.ts: 存放一些个人用到的功能函数
- inline-assets.js: 将 Vite 打包产物内联到单 html，方便直接打开 html 而不报跨域（file:// 方式打开），构建示例 vite build && node inline-assets.js
- qr-decode: 二维码解码页