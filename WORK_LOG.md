# SCULP Studio · 工作日志

按多伦多时间记录网站修改。每次改动后，在这里追加日期、改动内容和对应提交，方便回看。

## 2026-12-10

- 将主导航、各服务、团队、8 位艺术家作品、询盘及成功页迁移至可直接访问的静态网址；FAQ 分类和问题改用查询参数。历史井号链接自动转到新网址，保留推广参数和表单服务预选。核对 18 个 HTML 页面、规范网址、图片及站内目标；桌面和手机浏览器验证菜单、作品、FAQ 深链与返回、刷新，以及本地模拟的询盘部分失败重试和成功跳转。

- 修复 Occasions 页的 Explore services 按钮，使它在当前页面内跳到服务列表；为旧的 #occasion-styling 链接保留相同落点。上线前检查首页、FAQ 和首页服务推荐中的 121 处站内链接（35 个不同目标），并验证新旧地址的路由和滚动目标。

## 2026-10-21

- 按用户补充改为一个固定插画区域：切换步骤时，同一对人物在相同位置改变动作；删除四个步骤各自的重复人物。重新绘制围桌看日程、坐姿试妆/手镜、整理长头纱、牵手迈步四种明显不同的身体姿势，局部手臂、头部、镜子、头纱、裙摆和腿部播放一次短动作，最长750ms；重复点击可重播，连续切换取消旧动作，Reduced Motion禁用并取消动画。手机采用150×126px单图与两行标题，桌面236×196px。375/390/430/1000/1440px均无页面横向溢出，单图和四步骤完整；验证点击、Home/End、连续切换、图/步骤/正文同步、实际局部transform变化及无脚本保留一图/四阶段/20问答。静态生成、JS、SVG、ID及链接检查通过，问答/schema/主站保持一致；Reduced Motion源码核验，未做OS模拟或实机Safari。

- 为 Bridal Journey 四阶段加入同一对新郎新娘的原创细线 SVG 小插画（看日程、试妆、整理头纱、牵手），沿用炭黑/米白/沙色；选中人物轻微浮起，圆点沿时间线滑动500ms，内容按前后方向分批进入、480ms内完成。新增上一步/下一阶段、边界禁用状态、阶段计数与读屏提示，保留键盘导航；连续切换取消旧动画，屏幕/字体变化重新对齐，Reduced Motion取消空间动画。375/390/430/1000/1440px浏览器检查四阶段同屏、无页面横向溢出、稳定后圆点定位误差0px；验证点击、前后按钮、End、连续切换及FAQ搜索/跳转和无脚本回退。Reduced Motion源码核验，未做OS级模拟或实机Safari。中英文补充控件说明；问答、字体和主站不变。

- 统一Bridal Guide字体：标题、分区及阶段标题统一Playfair Display正体/600字重，移除额外Cormorant斜体及其字体请求；正文统一Arial/Helvetica，桌面16px、手机15px、1.7行高，页面控件与辅助文字采用统一字号变量。调整手机标题字号保持两行，四阶段同屏。核对浏览器实际字体/字重/行高；375/390/430/1000/1440px均无页面横向溢出、步骤无裁切，问答展开样式正常。问答文案、流程顺序、锚点与主站页面不变。

- 将 Bridal Journey 前移至精简标题介绍之后、FAQ之前；新增顶部“Find an answer”直达问答区，搜索移入独立FAQ区。手机专门调整：标题两行、四阶段同屏点击、简短标签、单栏内容/清单及更紧凑留白；统一修正固定导航与锚点的叠加偏移。检查1440/1000/430/390/375px浏览器iframe布局均无横向溢出、四步骤无裁切；验证手机阶段点击/键盘End、流程跳转自动展开问题（顶部150px）、直接跳FAQ（顶部84px）、搜索/清除与键盘展开。保留原有问答、锚点、SEO和主站文件；未进行实机Safari或OS级Reduced Motion模拟。

- 按用户要求删除全部20条FAQ下的“Link to this answer / Copy link”入口，并清理复制逻辑、状态提示、无用样式及中英文对照标签；保留问题锚点及服务/询盘链接，空工具栏不再生成。重新生成页面，检查JS语法、20条问题ID与原有CTA，确认无分享控件残留；本次为小范围删除，未重复运行整套浏览器测试。

