# 雁回朝 · 轻松版

宫廷生活与恋爱模拟。普通好感、恋爱亲密、职业、身份、家人和已知线索分别保存。章节收束后可以继续同一段生活。

## 构建

需要 Python 3、Node.js、npm。执行 `npm run build`，构建结果在 `output/public/`，同时生成离线 ZIP。Terser 固定为 5.49.0。

本地开发目录使用自己的 `assets/`。仓库源码快照的 `release-assets.json` 指向相应版本的素材目录，避免重复保存图片和音频。构建只读取该目录，不修改已发布素材。若扩写了汉字，安装 FontTools，设置 `YANHUI_FONT` 指向具有相应字形的原始字体后构建；现有构建默认使用随版本保存的字体。

## 检验

`npm test` 运行剧情、行动结算、读档、关系、家庭及身份的规则回归。`npm run test:fixtures` 通过生产行动生成手机验收用存档。测试用存档不提交到仓库。

安装开发依赖与浏览器后，先执行 `npm run test:fixtures` 生成验收存档，再构建，用 `python3 -m http.server 4187 --directory output/public` 提供页面，执行 `npm run test:mobile`。默认用 Chrome 390×844 与 WebKit 320×568，并测试家庭契约的 844×390 横屏。`TEST_URL` 可指定独立版本的实际地址，测试会使用对应的存档前缀。Playwright 的视口测试不能代替实体手机和初玩者盲测。

## 版本与存档

`version_release.py` 按顺序生成独立 `easy/vN/`，核对内容并隔离自动存档、书签和结局记录。它只暂存发布目录，不执行 Git 提交或推送。旧版本保留。

关系阈值与状态在 `romance-progression.js`；人物事件在两份 `romance-journeys-*.js`；具体追求条件在 `romance-motives.js`；家庭、成长和资源交换分别在 `family.js`、`family-exchange.js`；身份权利在 `authority.js`；任务偶遇和章节续玩在 `encounters.js`、`continuity.js`。输入、显示和存档入口独立。

## 当前范围

十五位可攻略成年人物，十五家各四套子女形象，每套含婴儿、幼童、学龄、少年与成年五阶段。同家第五个孩子起循环这四套；外观没有另按随机性别拆图。血缘和图组随稳定 ID 保存，改名、换恋人或照料人不会换脸。

送人换资源与寄养是两套规则。交换需要相识及实际契约，资源只结算一次，幼年抚养、改名和培养交给对方；探望、另谈条款、付费接回及另一位家长的反应继续发展。成年后抚养契结束，旧亲缘与历史保留。

## 第五版

玩法和边界见 [轻松版 V5](docs/轻松版V5.md)。在构建并运行 `npm run test:fixtures` 后，将 `TEST_URL` 设为本次构建的站点根地址。运行 `ALL_POSES=1 ALL_REPLIES=1 ALL_RANKS=1 npm run test:court` 核对立绘、晋升和恋人私话，运行 `npm run test:dates` 检查约会、查案和声音。安装 Pillow 后，`python3 tests/kin5.py` 比对家庭图片与离线包。

## 手机入口与弱网回归

标准入口为 index.html，手机入口为同目录的 phone.html。手机入口内联脚本和样式，图像、完整正文字体和音乐仍按需加载。两页在同一站点使用相同存档键。部署更新时保留之前发出的哈希文件，避免浏览器仍持有旧首页却找不到脚本。

构建还需要 FontTools 的 pyftsubset。esbuild 0.25.12 负责转译旧内置浏览器不支持的语法。构建完成后，在 HTTP 服务下用 TEST_URL 指向含有两个入口的目录，运行 npm run test:boot 和 node tests/slow-font.cjs。声音长测可用 LONG_AUDIO=1 node tests/sound-mobile.cjs。手机视口和系统暂停模拟不能代替实体设备测试。
