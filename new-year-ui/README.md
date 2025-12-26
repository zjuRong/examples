# 🎊 新年快乐 - 炫彩新年UI设计

一个以新年为主题的炫彩交互式网页设计，包含丰富的动画效果和视觉特效。

## ✨ 特性

### 🎆 主要功能
- **炫彩背景渐变动画** - 多色渐变背景持续流动
- **粒子系统** - 背景粒子漂浮并连线形成网络
- **烟花效果** - 点击页面任意位置或按钮触发烟花
- **新年倒计时** - 实时倒计时到下一个新年
- **传统装饰** - 红灯笼摇摆动画
- **飘落元素** - 金币、红包、福字等元素从天而降
- **祝福卡片** - 四张交互式祝福卡片
- **鼠标跟随特效** - 鼠标移动时产生星光效果

### 🎨 视觉效果
- 发光文字（Glow Text）
- 彩虹渐变文字（Rainbow Text）
- 脉冲动画（Pulse Animation）
- 弹跳动画（Bounce Animation）
- 浮动效果（Float Effect）
- 旋转动画（Rotate Animation）
- 玻璃态效果（Glassmorphism）

## 📁 文件结构

```
new-year-ui/
├── index.html      # 主HTML文件
├── styles.css      # CSS样式和动画
├── script.js       # JavaScript交互逻辑
└── README.md       # 项目说明文档
```

## 🚀 使用方法

### 方法一：直接打开
1. 下载所有文件到同一目录
2. 双击 `index.html` 文件即可在浏览器中打开

### 方法二：本地服务器
```bash
# 使用Python启动本地服务器
cd new-year-ui
python -m http.server 8000

# 或使用Python 2
python -m SimpleHTTPServer 8000

# 然后在浏览器访问
http://localhost:8000
```

### 方法三：Live Server（VS Code）
1. 安装 Live Server 扩展
2. 右键点击 `index.html`
3. 选择 "Open with Live Server"

## 🎮 交互说明

- **点击页面** - 在点击位置触发烟花效果
- **点击"点击放烟花"按钮** - 连续发射5发烟花
- **点击祝福卡片** - 触发小型烟花和脉冲动画
- **移动鼠标** - 产生星光跟随效果
- **自动效果** - 烟花每2秒自动发射一次

## 🎨 动画效果列表

### CSS动画
1. `gradientShift` - 背景渐变流动
2. `swing` - 灯笼摇摆
3. `bounce` - 文字弹跳
4. `glow` - 发光效果
5. `rainbow` - 彩虹文字
6. `pulse` - 脉冲缩放
7. `blink` - 闪烁效果
8. `float` - 浮动效果
9. `rotate` - 旋转动画
10. `fall` - 飘落效果

### JavaScript动画
1. **粒子系统** - Canvas粒子背景
2. **烟花系统** - 动态烟花爆炸效果
3. **倒计时** - 实时更新的倒计时
4. **飘落元素** - 随机生成的飘落物

## 🎯 技术栈

- **HTML5** - 语义化结构
- **CSS3** - 高级动画和效果
- **JavaScript (ES6+)** - 交互逻辑
- **Canvas API** - 粒子和烟花渲染

## 🎨 设计元素

### 新年主题元素
- 🏮 红灯笼装饰
- 🎆 烟花特效
- 🧧 红包飘落
- 💰 金币效果
- 福 福字装饰
- ✨ 星光特效

### 颜色方案
- 主色：红色 (#ff0000, #cc0000)
- 金色：#ffd700, #ffaa00
- 彩虹色：
  - 粉红：#ff0080
  - 橙色：#ff8c00
  - 青色：#40e0d0
  - 紫色：#9400d3
  - 玫红：#ff1493

## 📱 响应式设计

项目支持多种屏幕尺寸：
- 桌面端（>768px）
- 平板端（≤768px）
- 移动端（自适应）

## 🔧 自定义

### 修改倒计时目标
编辑 `script.js` 中的倒计时函数：
```javascript
// 修改目标日期
let newYear = new Date(2027, 0, 1, 0, 0, 0); // 2027年1月1日
```

### 调整烟花频率
```javascript
// 修改自动发射间隔（毫秒）
setInterval(() => {
    launchFirework(x, y);
}, 2000); // 改为其他数值
```

### 更改颜色主题
在 `styles.css` 中修改颜色变量：
```css
background: linear-gradient(45deg,
    #your-color-1, #your-color-2, ...);
```

## 🌟 浏览器兼容性

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ IE 不支持

## 📝 许可证

MIT License - 可自由使用和修改

## 🎉 致谢

感谢使用本新年UI设计！祝您新年快乐，万事如意！

---

**提示**：为获得最佳体验，请使用现代浏览器并确保JavaScript已启用。