- 按用户最终授权直接发布 FAQ & Bridal Guide V1.0：新增 `/faq/` 独立英文页面、五分类与20条问答、即时多词搜索、无结果恢复、原生多项展开、独立分享锚点、四阶段 Bridal Journey 和轻量400ms动效；手机横向导航与键盘操作、无脚本阅读及 Reduced Motion 回退。首页仅新增导航及页脚入口，原有主内容、Hero、价格和询盘逻辑保持逐字节一致。
- 完整中英文内容存入 `faq/content.json`，通过 `scripts/build-faq.py` 生成静态页面及 `docs/FAQ-BILINGUAL-2026-10-21.md`；增加 SEO 元数据、FAQPage JSON-LD 与 sitemap。参考 taste-skill / Impeccable，并将后续参考偏好记录于 AGENTS.md。未编造订金、取消或额外收费政策。
- 验证静态生成、JS语法、20条内容和全部本地锚点；真实浏览器iframe检查1440/375/390/430px（无横向溢出），以及1000px原站导航、多词/空结果搜索、展开收起、深链重载、旅程点击/键盘、移动菜单和原有询盘入口。无脚本仍可阅读和展开20条问答及查看四阶段内容。Reduced Motion源码核验，未声称已完成OS级偏好模拟或实机Safari测试。未发送测试询盘。
- 当前仓库未找到GA4/Clarity安装，仅实现可复用事件接口，不新增统计脚本，尚无实际采集后台。完整修改说明、验收证据和待确认事项见 `docs/FAQ-IMPLEMENTATION-2026-10-21.md`。

## 2026-10-16

- 为 Michelle 补入两张新作品（花艺背景双人婚纱照、婚礼签字照），个人作品集增至 10 张；按原比例压缩为 WebP，新增合计约 237 KB，延续现有瀑布流与懒加载。验证 10 张图片路径、解码和尺寸，以及其他页面内容保持完整；未进行浏览器视觉验收。

- 官网 Enquire 增加抄送 museycyk@gmail.com，主收件人仍为 sculpstudio.ca@gmail.com；使用 FormSubmit 官方支持的 `_cc` 隐藏字段，原生表单和 AJAX 提交共用同一配置。核对表单序列化及收件地址，未将本地检查视为实际送达。历史询价需从邮箱原件转发。

- 导入 Michelle 新提供的全部 8 张作品，以妆面近景、白纱与中式造型排序，替换个人作品区原有肖像占位；团队与目录肖像保持原样。按原比例导出 WebP，总体积由约 982 KB 优化为 799 KB，保留摄影水印、桌面三列／平板两列／手机单列与懒加载。检查 8 张图片解码、尺寸、引用路径及其他作品区完整性；本次未进行浏览器视觉验收。

## 2026-10-13

- 将询价改为 FormSubmit 直接发送至 sculpstudio.ca@gmail.com，无需客户邮件应用；提交期间显示 Sending 并防止重复点击，仅发送服务返回成功后跳转成功页，承诺 24 小时内回复。失败或未激活时保留填写内容并显示提示，加入隐藏反垃圾字段。真实测试返回需要邮箱激活，服务确认已发送一次性 Activate Form 邮件；收件人完成激活前不能视为已可接收正式询价。

- 为询价按钮新增立即跳转的邮件准备确认页、重新打开完整邮件按钮及返回表单入口；明确邮件应用中仍须点击发送，并承诺收到邮件后 24 小时内回复。保留表单内容与必填校验，不将 mailto 打开误报为送达成功；验证有效/无效提交、询价字段编码和返回导航。

- 将 Enquire 表单邮件收件人、页脚联系邮箱和表单备用邮箱统一改为 sculpstudio.ca@gmail.com。保留现有邮件应用发送方式及询价主题、完整字段；检查旧邮箱已全部替换、表单邮件链接正确。

## 2026-10-03

