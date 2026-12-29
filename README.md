# 闪回有品系统升级指引（PC 单屏版）

基于《闪回BOSS系统升级指引》单屏版重新制作，面向有品系统访问场景，在电脑端一屏完成阅读与操作。

## 访问地址

- Shanhs Docs 公开访问：<https://privatedocs.shs.ink/huangzhong/a_Ald1QnSV753nfj7/4OPQm2ysBzExroq/>
- 公网评审站：<https://hbicon.github.io/flashback-youpin-upgrade-guide/>
- GitHub 仓库：<https://github.com/HBicon/flashback-youpin-upgrade-guide>
- 本地预览：<http://127.0.0.1:4174/>

## 内容结构

1. 安装 aTrust 安全客户端：支持 Windows、macOS、Android、iOS，安装地址可直接点击跳转或复制。
2. 登录 aTrust 并保持后台运行：仅保留短信验证码登录与后台运行状态提示。
3. 访问有品系统：登录/登出访问规则，有品系统网址 `https://erp.shanhs.com/` 支持整卡、标签和网址点击跳转及一键复制。
4. 底部登录帮助：如无法登录，请联系闪回区域同事。

## 本地预览

```bash
python3 -m http.server 4174
```

打开 <http://127.0.0.1:4174/>。

## 文件说明

- `index.html`：页面结构。
- `assets/guide.css`：PC 单屏布局、响应式降级与简洁视觉样式。
- `assets/guide.js`：一键复制、复制反馈与整卡跳转。
- `assets/shanhs-logo.webp`：闪回科技标识。
- `assets/favicon.svg`：站点图标。

## 适配目标

- 1920×1080、1440×900、1366×768、1280×800 一屏展示。
- 低于 1100px 宽度时改为纵向滚动，移动端无横向溢出。
- 无外部 CDN、无第三方脚本、无网络字体。

## 内容边界

- 页面仅用于操作指引，不接入 aTrust、有品系统或任何真实后台接口。
- 安装地址与有品系统网址均按确认信息保留，不保存或上传任何用户数据。
