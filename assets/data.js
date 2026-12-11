/*
 * UV-K10 Pro 资源清单
 * ------------------------------------------------------------------
 * 加新条目：在 items 里追加一个对象，然后提交 PR。
 *
 *   id      唯一字符串，随便起，只要不重复
 *   cat     分类 id，见下方 categories
 *   url     外链；中英文不同站点时写 { zh, en }，否则直接写字符串
 *   title   { zh, en }
 *   author  作者 / 维护者，显示在标题后面
 *   updated 最后更新日期 YYYY-MM-DD，显示在卡片顶部
 *   desc    { zh, en }，建议一到两句话
 *   models  支持机型，显示成小标签
 *   status  official | stable | experimental | wip
 *
 * 分类顺序 = 页面顺序；同一分类内按数组顺序显示，稳定的放前面。
 */
window.K10_DATA = {
  categories: [
    { id: "official", zh: "官方资源", en: "Official" },
    { id: "firmware", zh: "固件", en: "Firmware" },
    { id: "tools",    zh: "写频与刷机", en: "Programming & Flashing" },
    { id: "font",     zh: "中文字库", en: "CJK Fonts" },
    { id: "hardware", zh: "硬件与资料", en: "Hardware & Docs" },
    { id: "mobile",   zh: "移动端", en: "Mobile Apps" }
  ],

  items: [
    /* ---------------- 官方资源 ---------------- */
    {
      id: "qsfj-product",
      cat: "official",
      url: {
        zh: "https://qsfj.com/products/11145",
        en: "https://en.qsfj.com/products/11145"
      },
      title: { zh: "泉盛官网 UV-K10 产品页", en: "Quansheng UV-K10 product page" },
      author: "Quansheng",
      updated: "2026-11-25",
      desc: {
        zh: "官方产品页：整机规格、功能与配件说明，刷机前可以先核对出厂配置。",
        en: "Official product page with specs, features and accessories, useful for checking the factory configuration before flashing."
      },
      models: ["K10 Pro"],
      status: "official"
    },
    {
      id: "qsfj-downloads",
      cat: "official",
      url: {
        zh: "https://qsfj.com/support/downloads/11145",
        en: "https://en.qsfj.com/support/downloads/11145"
      },
      title: { zh: "泉盛官方下载中心", en: "Quansheng download center" },
      author: "Quansheng",
      updated: "2026-11-25",
      desc: {
        zh: "UV-K10 Pro 专属下载页：中英文说明书、核准证、中英文固件、写频软件（CPS 1.2.0-12）和安卓蓝牙 App（1.1.0-68）。",
        en: "Per-product download page: Chinese and English manuals, the type-approval certificate, Chinese and English firmware, the CPS (1.2.0-12) and the Android Bluetooth app (1.1.0-68)."
      },
      models: ["K10 Pro"],
      status: "official"
    },

    /* ---------------- 固件 ---------------- */
    {
      id: "ijv-v6",
      cat: "firmware",
      url: "https://www.ijvradio.com/manual/v6/en/inizio.html",
      title: { zh: "IJV V6 固件", en: "IJV V6 firmware" },
      author: "IJV Radio",
      updated: "2026-12-06",
      desc: {
        zh: "模块化第三方固件：基础功能加按需装载的模块（APRS、SMS、CW、FastScan 等），用 RadioManager 6 刷写，K10 系列只走 USB-C。",
        en: "Modular third-party firmware: a base plus loadable modules (APRS, SMS, CW, FastScan and more), flashed with RadioManager 6. K10 models use the USB-C cable only."
      },
      models: ["K10 Pro", "K10", "K1", "K5v3"],
      status: "stable"
    },
    {
      id: "tonto",
      cat: "firmware",
      url: "https://github.com/iittu/TonTo-uvk10pro",
      title: { zh: "通透 TonTo 固件", en: "TonTo firmware" },
      author: "iittu",
      updated: "2026-12-11",
      desc: {
        zh: "基于 F4HWN Fusion v7.0 与 f0c 板级移植的双语固件，带 Si4732 短波、内置 APRS、GPS 状态页和 RGB 背光；配套网页工作台可选 App 并一键刷写。v1.0.1 已发布，基础收发经实机验证。",
        en: "Bilingual firmware built on F4HWN Fusion v7.0 and f0c's K10 board port, with Si4732 shortwave, built-in APRS, GPS pages and RGB backlight. A companion web workbench picks apps and installs everything. v1.0.1 is out; basic RX/TX is hardware-verified."
      },
      models: ["K10 Pro"],
      status: "experimental"
    },
    {
      id: "guanzi008-firmware",
      cat: "firmware",
      url: "https://github.com/guanzi008/uv-k10pro-firmware",
      title: { zh: "UV-K10 Pro 实验固件", en: "UV-K10 Pro experimental firmware" },
      author: "guanzi008",
      updated: "2026-12-01",
      desc: {
        zh: "独立重写的 PY32F071 固件，含 v7 应用：999 信道、BK4829 频谱、Si4732/BK1080 双板型、GNSS 多普勒、CW/FT8 解码、APRS 与 USB 写频，附带逆向工具链。",
        en: "Independently written PY32F071 firmware with a v7 application: 999 channels, BK4829 spectrum, Si4732/BK1080 boards, GNSS Doppler, CW/FT8 decoding, APRS and USB programming, plus reverse-engineering tooling."
      },
      models: ["K10 Pro"],
      status: "experimental"
    },
    {
      id: "f0c-custom",
      cat: "firmware",
      url: "https://github.com/f0c/uv-k10-pro-firmware-custom",
      title: { zh: "F4HWN v7.0 移植", en: "F4HWN v7.0 port" },
      author: "f0c",
      updated: "2026-12-05",
      desc: {
        zh: "把 armel 的 F4HWN v7.0 移植到 K10 Pro：GNSS、Si4732 短波、APRS 悬浮应用、BLE、多启动槽。只提供源码，作者尚未上机实测。",
        en: "Port of armel's F4HWN v7.0 to the K10 Pro: GNSS, Si4732 shortwave, APRS overlay apps, BLE and multiboot slots. Source only; not yet tested on a radio by the author."
      },
      models: ["K10 Pro"],
      status: "experimental"
    },
    {
      id: "n7six-apex",
      cat: "firmware",
      url: "https://github.com/N7SIX/UV-K10-Pro_Series_ApeX-Edition_v7.6.0",
      title: { zh: "N7SIX ApeXLabs 固件", en: "N7SIX ApeXLabs firmware" },
      author: "N7SIX",
      updated: "2026-12-09",
      desc: {
        zh: "F4HWN v7.0 的另一个 K10 Pro 移植，保持上游「主固件加外置 flash 应用」的结构，带 46 个 overlay、5 个多启动槽、APRS、GNSS 与 Si4732 短波。仅提供源码，尚未上机实测。",
        en: "Another F4HWN v7.0 port for the K10 Pro, keeping upstream's main-firmware-plus-external-flash-apps design with 46 overlay slots, five multiboot slots, APRS, GNSS and Si4732 shortwave. Source only; not yet tested on a radio."
      },
      models: ["K10 Pro"],
      status: "experimental"
    },
    {
      id: "gb18030-patch",
      cat: "firmware",
      url: "https://github.com/silenty4ng/uv-k10pro-gb18030-firmware",
      title: { zh: "GB18030 中文字库补丁", en: "GB18030 CJK font patch" },
      author: "silenty4ng",
      updated: "2026-12-06",
      desc: {
        zh: "给原厂 CHI 8.01.49 打三个补丁点，让文本绘制支持 GB18030 L1 的双字节与四字节码位，字库烧到 0x0D7000。",
        en: "Three patch points on stock CHI 8.01.49 so text rendering accepts GB18030 L1 double- and four-byte code points; the font image goes to 0x0D7000."
      },
      models: ["K10 Pro"],
      status: "experimental"
    },
    {
      id: "kern",
      cat: "firmware",
      url: "https://github.com/qshosfw/kern",
      title: { zh: "Kern 微内核平台", en: "Kern microkernel platform" },
      author: "qshosfw",
      updated: "2026-12-07",
      desc: {
        zh: "Rust 零堆 no_std 微内核加外置应用运行时，覆盖 K1、K5v3 与 K10 Pro；K10 Pro 目前仍是实验目标。",
        en: "A zero-heap no_std Rust microkernel with an external app runtime for K1, K5v3 and K10 Pro; the K10 Pro target is still experimental."
      },
      models: ["K10 Pro", "K1", "K5v3"],
      status: "experimental"
    },

    /* ---------------- 写频与刷机 ---------------- */
    {
      id: "chirp-driver",
      cat: "tools",
      url: "https://github.com/jdenoy/chirp-uvk10pro",
      title: { zh: "CHIRP UV-K10 Pro 驱动", en: "CHIRP driver for UV-K10 Pro" },
      author: "jdenoy / F4WAT",
      updated: "2026-11-30",
      desc: {
        zh: "CHIRP 加载模块：999 个信道、14 个 VFO、完整设置树；增量写入并逐块回读校验，不碰校准区与隐藏参数。",
        en: "CHIRP loadable module: 999 channels, 14 VFOs and the full settings tree. Uploads are incremental and verified by read-back, never touching calibration or hidden parameters."
      },
      models: ["K10 Pro"],
      status: "stable"
    },
    {
      id: "uv-k10pro-web",
      cat: "tools",
      url: "https://github.com/guanzi008/uv-k10pro-web",
      title: { zh: "网页写频工作台", en: "Browser programming workbench" },
      author: "guanzi008",
      updated: "2026-11-29",
      desc: {
        zh: "浏览器里完成信道、广播存台、设置与字库备份，支持 Web Serial 与 BLE，带写入预览和本地恢复快照，有在线版可直接用。",
        en: "Edit channels, broadcast presets, settings and font backups in the browser over Web Serial or BLE, with write previews and local recovery snapshots. An online build is available."
      },
      models: ["K10 Pro"],
      status: "stable"
    },
    {
      id: "uvweb",
      cat: "tools",
      url: "https://github.com/silenty4ng/uvweb",
      title: { zh: "UV-K10 Pro Web CPS", en: "UV-K10 Pro Web CPS" },
      author: "silenty4ng",
      updated: "2026-12-10",
      desc: {
        zh: "Vue 3 + TDesign 的网页写频工具，蓝牙与串口双模式，另带中继查询、APRS 消息、浏览器定位同步和分享码。",
        en: "Vue 3 + TDesign web CPS with Bluetooth and serial modes, plus repeater lookup, APRS messaging, browser location sync and share codes."
      },
      models: ["K10 Pro"],
      status: "stable"
    },
    {
      id: "web-flasher",
      cat: "tools",
      url: "https://github.com/f0c/uv-k10-pro-flasher",
      title: { zh: "Web Serial 刷机工具", en: "Web Serial flasher" },
      author: "f0c",
      updated: "2026-12-05",
      desc: {
        zh: "专配 F4HWN 移植版：DFU 刷主固件、5 槽多启动、46 个 overlay 应用安装、外置资源同步与只读校准备份，全部在浏览器本地完成。",
        en: "Built for the F4HWN port: DFU main firmware, five multiboot slots, 46 overlay-app slots, external asset sync and read-only calibration backup, all locally in the browser."
      },
      models: ["K10 Pro"],
      status: "experimental"
    },
    {
      id: "n7six-web",
      cat: "tools",
      url: "https://github.com/N7SIX/UV-K10-Pro-Web",
      title: { zh: "K10 Studio 网页工作台（副本）", en: "K10 Studio web workbench (copy)" },
      author: "N7SIX",
      updated: "2026-12-08",
      desc: {
        zh: "guanzi008 网页写频工作台的完整副本，代码与 CHANGELOG 0.2.0 一致，只是换了仓库上传；上游更新请以 guanzi008/uv-k10pro-web 为准。",
        en: "A complete copy of guanzi008's browser workbench, with the same code and CHANGELOG 0.2.0, re-uploaded under another account. Follow guanzi008/uv-k10pro-web for upstream updates."
      },
      models: ["K10 Pro"],
      status: "experimental"
    },
    {
      id: "n7six-flasher",
      cat: "tools",
      url: "https://github.com/N7SIX/UV-K10-Pro-Flasher",
      title: { zh: "N7SIX 网页刷机工具", en: "N7SIX web flasher" },
      author: "N7SIX",
      updated: "2026-12-08",
      desc: {
        zh: "仓库已建但还没有任何文件，作者计划中的刷机工具，内容待补。",
        en: "The repo exists but is still empty; a planned flasher with no files yet."
      },
      models: ["K10 Pro"],
      status: "wip"
    },

    /* ---------------- 中文字库 ---------------- */
    {
      id: "gb18030-font",
      cat: "font",
      url: "https://github.com/silenty4ng/uv-k10pro-gb18030-l1-font",
      title: { zh: "GB18030-2022 L1 点阵字库", en: "GB18030-2022 L1 bitmap font" },
      author: "silenty4ng",
      updated: "2026-12-05",
      desc: {
        zh: "16×16 点阵，覆盖 29,259 个字符，压缩后 765 KB，烧写到 0x0D7000；附构建脚本、校验工具、固件解码器与浏览器 Viewer。",
        en: "16×16 glyphs covering 29,259 characters, 765 KB compressed, flashed at 0x0D7000. Ships build scripts, verifiers, a firmware decoder and a browser viewer."
      },
      models: ["K10 Pro"],
      status: "stable"
    },

    /* ---------------- 硬件与资料 ---------------- */
    {
      id: "teardown",
      cat: "hardware",
      url: "https://github.com/armel/k10pro-teardown",
      title: { zh: "K10 Pro 拆机与逆向", en: "K10 Pro teardown and analysis" },
      author: "armel",
      updated: "2026-12-01",
      desc: {
        zh: "armel 的拆机、器件与固件分析记录，仓库刚建立，内容还在补充。",
        en: "armel's teardown, component and firmware notes. The repo is new and still being filled in."
      },
      models: ["K10 Pro"],
      status: "wip"
    },
    {
      id: "zylka-docs",
      cat: "hardware",
      url: "https://github.com/zylka5/k10Pro",
      title: { zh: "K10 Pro 规格资料集", en: "K10 Pro spec collection" },
      author: "zylka5",
      updated: "2026-11-18",
      desc: {
        zh: "波兰语整理的资料仓库：PHY6236 BLE SoC datasheet、K10-Pro-findings.pdf，以及原厂 ENG 8.02.16 固件。",
        en: "A Polish-language collection: the PHY6236 BLE SoC datasheet, K10-Pro-findings.pdf and the stock ENG 8.02.16 firmware."
      },
      models: ["K10 Pro"],
      status: "stable"
    },

    /* ---------------- 移动端 ---------------- */
    {
      id: "uvk10ble",
      cat: "mobile",
      url: "https://github.com/f0c/uvk10ble",
      title: { zh: "UVK10 BLE（iOS 伴机）", en: "UVK10 BLE (iOS companion)" },
      author: "f0c",
      updated: "2026-11-30",
      desc: {
        zh: "原生 iOS App：蓝牙写频与设置、GPS 与时间同步、APRS 地图与消息、业余卫星多普勒跟踪、只读校准与全片备份。",
        en: "Native iOS app: BLE channel and settings programming, GPS and time sync, APRS map and messaging, amateur-satellite Doppler tracking, read-only calibration and full-flash backup."
      },
      models: ["K10 Pro"],
      status: "stable"
    },
    {
      id: "k10dongle",
      cat: "mobile",
      url: "https://github.com/tatsuya0902/K10Dongle",
      title: { zh: "K10Dongle（iOS 原型）", en: "K10Dongle (iOS prototype)" },
      author: "tatsuya0902",
      updated: "2026-12-07",
      desc: {
        zh: "把 K10 Pro 当数据 dongle 的早期原型：本体负责接收与符号判定，帧通过 BLE 送到 App 保存显示。",
        en: "Early prototype that turns the K10 Pro into a data dongle: the radio demodulates, frames arrive over BLE and the app stores and displays them."
      },
      models: ["K10 Pro"],
      status: "wip"
    }
  ]
};