- 上传 Mira 提供的全部 13 张作品，替换个人 Portfolio 的三个占位框；妆面近景与婚纱作品前置，保留原比例瀑布流和手机端单列布局。原始约 80 MB 照片优化为约 1.7 MB WebP，检查全部图片路径、尺寸和作品数量。

- 将用户指定的 6 张 Miranda 作品移至个人 Portfolio 最前：依次为柔和双人白纱、黑白花饰头纱、吊灯室内、黑白飞扬头纱、现代建筑动态与古堡窗景；其余 34 张保持原有相对顺序，不重复新增。

- 将 About 页 Our Philosophy 左侧第一张妆面照替换为同一造型的睁眼侧望版本，复用 Miranda 新作品集中已优化的高清原比例图片，页面尺寸与拱形版式保持不变。

- 从新提供的 Miranda 作品包 69 张照片中精选 40 张，按妆面完成度、构图张力、风格覆盖与重复度筛选；删除 Miranda 个人 Portfolio 原有全部 19 张作品，以新选 40 张自然比例 WebP 瀑布流完整替换，并将阳光妆面、羽毛头纱、近景肌理、黑白肖像与建筑感婚纱照前置。

- 将 About Studio 左侧两张辅助空间图从左右并排改为整栏宽度上下排列，解决横向化妆台照片显示过小的问题；三张图继续保持原比例、不裁切。

- 修正 About Studio 实景区的二次裁切：保留一张主图加两张辅助图的大图结构，但取消固定高度与 cover 裁剪，三张图均按原始比例完整显示；手机端同样自然比例纵向排列。

- 按截图从 Occasions 瀑布流删除黑色露背礼服、双手举过头顶的暖色人像，保留其余 11 张非婚礼作品。

- 按页面截图从 Miranda 个人 Portfolio 精确移除 7 张指定作品：粉色侧躺妆面、面纱特写、黑白侧脸、鲜色眼妆、黑金服装、双人黑衣与毛绒帽造型；其他页面正在使用的同源图片保持不变。

- 删除 About 页原有的 “The SCULP eye / Texture, proportion, presence” 婚礼作品区，替换为真实 Studio 空间与到访信息：精选休息区、化妆台、咨询区三张照片；裁掉原图中的 Miyan Beauty 标志并重新导出；加入 200 Town Centre Boulevard, Unit 409, Markham 地址、停车与入口示意图。

- 移除 Portfolio 首页整组混合作品图和中间咨询按钮，页面开场后直接显示八位化妆师入口；将该组 26 张作品完整转入 Miranda 个人 Portfolio，并替换她原有的 18 张作品顺序，不重复叠加。

- 将 Occasion 首屏作品从 5 张扩充为 12 张明确非婚礼的编辑、时装、红毯、晚宴与后台造型图；用自然比例三列瀑布流排版，三列分别以双人创意构图、毛绒时装和鲜色眼妆开场，平板2列、手机1列。同步为 Event Styling、Personal Styling、Commercial Beauty、Photoshoot Styling 增加起价 $200、$150、$100/小时、$200。

- 在 Bridal 定价页 Choose Your Artist 下方、Additional Services 之前加入 Civil Ceremony Styling 价格图；桌面端居中限宽展示，手机端自适应满宽，保持原比例和全部价格文字可见。

- 将首页评价区中间一条替换为强调审美、技术与 editorial-level makeup 的客户反馈，避免与左侧持妆体验重复；三条现分别体现情绪体验、艺术与技术、临场服务。

- 将 Bridal Stories 三图最右侧替换为本次提供的柔和妆面与纹理盘发特写；压缩为原比例 WebP，不做强制裁剪，左侧与中间图片保持不变。

- 将 Bridal 的 The Half-Day Experience 中 Signature Artist / Founder 价格由 $1,200 调整为 $1,100；Director Artist $900、Senior Artist $600 及其他套餐价格不变。

- 从本次提供的七组真实反馈中筛选三条互补内容，翻译并精简为英文客户原话，分别突出婚礼当天的自信感、长时间持妆与临时变动下的服务可靠性；以响应式三栏文字评价区放在首页 The Artists 上方，手机端改为单栏。

