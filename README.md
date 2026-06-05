# 龙城志

> 以太原为起点，逐步扩展到山西全境的数字化人文地图——给山西人留住记忆，给外地人打开一扇窗。

---

## 项目定位

- 主要受众：山西人，兼顾外地人
- 视觉风格：七分现代三分古朴。主色砖红/暗金，地图区域宣纸底色，标题用衬线字体，整体框架现代简洁
- 长期项目，以太原为起点，后期扩展至大同、平遥、运城等地市

---

## 核心交互理念

**地图是主界面，不是辅助模块。** 所有内容（古迹、美食、民俗）都活在地图上，没有单独的列表页。

交互方式按优先级：
1. **图层开关**（v0.1）：历史古迹 / 美食 / 民俗三个图层，可单独开关叠加
2. **走进去**（v0.2）：点击区域地图推进放大，周边内容自然浮现
3. **时间拨盘**（v0.3）：拨动年份，地图呈现不同时代的太原面貌
4. **游荡模式**（v1.0）：地图自由漂移，随机读取沿途故事

---

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | React + Vite + react-leaflet + axios + Tailwind CSS |
| 地图 | Leaflet.js + 高德地图底图（国内可用，免费配额） |
| 后端 | Python FastAPI |
| 数据库 | SQLite + SQLAlchemy |
| 内容管理 | Markdown 文件（作者手写）→ 导入 SQLite |
| AI 辅助 | DeepSeek API（国内可用，中文支持好） |

---

## 目录结构

```
Shanxi/
  backend/
    app/
      main.py          # FastAPI 入口
      models.py        # 数据模型
      database.py      # SQLite 连接
      routers/
        pois.py        # 地图标记点 API
        content.py     # 文章内容 API
    content/           # Markdown 内容文件（手写）
      places/          # 景点古迹
        jinci.md
        shuangta.md
      food/            # 美食
        daomian.md
      folk/            # 民俗
    requirements.txt
  frontend/
    src/
      components/
        MapView.jsx    # 地图主界面（核心组件）
        StoryCard.jsx  # 点击标记弹出的故事卡片
        LayerPanel.jsx # 图层开关面板
        NavBar.jsx     # 顶部导航
      pages/
        Home.jsx       # 首页（地图全屏）
      hooks/
        usePois.js     # 获取地图标记点数据
      App.jsx
    package.json
  README.md
```

---

## 数据模型（POI 标记点）

```json
{
  "id": "jinci",
  "name": "晋祠",
  "category": "hist",
  "lat": 37.708,
  "lng": 112.434,
  "summary": "宋代彩塑·难老泉·周柏唐槐",
  "dynasty": "北魏",
  "content_file": "places/jinci.md"
}
```

category 枚举值：`hist`（古迹）/ `food`（美食）/ `folk`（民俗）

---

## 迭代路径

- **v0.1**：太原地图 + 三图层 + 标记点点击弹出故事卡片（当前目标）
- **v0.2**：区域推进放大 + 搜索 + 更多内容
- **v0.3**：时间拨盘 + 扩展晋中/大同
- **v1.0**：游荡模式 + 求职模块接入

---

## v0.1 需要完成的具体任务

### 后端
- [ ] `database.py`：SQLite 初始化
- [ ] `models.py`：POI 数据模型
- [ ] `routers/pois.py`：GET /api/pois 返回所有标记点，支持 category 筛选
- [ ] `routers/content.py`：GET /api/content/{id} 返回 Markdown 内容
- [ ] 初始化几条太原 POI 数据（晋祠、双塔寺、天龙山、刀削面、过油肉、老陈醋）

### 前端
- [ ] `MapView.jsx`：Leaflet 地图，高德底图，加载 POI 标记点
- [ ] `LayerPanel.jsx`：三个图层开关按钮
- [ ] `StoryCard.jsx`：点击标记弹出卡片，显示名称/分类/简介/正文
- [ ] `NavBar.jsx`：顶部导航，logo "龙城志"
- [ ] `usePois.js`：调用后端 API 获取 POI 数据
- [ ] 整体配色：砖红 #8b3a0a，暗金 #c8a060，宣纸 #f5edd8

---

## 给 AI 编程助手的注意事项

1. 地图底图用高德，需要申请 Key 填入环境变量 `AMAP_KEY`
2. 后端跨域已配置允许 `http://localhost:5173`
3. 内容文件是 Markdown，用 `python-frontmatter` 解析 YAML 头部元数据
4. 不使用 Redux，状态管理用 React useState/useContext 即可
5. 样式优先用 Tailwind，不引入额外 UI 组件库