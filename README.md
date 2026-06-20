# YumiDrama

一个用于学习短剧平台产品形态的前端原型，覆盖：

- 官方网站首页
- H5 落地页 / App 风格追剧页
- 热门短剧推荐、分集、解锁、收藏、继续观看等基础交互

## 文件说明

- `/home/runner/work/YumiDrama/YumiDrama/index.html`：官网首页原型
- `/home/runner/work/YumiDrama/YumiDrama/app.html`：H5 / App 追剧页原型
- `/home/runner/work/YumiDrama/YumiDrama/styles.css`：共享样式
- `/home/runner/work/YumiDrama/YumiDrama/script.js`：追剧交互逻辑

## 本地预览

在仓库根目录启动一个静态服务器，例如：

```bash
cd /home/runner/work/YumiDrama/YumiDrama
python3 -m http.server 8000
```

然后打开：

- `http://127.0.0.1:8000/index.html`
- `http://127.0.0.1:8000/app.html`

## 当前原型包含的体验

- 官网首页首屏、热门短剧与多端能力说明
- 移动端追剧页中的分集切换、锁集展示、继续观看、收藏与换一批推荐
- 一键解锁后续剧集的原型交互