- 将首页 SCULP Concierge 的第三个选择从 “I’m creating images” 改为更直接的 “I have a photoshoot”，对应内容与跳转保持不变。

## 2026-10-02

- 删除首页重复的 Selected Work / Made to be remembered 展示栏，包括三张主图、横向预览和作品集链接；首页现由品牌理念直接进入 Services，保留 Portfolio 与各化妆师作品页的完整图片展示。

- 全站统一三档化妆师职称：Founder / Creative Styling Director 改为 Signature Artist / Founder，Senior Styling Artist 改为 Director Artist，Styling Artist 改为 Senior Artist；同步更新 Team 分组、Bridal 价格表、预约选项与图片辅助文本，价格数字不变。

- 从 editorial 包的 22 张照片中精选 18 张并压缩为原比例 WebP：将双人创意构图、毛绒时装与鲜色眼妆等张力强的作品前置；替换首页 Selected Work 主图并扩充横向预览，在主 Portfolio 前部增加 6 张非婚礼作品，完整开通 Miranda 的 18 张编辑作品集，Occasion 改为创意妆、时装、晚宴、TIFF 红毯与活动现场组合。对自带白色外框的后台照只做轻微裁边，不改人物比例。

- 调整 Emily 作品集排序：将红色中式造型、常春藤礼服和喷泉双人照从三列顶部下移，顶部改为更干净的妆面、柔和新娘照与婚礼现场图。

- 在 Styling Artists 新增 Michelle：将提供的人像处理为柔和黑白团队风格，补充与其他成员同等篇幅的介绍、Team 入口、Portfolio 目录卡片、独立作品区和浮动快捷导航；作品区目前以肖像开位，后续可直接追加作品图。

## 2026-10-01

- 将首页 Selected Work、Bridal Stories 与 Occasions 首屏三图从“一大两小”固定裁剪改为普通原比例三列图片墙，平板2列、手机1列；以后这些位置直接替换原图，只压缩不裁剪。同步导入 Emily 的 8 张精选作品，剔除 1 张带社交平台界面的截图并按妆面、中式造型、完整礼服与婚礼场景排序。

- 导入 Yuki 提供的 14 张作品，移除 1 张近似重复的暖光双人照，将其余 13 张压缩为 WebP；按头纱妆面、发型细节、中式与编辑造型、完整新娘造型和婚礼场景排序至个人瀑布流。

- 导入 Giselle 的 19 张作品并压缩为 WebP，按妆面近景、完整新娘造型、现代中式造型与婚礼场景排序至个人瀑布流；两版保持原比例展示、无图下注释、无点击放大。

- 导入 Elaine 的 13 张作品并压缩为 WebP，按妆面特写、完整新娘造型、双人与场景叙事排序至个人瀑布流；同步重新编辑 Angelina 的 26 张展示顺序，将妆面清楚、构图有冲击力的作品提前。此后新增个人作品默认按视觉表现力排序，不按文件名或上传顺序排列。

- 在 Artist Portfolios 页面加入常驻右下角悬浮导航：Top 按钮可平滑回到页面顶部，Artists 菜单可从任意滚动位置直接切换七位化妆师，并标记当前人物；手机端缩小控件并适配安全区。

- 主 Portfolio 同步改为无小字的紧凑自然比例瀑布流，桌面3列、平板2列、手机1列；Artist Portfolios 的入口卡片与顶部切换按钮改为 Miranda 优先，其余成员仍保持相同尺寸和视觉权重。

- 收紧个人作品页视觉：Angelina 作品改为无文字、无编号的自然高度瀑布流，桌面3列、平板2列、手机1列，图片间距缩至 14px；保留完整原始比例，不影响主 Portfolio 的常规图片墙。

- 导入 Angelina 提供的 26 张作品图，自动旋转、压缩为 WebP 并按妆容特写、完整造型、婚礼现场与创意妆交替排序；个人作品区采用不限数量的原比例三列图片墙（平板2列、手机1列），加入轻编号、细分隔线与桌面端错落留白，未启用裁剪或点击放大。两版素材各约 2.3 MB。

