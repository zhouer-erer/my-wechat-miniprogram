# 猜数字游戏微信小程序

## 项目介绍

这是一个基于微信小程序开发的猜数字游戏，玩家需要在8次机会内猜出系统随机生成的0-100之间的数字。

## 功能特性

- 随机生成0-100之间的数字
- 8次猜测机会
- 实时反馈猜测结果（大了、小了、猜对了）
- 记录猜测历史
- 游戏结束后可重新开始
- 包含游戏规则和开发者信息页面

## 页面结构

1. **首页**：包含开始游戏、查看规则、查看开发者信息的入口
2. **游戏页面**：核心游戏逻辑，输入数字进行猜测
3. **规则页面**：展示游戏规则
4. **开发者页面**：展示开发者信息

## 游戏规则

1. 系统会随机生成一个0-100之间的数字让玩家猜
2. 玩家共有8次机会
3. 在8次之内猜到则游戏成功
4. 点击"开始游戏"进入游戏画面

## 技术实现

### 核心游戏逻辑

- 使用 `Math.random()` 生成0-100之间的随机数
- 通过 `wx.navigateTo()` 实现页面跳转
- 使用 `wx.showToast()` 显示提示信息
- 使用 `setData()` 更新页面数据和状态

### 项目结构

```
├── pages/
│   ├── index/         # 首页
│   ├── game/          # 游戏页面
│   ├── rules/         # 规则页面
│   └── developer/     # 开发者页面
├── utils/
│   └── util.js        # 工具函数
├── app.js             # 小程序入口文件
├── app.json           # 全局配置文件
├── app.wxss           # 全局样式文件
└── sitemap.json       # 小程序索引配置
```

## 如何运行

1. 克隆本项目到本地
2. 使用微信开发者工具打开项目
3. 点击"编译"按钮运行小程序
4. 在模拟器或真机上体验游戏

## 首页
<img width="510" height="1073" alt="image" src="https://github.com/user-attachments/assets/66ecf557-b655-4cdb-938a-6cceb1bef267" />


### 游戏页面
<img width="499" height="1077" alt="image" src="https://github.com/user-attachments/assets/ff7191d6-66f4-4f5a-ae85-4ede62d85e93" />


### 规则页面

<img width="493" height="1091" alt="image" src="https://github.com/user-attachments/assets/e5d23885-d3ce-4cd5-ae31-2c7a8226c545" />


### 开发者页面

<img width="493" height="1091" alt="image" src="https://github.com/user-attachments/assets/a620f0c0-1a62-4dec-b42a-eb0a2b87b970" />


## 开发者信息

- **开发者**：周鹅

