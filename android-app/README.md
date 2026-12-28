# NextStep 安卓版 0.9.1

## 0.9.1 街机图标

Android 8.0 及以上，versionCode 40。安装包为 dist/NextStep-0.9.1.apk，使用原签名和自适应启动器图标。见[发布说明](../docs/releases/0.9.1.md)和[GitHub Release](https://github.com/tyrantqiao/nextStep/releases/tag/v0.9.1)。

## 0.9.0 六地冒险与专属装备

Android 8.0 及以上，versionCode 39。安装包为 dist/NextStep-0.9.0.apk，沿用原签名。见[发布说明](../docs/releases/0.9.0.md)和[GitHub Release](https://github.com/tyrantqiao/nextStep/releases/tag/v0.9.0)。

## 地点对战与占领体验版

本地测试包为 dist/NextStep-0.8.7-territory-test.apk，沿用原签名，未发布。未进行安卓真机测试。见[玩法与验证](../docs/territory-2026-12-27/README.md)。

## 冒险玩法本地体验版

独立测试包为 dist/NextStep-0.8.7-adventure-test.apk，沿用 0.8.7 版本和原签名。新增营地行走、回合挑战与路线解锁，未发布。未安卓真机测试，见[玩法与验证](../docs/adventure-gameplay-2026-12-27/README.md)。

## 森语营地本地体验版

安装包为 dist/NextStep-0.8.7-camp-test.apk，沿用 0.8.7 版本及原签名，仅供本地体验，未发布。构建与签名验证通过，未真机测试。见[设计与验证](../docs/camp-theme-2026-12-27/README.md)。

## 0.8.7 支撑动作、逐组记录与按钮布局修复

安装包：`dist/NextStep-0.8.7.apk`，Android 8.0及以上，versionCode=38。新增平板支撑与平衡板，按每组实际秒数记录；俯卧撑等自重动作可逐组填写不同实际次数，完成时直接保存当前输入。统一手机界面的返回 / 关闭按钮、主次操作高度、同组等宽布局及窄屏三按钮排列。保留旧资料、记录、草稿、包名、本地HTTPS来源与原签名，请覆盖安装，请勿卸载旧版。

259项Node回归、25项JVM检查、81项功能浏览器检查及156个布局状态验收通过；APK结构、对齐、v2/v3签名与10项资源一致性校验通过，签名与下载的已发布0.8.6一致。附件为APK、SHA256、update.json和合集ZIP，见[v0.8.7 Release](https://github.com/tyrantqiao/nextStep/releases/tag/v0.8.7)与[发布说明](../docs/releases/0.8.7.md)。未安卓真机、系统软键盘或覆盖升级测试。下方为历史开发与发布说明。

## 2026-10-28 本地按钮布局测试包

`dist/NextStep-0.8.6-button-layout-test.apk` 包含手机按钮对齐与尺寸修复，以及平板支撑、平衡板和逐组实际输入。保留0.8.6 / versionCode 37、包名、本地来源与原签名，仅为本地测试构建，未发布。259项Node回归、156个浏览器状态检查和APK结构 / 对齐 / 签名及10项资源一致性校验通过；未安卓真机、覆盖安装或软键盘测试。[走查与截图](../docs/button-layout-2026-10-28/README.md)。下方发布材料指向线上原版，不能作为本测试包的校验或发布资料。

安装包：`dist/NextStep-0.8.6.apk`，Android 8.0及以上。使用系统WebView，本地记录离线可用。饮食与身体保存需要支持Web Locks的新版系统WebView。覆盖安装时保留原包名、本地来源与签名，请勿卸载旧版。未进行安卓真机或覆盖升级验证。

## 0.8.6 全天消耗、饮食关联训练与更多店铺

versionCode=37。饮食页新增全天预估消耗与记全后的差额，个人资料可选填写年龄、公式性别与日常活动水平。今日及训练记录页提供结合饮食、原计划和已保存训练的方案，确认后开练，保留旧计划与草稿。

新增56项食品，共191项；必胜客7项、海底捞13项参考菜单独立选择，支持跨店加购、份量和刷新续填。披萨注明参考片或100g口径，火锅食材、汤汁及蘸料分别记录。来源和配方假设可查看，不作为门店官方营养值。

252项Node回归、25项JVM检查及69项隔离Edge真实浏览器检查通过，覆盖320/390/1280像素。APK结构、资源/DEX对齐、v2/v3签名与10项网页资源一致性校验通过，证书与0.8.5一致；未安卓真机、软键盘或覆盖升级验证。发布附件为APK、SHA256、update.json与合集ZIP，见[v0.8.6 Release](https://github.com/tyrantqiao/nextStep/releases/tag/v0.8.6)和[发布说明](../docs/releases/0.8.6.md)。

## 0.8.5 饮食店铺、快捷整餐与今日计划分工

versionCode=36。今日与计划并列切换，计划可直接编辑单日并独立确认每周重复。饮食支持同昨天、同最近一次和常吃整餐快捷记录；购物车前置选择份量，确认页只展示摘要，按需编辑。

店铺Tab先选择麦当劳、肯德基等店铺，再进入对应菜单，支持跨店加购、搜索与刷新续填。135项内置食品均有热量参考，补齐17项缺失值；官方、独立配方估算及港/台参考分别标注，历史资料与食品快照保留。

238项Node测试、25项JVM检查通过。APK结构、资源/DEX对齐、v2/v3签名及10项网页资源一致性校验通过，证书与0.8.4一致。网页已在320/390/1280像素验收；未安卓真机、软键盘或覆盖升级测试。发布文件为APK、SHA256、带说明的update.json及合集ZIP，见[v0.8.5 Release](https://github.com/tyrantqiao/nextStep/releases/tag/v0.8.5)和[发布说明](../docs/releases/0.8.5.md)。

## 0.8.4 训练计划与动作选择统一

versionCode=35。今日与记录页共用训练准备，提供稳定的开练、继续和完成保存入口。动作商城支持今天、指定日期与本周安排，连续选择后集中填写参数；单日保存不覆盖其他日期。商城、训练中添加与替换共用筛选、最近练过、动作预览和自定义入口；重选同一动作保留参数，替换保留已完成组。

训练中、休息中与暂停时均可直接结束，摘要提示未完成组；旧草稿支持核对并修改实际结束时间。沿用包名、本地来源、权限与原签名。215项Node回归、25项JVM检查通过；APK结构、资源与DEX对齐、v2/v3签名及10项网页资源一致性校验通过，签名证书与0.8.3一致。真实浏览器在320/390/1280像素验证相关链路；未安卓真机、软键盘或覆盖升级验证。

发布附件包含APK、SHA256、带更新说明的update.json及合集ZIP，见[v0.8.4 Release](https://github.com/tyrantqiao/nextStep/releases/tag/v0.8.4)。验收见[训练链路](../docs/training-flow-2026-10-20/README.md)、[统一动作选择](../docs/exercise-picker-2026-10-20/README.md)。

## 0.8.3 个人资料、饮食时间线与图文菜单

versionCode=34。个人资料独立进入，支持体重、体脂与身高的历史测量和7/30/90/365天曲线，以及健身目的变更历史。首页今日内容集中展示；饮食四餐合并为时间线，可直接添加和编辑。

食物选择采用左侧分类、右侧图文列表、固定搜索与已选清单；支持连续添加、移除、店铺筛选和保留份量的草稿续填。135项内置食品均有本地AI示意样图，实际份量与营养仍按记录和原来源计算；新增港荣淡糖蒸蛋糕包装参考。

验证：191项Node回归、25项JVM更新策略检查、320/390/1280像素浏览器验证；APK资源、图片、对齐与签名校验。发布资产为APK、SHA256、带说明的update.json和合集ZIP，见[v0.8.3 Release](https://github.com/tyrantqiao/nextStep/releases/tag/v0.8.3)。本版未进行安卓真机、覆盖升级或软键盘验证。界面验收见[图文菜单](../docs/food-store-2026-10-20/README.md)和[饮食时间线](../docs/nutrition-timeline-2026-10-20/README.md)。下方为历史版本说明。

## 0.8.2 饮食图标分类与日常食品扩充

versionCode=33。饮食搜索支持按地点、食材、餐次并列切换，提供餐馆、家里、冰箱、零食柜和水果、肉类海鲜、蔬菜、早中晚及宵夜加餐等图标入口。支持分类内关键词搜索、店铺细分、查看全部；返回和刷新续填保留已选食品与份量，兼容旧草稿。新增27项USDA参考食品及12道明确配方，共134项食品、20套组合。

175项Node回归、25项JVM检查、126项真实Edge检查通过；0.8.2 APK结构、资源/DEX对齐、v2/v3签名及七项网页资源一致性校验通过。沿用包名、本地来源与原签名，未安卓真机或覆盖升级验证。发布附件为APK、SHA256、update.json和合集ZIP，见[v0.8.2 Release](https://github.com/tyrantqiao/nextStep/releases/tag/v0.8.2)。来源与截图见[验收说明](../docs/food-picker-2026-10-15/实施与验收.md)。

## 0.8.1 店铺与常见食品扩充

versionCode=32。食品库增加老乡鸡、大米先生、米村拌饭、杨国福及香锅、沙拉、披萨和早餐食品，总计95项食品、20套组合。老乡鸡5款使用品牌公开每100g营养参考，其他新店铺搭配明确为独立配方估算；来源页展示分项。组合按店铺/类型筛选，含饭与酱料/汤底分项可核对，历史餐快照保持。

170项Node回归、25项JVM检查和37项真实Edge浏览器检查通过；0.8.1 APK结构、资源/DEX对齐、v2/v3签名及七项网页资源一致性校验通过。包名、来源、权限与原签名保持；未安卓真机或覆盖升级验证。发布资产为APK、SHA256、update.json和合集ZIP，见[v0.8.1 Release](https://github.com/tyrantqiao/nextStep/releases/tag/v0.8.1)。来源与截图见[扩充验收](../docs/food-expansion-2026-10-15/实施与验收.md)。

## 0.8.0 饮食与身体记录

versionCode=31。新增饮食导航、两步记餐、离线参考食物和组合、个人常吃、自定义营养标签、餐记录编辑/复制/删除、可续填草稿、每日记全确认、手填目标与估算缺口。记录页增加身体标签，支持体重/可选体脂、同日多测、代表值、7/30/90天趋势与训练饮食联看。新运动可明确选择使用不晚于运动日期的最近测量体重。

品牌食品尚未核实的大陆规格显示“待填写热量”，可按官方点餐信息填入；不使用设计草案值冒充官方值。自动活动系数和自动减脂目标尚未启用。摄入未知不当零；整体维持消耗不再次加运动估算。JSON导出升级为3，新增营养与身体数据，原训练和活动字段保留。

已构建本地APK，结构、资源表对齐及v2/v3签名校验通过，包名与本地HTTPS来源保留。网页与工具163项Node测试、25项JVM检查、真实Edge在320/390/1280像素的浏览器检查通过。截图与详细限制见[实施与验收](../docs/nutrition-body-2026-10-15/实施与验收.md)。未进行安卓真机验证，发布资产见[v0.8.0 Release](https://github.com/tyrantqiao/nextStep/releases/tag/v0.8.0)。

## 0.7.5 七天计划、开练入口与估算补填

versionCode=30。首页显示一排七天圆圈，区分训练部位、休息、今天及已完成状态。本周计划在弹窗中查看、编辑当天模板和调整整周参数，开练入口收进该弹窗；首页仅保留紧凑的续练/待保存状态。今日活动、记录和本周回顾分层，趋势与运动构成并列切换。历史力量记录可补填实际运动用时和记录时体重，修复首页估算无补填入口及数字对齐问题。

144 项 Node 测试（141 项网页业务、3 项 Android 工具）与 25 项 JVM 检查通过；真实 Chromium 在320/390/1280像素验证首页、计划弹窗、调整、开练及续练。APK结构、资源/DEX对齐、v2/v3签名及版本校验通过，证书与0.7.4一致。沿用包名、本地HTTPS来源与权限，可覆盖升级保留数据；未进行安卓真机验证。

发布资产：APK、SHA256、update.json、release.zip。版本页：[v0.7.5 Release](https://github.com/tyrantqiao/nextStep/releases/tag/v0.7.5)。

## 0.7.4 热量公式、冲浪动作与逐组感受

versionCode=29。所有运动与力量/次数动作展示 MET 热量公式；结束后可填写各动作实际运动分钟及体重，估算含静息消耗，不重复使用整次时长。未填用时不补算。新增冲浪起乘、冲浪哑铃划水及循环示意，每组完成后询问感受，支持跳过、失败重试与刷新续填。每组感受与整体感受分别保存，休息倒计时不重置。支持逐项编辑本周训练模板；既有草稿和历史保留。

135 项 Node 测试（131 项网页业务、4 项 Android 工具）与 25 项 JVM 检查通过。网页在真实应用内 Chromium 检查 320/390/1280 像素，走通训练、反馈、估算、保存与详情流程。APK 结构、资源/DEX 对齐、v2/v3 签名及版本校验通过，证书与 0.7.3 相同；沿用原包名、本地 HTTPS 来源及权限。未进行安卓真机验证。

发布资产：APK、SHA256、update.json、release.zip。版本页：[v0.7.4 Release](https://github.com/tyrantqiao/nextStep/releases/tag/v0.7.4)。

## 0.7.3 首页切换栏留白修复

versionCode=28。今日/本周计划使用两列等分，消除切换栏末尾的空白第三格。126 项 Node 测试、320/390/1280 像素浏览器验证通过，APK 结构、对齐和 v2/v3 签名校验通过。包名、来源、签名和数据保持；未真机验证。发布资产为 APK、SHA256、update.json 和 release.zip，见 [v0.7.3 Release](https://github.com/tyrantqiao/nextStep/releases/tag/v0.7.3)。

## 0.7.2 简洁首页与多类图表

versionCode=27。首页减少大卡与说明，保留四项今日摘要、本周柱状趋势、运动构成环形图和最多两条今日记录。趋势切换时长/次数/吨位/步数/距离；构成按实际项目次数统计，混合记录分项计数。开练入口状态保持，未知数据不显示假零。

126 项 Node 测试、25 项 JVM 检查通过；真实浏览器验证 320/390/1280 像素。APK 结构、DEX/资源对齐与 v2/v3 签名校验通过，沿用原包名、来源及签名，无新增健康权限。未做安卓真机验证，未上传 GitHub Release。详见 [简洁首页验收](../docs/home-simple-2026-10-12/简洁首页验收.md)。

## 0.7.1 首页仪表盘与开练动线

versionCode=26。默认首页突出今日时长、训练次数、力量完成组、步数与运动估算消耗，展示本周计划完成环、七天时长图及当天记录。训练入口集中在右下角，按状态显示开练、再练一次、继续训练或完成保存；选择计时/补记后再推进，草稿与已保存数据保持区分。

122 项 Node 测试、25 项 JVM 检查通过；真实浏览器检查 320/390/1280 像素，固定入口位于底部导航上方，末尾记录操作可达。APK 结构、DEX/资源对齐与 v2/v3 签名校验通过。沿用包名、签名及本地来源，未扩大健康权限；尚未进行安卓真机验证，未上传 GitHub Release。详见 [首页设计与验收](../docs/home-dashboard-2026-10-12/首页设计与验收.md)。

## 0.7.0 今日、计划与记录体验优化

versionCode=25。包含今日活动摘要、并列周计划、实际运动类型与指标、记录搜索筛选、日历当天列表，以及保存反馈、详情编辑返回和运动参数纠错。泳姿修改同步真实名称与估算，距离可修改或清空；整次计时与分项时长保持独立。

沿用包名、本地 HTTPS 来源和既有签名，支持覆盖安装保留数据。网页经 prepare-assets.cjs 打包，浏览器与 Android 导出均保留；没有新增网络权限、原生桥接或健康数据读取范围。

验证：116 项 Node 测试、25 项 JVM 检查通过；真实浏览器检查 320/390/1280 像素；APK 结构、资源与 DEX 对齐、v2/v3 签名校验通过。未进行安卓真机、Google Fit 或 Health Connect 实际同步测试，未上传 GitHub Release。详见 [实施与验收记录](../docs/ux-implementation-2026-10-12/实施与验收记录.md)。历史章节描述对应版本行为。

## 0.6.1 应用更新

入口：设置底部「应用更新 → 检查更新 / 自动更新」，打开原生更新页。支持手动检查、自动检查、下载进度、失败重试、已下载包的安装；默认开启自动检查与不计费 Wi-Fi 自动下载。0.6.3 起每次进程冷启动检查一次，回到前台每 12 小时最多检查一次，失败检查在同一进程内也按该间隔节流；手动检查不受此间隔限制。没有后台定时服务，应用关闭后不会定时检查。自动下载途中断开不计费 Wi-Fi 会停止，重试会重新下载；手动下载可使用当前网络。

自动更新完成下载后，需要点击「安装更新」并在系统安装器确认。首次可能需允许 NextStep 安装应用。没有静默安装、卸载或清空数据；沿用包名、签名和本地 HTTPS 来源，覆盖升级保留已有资料、草稿、训练及步数。请先保存尚未提交的表单内容。

更新请求由原生层通过 HTTPS 发出，WebView 仍只加载本地内容；新增 INTERNET、ACCESS_NETWORK_STATE、REQUEST_INSTALL_PACKAGES 权限。检查只读取发布信息，不发送用户记录。下载校验大小、SHA256、包名、versionCode/versionName、Android 兼容性和当前安装签名；拒绝旧版本、签名不同或损坏的 APK。单个 APK 限 100 MiB，更新信息限 64 KiB，重定向也必须为 HTTPS。安装包保存在应用私有目录，通过只能读取固定 APK 的 ContentProvider 临时交给系统安装器。

默认更新源：`https://github.com/tyrantqiao/nextStep/releases/latest/download/update.json`。使用仓库最新正式 GitHub Release 的版本信息，APK 地址固定到对应版本。自定义源与偏好保存于独立原生 SharedPreferences，升级保留；旧版设置过自定义源的用户可在更新页改回上述地址。0.6.1 已发布至 [GitHub Releases](https://github.com/tyrantqiao/nextStep/releases/tag/v0.6.1)，包含 APK、SHA256 和 update.json。

### 发布新版

先递增 Manifest versionCode/versionName，并同步 build.ps1 的 APK 文件名及校验文件名、README。使用原签名构建并验证。以下命令针对 v0.6.10；发布下一版时同时替换版本号：

```powershell
# 在仓库根目录运行；构建成功后生成 dist/update.json
./android-app/build.ps1 -UpdateBaseUrl 'https://github.com/tyrantqiao/nextStep/releases/download/v0.6.10/'

# 或在已有已校验 APK 上单独生成，可附带 UTF-8 更新说明文件
node android-app/update-manifest.cjs --base-url 'https://github.com/tyrantqiao/nextStep/releases/download/v0.6.10/' --notes-file android-app/release-notes.txt
```

生成器从当前 Manifest 和已构建 APK 读取版本、包名、最低 SDK、大小和 SHA256，要求 APK 与构建校验文件匹配。将输出 APK 上传到 apkUrl 指定的位置，再发布 update.json；不上传 signing/、SDK 或 build/。服务器应正确返回 JSON 与 APK、避免对 update.json 长期缓存。GitHub Releases 也可托管：在最新正式 Release 附加 APK 与 update.json，源地址使用 releases/latest/download/update.json；更新信息中的 apkUrl 应指向该版本的固定 Release 资产地址。先创建草稿 Release，上传 APK、对应 .sha256 和 update.json，检查后再发布为最新正式版。

安装这个版本需要一次手动覆盖安装，之后接入更新源的新版本可直接在应用内下载和安装。真机验证：同版显示最新、有新版时下载并安装；拒绝安装权限或取消安装后可重试；断网、Wi-Fi 变更、错误哈希/签名应失败且保留用户记录。尚未进行 Find X8 Ultra 真机更新验证，GitHub 最新版本信息的公开下载已验证；真机更新仍待验证。

验证命令：

```powershell
node --check nextstep-web/dist/app.js
node --test nextstep-web/tests/journal.test.cjs android-app/tests/update-manifest.test.cjs
./android-app/test-update-policy.ps1
./android-app/build.ps1
```

当前验证：46 项 Node 测试与 19 项 JVM 更新策略检查通过（含 URL、版本、文件大小与哈希篡改）；浏览器以模拟原生桥检查设置入口的 320/390/1280 像素布局。原生下载、签名读取与系统安装需要真机验证；网页模拟不代替安卓测试。


0.5.0 新增 Health Connect 只读步数测试：今日概览显示今日及最近七天每日步数、同步时间和来源包名。点击「连接步数」申请 READ_STEPS 权限；首次页面加载与返回应用时检查权限并读取，支持手动刷新、打开 Health Connect 和数据说明。只在前台读取，不申请心率、睡眠、定位、写入或后台权限。

步数按设备当前本地时区的自然日分别聚合（今天截至读取时刻），由 Health Connect 提供聚合结果。无记录显示 —，与实际 0 步区分；未授权、不可用、超时或读取失败显示相应提示，可重试。0.5.1 起步数保存为独立的每日活动记录，使用 nextstep.activityRecords；同一天刷新更新累计值，不追加重复记录。保存来源及同步时间，长期保留读到的历史日期。暂无数据不写入 0、不抹掉历史；撤销权限后保留本地历史。保存失败保留待保存数据并支持重试；未保存数据不进入历史或导出。训练次数、时长和计划完成统计仍仅计算训练记录。

Find X8 Ultra / ColorOS 16 测试步骤：直接覆盖安装，勿卸载旧版；进入「今日概览」的「每日活动」，连接并允许读取步数。对照 Health Connect 的步数数据检查今日、最近七天和来源；步行后刷新、切换应用后返回；撤销步数授权后返回检查提示。若暂无数据，检查 Health Connect 中是否已有步数，以及来源应用是否启用共享；OPPO 健康本身有步数不保证已共享。

保留既有包名、本地 HTTPS 来源和签名材料用于覆盖升级。验证：42 项业务回归测试、JS 语法检查通过；模拟健康数据在真实浏览器检查 320/390/1280 像素布局；APK 构建、资源校验及 v2/v3 签名校验通过。尚未在 Find X8 Ultra 真机验证权限及健康数据读取。

记录页新增「每日步数记录」，可查看所有已保存日期。浏览器下载及 Android 原生导出统一使用 JSON version=2，保留 profile、records，增加 activityRecords。升级兼容旧训练数据；不提供 JSON 导入。每次仍仅读取最近七天，没有后台同步，超过七天未打开期间更早的缺失日期不会自动补回。

真机补充验证：同步后关闭并重开应用；同一天再次刷新检查只有一条记录；撤销权限检查历史仍可见；导出 JSON 检查 activityRecords 包含日期、步数、来源和同步时间。

实现参考：[HealthConnectManager](https://developer.android.com/reference/android/health/connect/HealthConnectManager)、[Health Connect 接入](https://developer.android.com/health-and-fitness/health-connect/get-started)、[步数读取与聚合](https://developer.android.com/health-and-fitness/health-connect/read-data)。本版通过 API 34+ 原生接口接入，未增加 Gradle 或 AndroidX 依赖。

全新安装不预设个人资料、训练记录或训练计划。首次打开填写身高体重、生活方式、目标和训练偏好，保存后生成规则模板计划。支持逐组记录、续练、记录、设置及 JSON 导出；连续 30 天未使用提醒确认资料。

使用与旧体验版相同的包名和签名，支持覆盖升级。升级保留此前用户录入的数据；卸载会清除本地数据。APK 不包含浏览器试用数据、签名私钥或 SDK。

构建：`./build.ps1`。默认使用项目已有 Android Platform 35、Build-Tools 35 和本机 JDK；路径可通过 JdkPath、BuildToolsPath、PlatformPath 参数修改。构建检查 JavaScript 语法、APK 资源结构、四字节对齐以及 v2/v3 签名，输出 SHA256 校验文件。

将 APK 传到手机点击安装即可。尚未进行真机运行测试。

0.4.0：保存按钮使用明确的深蓝底白字和独立底部操作区；关闭 WebView 自动深色重绘，保持表单颜色一致。

0.4.0：修复本月图表撑开手机页面，统计范围切换改为局部更新；同时治理记录长文本、表单、训练表格和弹窗的窄屏布局。12 项自动检查与 6 种视口验证通过。

0.4.0：训练卡优先展示，新增自由训练和跟计划练入口；实时训练计时及可配置的持久化组间休息倒计时。

## 0.6.2 首页精简

安装包 `dist/NextStep-0.6.2.apk`，versionCode=16，沿用原包名、来源和签名，可覆盖安装。首页七天步数与说明默认折叠，今日缺失时标记最新数据日期。读取逻辑仍包含今日及最近七天，没有新增健康权限或后台同步。已构建并通过 APK 结构、资源对齐和 v2/v3 签名校验；尚未真机验证近期缺失数据的来源。0.6.2 发布资产包含 APK、SHA256 和 update.json，应用通过 GitHub 最新正式版本检查更新。

## 0.6.3 启动检查更新

安装包 `dist/NextStep-0.6.3.apk`，versionCode=17。默认更新源继续绑定当前 Git 远端 tyrantqiao/nextStep 的 GitHub Releases。自动检查开启时，每次进程冷启动检查一次，返回前台仍按 12 小时间隔节流；关闭自动检查后不发起启动检查。发现新版及下载完成分别提示设置中的应用更新入口，离线失败不阻止使用。系统保留进程时再次打开属于返回前台，不算冷启动。沿用原包名、签名和本地来源。

0.6.3 验证：47 项 Node 回归测试、25 项 JVM 更新策略检查通过；APK 已通过资源结构、对齐和 v2/v3 签名校验。生成了对应 update.json，尚未发布 v0.6.3 Release，尚未真机验证启动联网与提示。

## 0.6.4 训练日志图标

安装包 `dist/NextStep-0.6.4.apk`，versionCode=18。采用训练日志、哑铃与完成标记组成的新应用图标，深蓝底配米白及橙色。包含 0.6.3 的冷启动检查更新与新版提示改动；沿用原包名、签名和本地来源，支持保留数据覆盖升级。图标原稿位于 `src/res/drawable-nodpi/ic_training_journal.png`，由内置 ImageGen 生成，设计提示为：训练日志卡片结合哑铃与完成对勾，深蓝、米白与活力橙，无文字。

尚未进行安卓真机图标与覆盖升级验证。

0.6.4 验证：47 项 Node 回归测试、25 项 JVM 更新策略检查通过；APK 已通过资源结构、四字节对齐和 v2/v3 签名校验，资源信息确认启动图标为新训练日志图标。已生成对应 update.json；Git 推送不等于发布 GitHub Release，应用内更新需另行上传发布资产。

## 0.6.5 训练交互修复

安装包 `dist/NextStep-0.6.5.apk`，versionCode=19。修复草稿清理失败后的重复续练与保存、历史编辑覆盖原始计时、无效组输入回退旧值、详情空值显示；增加准备与替换弹窗返回入口，计划日期切换保留焦点，首页显示结束待保存状态。沿用原包名、签名和本地来源，支持覆盖升级保留数据。

验证：55 项 Node 回归测试及 25 项 JVM 更新策略检查通过；APK 已通过资源结构、四字节对齐和 v2/v3 签名校验。已生成 APK、SHA256 和对应 update.json。浏览器工具因环境启动失败未完成本次窄屏及桌面验证，未进行安卓真机验证。此次构建和 Git 推送不包含 GitHub Release 发布；应用内更新需要另行上传发布资产。


## 0.6.6 完整训练与项目搜索

安装包 `dist/NextStep-0.6.6.apk`，versionCode=20。新增一次完整训练计时，力量、次数动作与跑步、游泳等运动加入同一份草稿，统一结束保存为一次训练；支持续练，分项运动时长不重复加到总时长。项目选择支持名称、部位、器械搜索、分类筛选和最近使用优先。保留自定义动作及旧数据，历史编辑支持混合训练的运动明细。

验证：69 项 Node 测试、25 项 JVM 更新策略检查通过；APK 结构、资源及 DEX 对齐、v2/v3 签名校验通过，签名证书与 0.6.5 一致。核对包内完整训练、搜索及 Android 原生导出代码。网页流程已在真实 Edge 的 320、390、1280 像素视口验证；未进行安卓真机测试。

已生成 APK、SHA256、带更新说明的 update.json，并打包 `dist/NextStep-0.6.6-release.zip`。已发布 [v0.6.6 GitHub Release](https://github.com/tyrantqiao/nextStep/releases/tag/v0.6.6) 为最新正式版；四份上传资产哈希与大小一致，公开 latest/update.json 与 APK 下载校验通过，应用内更新源可获取本版。

## 0.6.7 播放器式训练界面

安装包 `dist/NextStep-0.6.7.apk`，versionCode=21。训练主界面聚焦当前动作、组进度、重量/次数与完成本组，添加项目、替换和纠错收进「更多」。支持暂停与继续，暂停后锁定组操作并冻结休息倒计时，暂停状态与剩余时间随草稿保存。暂停画面长按 1.2 秒结束，提前松开取消；支持键盘长按。总时长仍包含暂停、休息和离开时间。

验证：72 项 Node 测试与 25 项 JVM 更新策略检查通过；APK 结构、资源及 DEX 对齐、v2/v3 签名校验通过，签名与 0.6.6 相同。真实 Edge 已检查 320/390/1280 像素的布局及暂停、刷新续练、长按结束和保存。沿用原包名与本地来源，支持覆盖升级；尚未进行安卓真机验证。

发布资产为 APK、SHA256、带更新说明的 update.json 和 release.zip，供 [v0.6.7 GitHub Release](https://github.com/tyrantqiao/nextStep/releases/tag/v0.6.7) 使用；应用更新源继续使用最新正式 Release 的 update.json。

## 0.6.8 训练工具与触控修复

安装包 `dist/NextStep-0.6.8.apk`，versionCode=22。训练「更多」改为最多四个适用入口的目录：添加项目、替换当前动作、修改上一组、训练设置。子页返回上一层，添加、替换或纠错成功后回到训练；保留暂停和休息状态。放弃草稿和撤销组完成采用独立确认，休息设置单独展示保存反馈。暂停中撤销组完成会清除已失效的冻结休息。

修复 Android 字体导入 URL 中分号造成 CSS 截断、暂停/继续按钮空白的问题。长按结束时手指滑出按钮立即取消；成功后的松手点击不再误关反馈弹窗。

验证：82 项 Node 测试和 25 项 JVM 更新策略检查通过；APK 结构、资源及 DEX 对齐、v2/v3 签名校验通过，证书与 0.6.7 相同。真实 Edge 安卓触控走查添加、替换、修改、确认/取消及结束保存，320/390/1280 像素无横向溢出；打包资源与走查资源一致。沿用原包名、本地来源和签名，支持覆盖安装保留数据。尚未进行安卓真机验证。

发布资产为 APK、SHA256、带说明的 update.json 和 release.zip；Release：[v0.6.8](https://github.com/tyrantqiao/nextStep/releases/tag/v0.6.8)。应用内更新继续使用最新正式 Release 的 update.json。整体动线见 [训练交互动线](../nextstep-web/TRAINING_FLOW.md)。

## OPPO / ColorOS 接入调查

网页每日活动入口已移至记录页；已发布 0.6.8 APK 尚未包含此次移动。手机系统步数、穿戴接口及独立计步的限制见 [步数接入调查](STEPS_INTEGRATION.md)。目前仍使用 Health Connect，未实现 OPPO 直连或自动备用切换。

## 0.6.9 Google Fit 步数共享

记录页新增 Google Fit 同步引导与原生打开应用入口。Google Fit → 个人资料 → 设置 → 开启「将 Fit 与 Health Connect 同步」，允许 Fit 写入步数、NextStep 读取步数，再返回刷新。最近七天数据继续使用 Health Connect 聚合，按来源优先级避免重复计步；本次结果确实包含 Fit 包名时才显示已获取，历史与导出保留原始来源。未发现来源不代表未安装或未授权。

仅同步已共享的步数，不访问 Google 账号云端、不读取心率或睡眠、不补未共享历史。旧 Fit API 不作为新依赖。打开应用仅允许固定 Google Fit 包名，未安装显示提示。沿用包名、本地来源和签名，versionCode=23。尚未进行 Google Fit / ColorOS 真机同步验证。

参考：[Google Fit 共享设置](https://support.google.com/fit/faq/6108483?hl=en-GB)、[官方 API 迁移](https://developer.android.com/health-and-fitness/health-connect/migration/fit)。

0.6.9 验证：83 项 Node 回归、25 项 JVM 更新策略检查、JavaScript 语法及差异格式检查通过；APK 已构建并通过结构、资源对齐及 v2/v3 签名校验。安装包为 android-app/dist/NextStep-0.6.9.apk，包含首页每日活动移至记录页及 Google Fit 同步入口。浏览器工具启动失败，未完成窄屏与桌面布局验证；未进行 Android / Google Fit 真机同步测试。未发布至 GitHub。

## 0.6.10 训练选择与动作示意

versionCode=24。今日与计划合并、记录分层、频次及训练时长自行输入；自由训练按部位和器械选择，60个力量动作与15个运动配有简化循环示意，支持自定义动作。选择后默认展示示意与锁定动作信息，训练和组间休息继续显示；本版包含0.6.9的Google Fit入口及共享引导。沿用包名、本地来源和签名。

验证：104项Node测试、25项JVM更新策略检查及语法检查通过；真实Edge完成320/390/1280像素27项最新流程检查。APK结构、DEX及资源对齐、v2/v3签名通过。产物为dist/NextStep-0.6.10.apk、SHA256、update.json及NextStep-0.6.10-release.zip。未进行Android或Google Fit真机测试；本次生成发布包，尚未上传GitHub Release。

## ????????2026-12-28?

`dist/NextStep-0.9.1-button-alignment-test.apk` ?????????????? 0.9.1 / versionCode 40 ??????????? PowerShell ???APK ??????? ZIP ???v2/v3 ???????????????

## 0.9.2 ?????????

??? NextStep-0.9.2.apk?versionCode 41??[????](../docs/releases/0.9.2.md)?