- 将 Portfolio 从“3张主图＋横向小图”改为直接展示的原比例作品墙：桌面3列、平板2列、手机1列，共保留20张现有作品且不再强制裁剪；移除点击放大与放大光标。Artist Portfolios 同步使用相同自适应图片墙，并在选择化妆师后只展示该人的作品区，避免未来每人约20张时形成超长页面。

- 新增独立 Artist Portfolios 页面：为七位化妆师按字母顺序设置等尺寸入口与各三个作品预留位；Portfolio 底部加入统一入口，Team 每位成员加入对应作品按钮，页面补充咨询 CTA 与返回 Portfolio 按钮。检查两版均为 7 个入口、7 个作品区、21 个预留位，无 HTML 解析或差异格式错误；当前环境缺少浏览器执行文件，未完成自动截图检查。

- 调整 Bridal Trial 的 Senior Styling Artist 中间档价格：One-Look $350、Two-Look $450、Three-Look $550；其他档位与 Wedding-Day Services 保持不变。

- 重构 Bridal Pricing：先展示 Bridal Trial，再展示 Wedding-Day Services；两组各三档服务，采用新价格表数字并补入中间价。化妆师职务统一为 Team 页的 Founder / Creative Styling Director、Senior Styling Artist 与 Styling Artist；移除 Additional Services 中重复的 Trial Session。

- 更新 Occasions 首屏右上图片为红色重影妆容肖像；保留左侧白裙图与右下黑白双人照，形成氛围、妆容创意与场合叙事的组合，并校准横向裁剪焦点。

- 调整 Occasions 首屏三图：保留左侧原图并上移焦点避免裁头；右上替换为红花妆容特写，右下替换为黑白双人照，并分别校准人物裁剪。

- 将用户提供的横向新娘艺术照放入首页 Selected Work 三图的右下位置；保留 706 左侧大图和 717 右上图，并同步主站与 After Dark。

## 2026-09-30

- 在首页 “The artists” 团队预览区加入 Miranda 肖像，替换空白图片框；同步主站与 After Dark，并检查桌面、手机裁切。

- 将用户提供的户外新娘肖像设为首页 Hero，裁除原图白边并转为 WebP；分别为主站和 After Dark 调整焦点位置，检查桌面与手机裁切。

- 调整 Yuki / Mira 照片尺寸层级：桌面肖像宽度上限 400px，图片在上、介绍在下；平板与下方成员等宽，手机使用单列。检查照片不大于 Miranda、不小于下方成员，以及页面溢出。

- 重新排版 Yuki / Mira：桌面使用紧凑肖像与介绍并排布局，照片上限 240px；平板单列并排，手机使用 220px 小幅肖像及下方介绍。保留 4:5 比例，检查多尺寸排版与裁切。

- 将 Yuki、Mira 与其他团队成员卡片照片统一为 4:5 竖版比例，取消不同固定最小高度；检查桌面与手机六张卡片比例一致、人物裁切正常。

- 在主站 Team 页 Angelina 位置加入用户提供的黑白肖像，转换为 WebP，并检查电脑和手机裁切及图片加载。至此七位团队成员肖像全部补齐。

- 在主站 Team 页 Elaine 位置加入用户提供的黑白肖像，转换为 WebP，并检查电脑和手机裁切及图片加载。

- 在主站 Team 页 Giselle 位置加入用户提供的黑白肖像，转换为 WebP，并检查电脑和手机裁切及图片加载。

- 在主站 Team 页 Emily 位置加入用户提供的黑白肖像，转换为 WebP，并检查电脑和手机裁切及图片加载。

- 在主站 Team 页 Mira 位置加入用户提供的黑白肖像，转换为 WebP 并设置顶部对齐裁切。检查电脑和手机图片加载及裁切。

- 在主站 Team 页 Yuki 位置加入用户提供的黑白肖像，转换为 WebP，检查电脑和手机裁切及图片加载。

- 在主站 Team 页加入用户指定的 Miranda 黑白肖像，转换为 WebP 并设置人物裁切位置。检查桌面和手机图片加载及裁切。

- 撤掉全站 41 处内部待补 / 待确认标注及空图片框的占位标签，清理对应标注样式。保留照片、页面内容与布局。检查全站无残留标注，图片展示位仍为 22 个。

