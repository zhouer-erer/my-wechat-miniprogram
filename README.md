# 音乐播放器微信小程序

这是一个基于微信小程序开发的音乐播放器应用，仿照网易云音乐风格设计。

## 功能特点

- **首页**：每日推荐（横向滚动显示歌曲封面和排名）、热门合集
- **播放器**：圆形唱片封面、渐变背景、播放控制（播放/暂停、上一曲/下一曲、进度条）
- **播放列表**：歌曲列表展示、实时进度条、点击播放
- **每日推荐**：顶部封面图、日期显示、歌曲排行榜

## 项目结构

```
├── pages/
│   ├── index/          # 首页
│   ├── player/         # 播放器页面
│   ├── playlist/       # 播放列表页面
│   └── daily/          # 每日推荐页面
├── htdocs/             # 音频文件
│   ├── 1.mp3
│   ├── 2.mp3
│   ├── 3.mp3
│   └── 4.mp3
├── index.js            # 本地服务器
├── app.json            # 小程序配置
└── project.config.json # 项目配置
```

## 技术栈

- 微信小程序原生技术（WXML、WXSS、JavaScript）
- Node.js（本地服务器）

## 如何运行

1. 克隆项目到本地
2. 启动本地服务器：
   ```bash
   node index.js
   ```
3. 在微信开发者工具中导入项目
4. 编译并运行小程序

## 注意事项

- 本地服务器运行在 http://localhost:3000
- 音频文件存放在 htdocs 目录下
- 由于使用了网络图片，需要在微信开发者工具中开启 "不校验合法域名"

## 学习收获

- 微信小程序页面搭建与布局设计
- 组件的使用与事件绑定
- 音频播放功能的实现
- 页面间的数据传递与跳转
- 本地服务器的搭建与音频文件访问
- 响应式设计与用户界面优化

## 预览效果

<img width="430" height="859" alt="image" src="https://github.com/user-attachments/assets/2335cc59-8bd0-47f0-af77-c1be09df2831" />
<img width="420" height="859" alt="image" src="https://github.com/user-attachments/assets/265bd728-e047-4fc6-a848-62e937eac466" />
<img width="427" height="857" alt="image" src="https://github.com/user-attachments/assets/95d10e86-bc55-477c-a269-ab0393a21593" />
<img width="412" height="812" alt="image" src="https://github.com/user-attachments/assets/16c6ca12-01f9-4592-b542-6193d63c5a1b" />