- 从用户提供的婚礼照片中去重筛选 13 张，填入首页 Hero、Selected Work、Bridal Hero / Approach 及 Portfolio；跨页面复用，共填入 22 个展示位。保留现有浅色视觉与结构。
- Portfolio 本轮展示婚礼作品，作品标签统一为 Bridal，并调整引导文案；移除已经完成的配图提示。团队、空间及其他缺失素材保持原有待补状态。
- 新图片转换为 WebP，保留原图构图与已有摄影水印，提供尺寸、替代文本和懒加载；首页 Hero 优先加载。新增素材来源清单 `assets/images/SELECTION.json`。
- 验证：桌面 1440px 和手机 390px 检查首页 / Bridal / Portfolio；22 个图片展示位全部正常加载，手机无横向溢出；Portfolio 灯箱及方向键 / Esc 正常，无 JavaScript 错误，`git diff --check` 通过。

## 2026-09-24

- 在保持原版浅色、克制、建筑感视觉系统不变的前提下，补齐与 **SCULP After Dark** 一致的交互层：滚动揭示、页面淡入、顶部阅读进度线、导航下划线动画、卡片与按钮反馈、移动菜单过渡。
- 为 Portfolio 真实图片加入全屏灯箱、上一张/下一张、图片计数、键盘方向键、Esc 关闭、焦点循环与桌面 VIEW 跟随光标；当前占位图不触发灯箱，后续补入真实图片后自动生效。
- 完整支持系统“减少动态效果”偏好；未修改原有页面结构、文案、链接、表单字段、颜色、字体及内容占位。

## 2026-09-23

- 完成全站术语审查：将 42 处 **Makeup / makeup** 全部统一为 **Styling / styling**，覆盖首页、Bridal、Occasions、Education、Team、About、SEO 标题与描述、咨询表单及交互跳转参数。
- 将 6 处与试妆服务有关的 **Preview / preview** 统一为 **Trial / trial**，包括套餐说明、附加服务、价格说明、What's Included 与 Studio 说明；保留无障碍标签中的 “Selected work preview”，因为它指作品预览而非试妆。
- 同步将内部区块锚点 `occasion-makeup` 更新为 `occasion-styling`，确保页面链接继续正确跳转。
- 网站修改提交：[`541aa93`](https://github.com/2ez4jz/sculpstudio/commit/541aa935d7f310c298064d0b570f1d4c2a7fccd1)。

- SCULP Concierge 的 Bridal 说明更新为 **“Wedding-day styling, wedding trial, bridal-party services, and follow-up services…”**。
- 同步更新页面默认文案与交互数据，确保切换选项后返回 Bridal 仍显示新版内容；标题 **“Start with SCULP Bridal.”** 保持不变。
- 网站修改提交：[`50cf504`](https://github.com/2ez4jz/sculpstudio/commit/50cf5048edf45403d49a1cf5766571d87c23100e)。

- 首页 Services 左侧 Bridal 正文更新为 **“A look that feels like you…”**，并移除首页显示的 $290 起价。
- 右侧 Occasions 正文将 “Makeup” 改为 **“Styling”**，覆盖 events、personal appointments、commercial projects、photoshoots 和 education。
- 保留原有标题、链接与双栏布局。
- 网站修改提交：[`2fd5b96`](https://github.com/2ez4jz/sculpstudio/commit/2fd5b96581bf4b41d913b563ce33c2d1cc5c7981)。

- 首页首屏位置文案由 **“Toronto · Available for travel”** 更新为 **“Toronto + Available Worldwide”**。
- 将 “+” 设计为独立的衬线分隔符，并保留原有小标题的大小写、字距和整体位置。
- 网站修改提交：[`86e6d28`](https://github.com/2ez4jz/sculpstudio/commit/86e6d28099a2c4edb2b51b963235c73b8beb6158)。

- 保留首页第二段标题 **“Beauty that still feels like you.”**，正文更新为 “Beauty should feel familiar — only more considered.” 开头的新版品牌文案。
- 保留原有段落结构和样式，仅替换正文内容。
- 网站修改提交：[`ad70745`](https://github.com/2ez4jz/sculpstudio/commit/ad7074535b85ed5551f2433be272b9b674883177)。

- 首页首屏标题更新为 **“Make moments that matter.”**，正文改为以人物、个人风格和场合为核心的品牌介绍。
- 保留原有 Hero 的 HTML 结构、按钮和样式，只替换标题与正文，避免影响现有排版系统。
- 网站修改提交：[`62c0b2b`](https://github.com/2ez4jz/sculpstudio/commit/62c0b2bd8060c7c2b84aa3ca11bfd83c7e7dba23)。

- 将全站服务名称 **Event Makeup** 改为 **Event Styling**，**Personal Makeup** 改为 **Personal Styling**。
- 同步更新 Occasions 页面、咨询表单、推荐模块及预选服务链接，确保名称一致。
- 网站修改提交：[`43a1a6a`](https://github.com/2ez4jz/sculpstudio/commit/43a1a6adc2b34b026677998846362bcb93a31350)。

- 将左侧套餐的 **Preview** 改为 **Trial**，套餐标题更新为 **Wedding Day + Trial**。
- 新增 **The Full-Day Experience**：包含最长 10 小时现场服务，起价 $1,490；SCULP Artist / Senior Artist / Founder 价格分别为 $1,490 / $1,690 / $1,990。
- Bridal 价格区恢复为桌面端三列布局，Half-Day 继续标记为 “Most Chosen”。
- 网站修改提交：[`4ae1bc5`](https://github.com/2ez4jz/sculpstudio/commit/4ae1bc565a92da01276494a1de776617792954e0)。

- 删除 Bridal 价格区最左侧的 **Wedding Day Makeup** 单独套餐，只保留 **Wedding Day + Preview** 和 **The Half-Day Experience**。
- 桌面端价格区改为两列等宽布局；移动端继续采用单列显示。
- 网站修改提交：[`bc7e3e9`](https://github.com/2ez4jz/sculpstudio/commit/bc7e3e93942b5f8c388be550e2e18f17aa477f8e)。

- 将 Bridal 价格卡片中的 “Most Chosen” 从 **Wedding Day + Preview** 移至 **The Half-Day Experience**，并同步移动卡片强调样式。
- Wedding Day + Preview 的小标签改为 “With Preview”；价格和套餐内容未改。
- 网站修改提交：[`b0fb6ea`](https://github.com/2ez4jz/sculpstudio/commit/b0fb6ea45f076dba3736abc2526607093550a19c)。

- 2026-09-30: Updated the homepage Selected Work trio with the three supplied images, placing the second film portrait in the largest position and optimizing all three as WebP.

- 2026-09-30: Swapped the left feature and lower-right Selected Work images, moving the sepia portrait into the largest position.

- 2026-09-30: Re-curated the homepage Selected Work trio with images 708, 707, and 714 for a cohesive bridal story across scene, detail, and emotion.

- 2026-09-30: Rebuilt the non-hero image system across Home, Bridal, Occasions, Portfolio, and About using the 20 supplied photographs; added page-specific visual narratives and optimized WebP assets.

- 2026-09-30: Updated the homepage Selected Work trio to images 717, 666, and 598, and corrected the Occasions feature crop focal points.

- 2026-09-30: Swapped homepage Selected Work images 598 and 717, placing 598 in the large left position and 717 at lower right.

- 2026-09-30: Updated the homepage Selected Work trio to 706 at left, 717 at upper right, and the 694 couple portrait at lower right.
- 2026-09-30: Replaced the left homepage Selected Work image with 598, keeping 717 at upper right and the 694 couple portrait at lower right.
- 2026-09-30: Restored image 706 to the largest left homepage position, with 717 at upper right and the 694 couple portrait at lower right.
- 2026-09-30: Replaced the Bridal approach feature image with the supplied orchid-bouquet bridal portrait and tuned its focal crop.
- 2026-09-30: Moved the Bridal approach portrait crop to the top edge so the bride’s full head remains visible.
- 2026-09-30: Replaced the homepage Craft feature image with the supplied auburn editorial makeup close-up and tuned its crop.
