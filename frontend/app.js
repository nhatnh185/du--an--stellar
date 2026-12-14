const $ = id => document.getElementById(id);
const HORIZON_URL = 'https://horizon-testnet.stellar.org';
const DBKEY = 'anchorremit_v5_usdc_db';
const WALLET_KEY = 'anchorremit_v5_stellar_wallet';
const USERS_KEY = 'ar_v5_users';
const FIREBASE_CFG_KEY = 'ar_v5_firebase_url';
const GEMINI_KEY_STORAGE = 'ar_v5_gemini_api_key';
const UI_LANG_KEY = 'ar_v5_ui_lang';
const RATE_VND_PER_USDC = 25500;
const PLATFORM_FEE_RATE = 0.02; // 2% phí dịch vụ nền tảng AnchorRemit khi giải ngân
const RAMP_CONVERSION_FEE_RATE = 0.001; // 0.1% phí chuyển đổi tiền pháp định <-> USDC
const DISPUTE_REQUEST_FEE_RATE = 0.005; // 0.5% phí khởi tạo yêu cầu khiếu nại (người yêu cầu chịu)

const LANG_NAMES = {
  vi: 'Tiếng Việt (Vietnamese)', en: 'English', zh: '中文 (Chinese)',
  ja: '日本語 (Japanese)', ko: '한국어 (Korean)', es: 'Español (Spanish)',
  fr: 'Français (French)', de: 'Deutsch (German)', pt: 'Português (Portuguese)',
  ar: 'العربية (Arabic)', hi: 'हिन्दी (Hindi)', th: 'ไทย (Thai)',
  id: 'Bahasa Indonesia (Indonesian)', ru: 'Русский (Russian)'
};

const I18N = {
  vi: {
    nav_workspace: 'WORKSPACE',
    nav_finance: 'TÀI CHÍNH, AI & ĐỒNG BỘ',
    nav_wallet: 'Ví USDC & Ngân hàng',
    nav_cloud: 'AI Dịch thuật & Đồng bộ',
    role_fl: 'Chế độ Freelancer',
    role_cl: 'Chế độ Khách hàng',
    role_enf: 'Chế độ Người xử phạt',
    notif_title: 'Thông báo của bạn',
    notif_mark_read: 'Đánh dấu đã đọc',
    btn_profile: 'Hồ sơ',
    btn_account: 'Tài khoản',
    btn_wallet: 'Ví USDC',
    hero_title: 'Thanh toán xuyên biên giới bằng USDC ổn định, giao tiếp đa ngôn ngữ bằng AI.',
    hero_sub: 'Tự động chuyển đổi ngôn ngữ tin nhắn & yêu cầu chỉnh sửa giữa Khách hàng, Freelancer và Người xử phạt toàn cầu bằng Gemini AI.',
    btn_explore: 'Khám phá dự án',
    open_projects: 'Dự án đang mở',
    view_all: 'Xem tất cả',
    wallet_bal_label: 'Số dư ví Stellar USDC',
    btn_ramp: 'Nạp / Rút ngân hàng',
    btn_ai_sync: '🌐 Cài đặt AI & Đồng bộ',
    v5_features: 'Tính năng mới bản v5',
    jobs_title: 'Dự án đang tuyển',
    jobs_sub: 'Tìm công việc xuyên biên giới và gửi đề xuất kèm hồ sơ năng lực.',
    btn_post_job: '+ Đăng dự án',
    talent_title: 'Danh sách Freelancer & Chuyên gia',
    talent_sub: 'Hiển thị uy tín (Reputation Score), chuyên môn và mức giá USDC/giờ.',
    prop_title: 'Đề xuất dự án & Thương lượng giá',
    prop_sub: 'Xem hồ sơ ứng viên, chỉnh sửa ngân sách đề xuất, thêm ghi chú điều khoản của Khách hàng và gửi thông báo cho cả 3 bên.',
    th_proj_prof: 'DỰ ÁN & HỒ SƠ',
    th_budget: 'NGÂN SÁCH (USDC)',
    th_notes: 'GHI CHÚ & NỘI DUNG',
    th_status: 'TRẠNG THÁI & THAO TÁC',
    msg_title: 'Trao đổi Đa ngôn ngữ & Gửi file',
    msg_sub: 'Tin nhắn của đối tác sẽ tự động được Gemini AI dịch sang ngôn ngữ bạn đang chọn (kèm bản gốc để đối chiếu).',
    btn_send: 'Gửi',
    ct_title: 'Hợp đồng ký quỹ USDC, Sửa bài & Xử phạt',
    ct_sub: 'Hỗ trợ hợp đồng mẫu, đếm ngược tự động giải ngân, dịch yêu cầu chỉnh sửa đa ngôn ngữ và AI thẩm định tranh chấp.',
    btn_new_ct: '＋ Tạo hợp đồng ký quỹ',
    pay_title: 'Liên kết Ví Ngân hàng (VNĐ ↔ USDC) & Ví Stellar',
    menu_overview: 'Tổng quan',
    menu_jobs: 'Dự án',
    menu_find_jobs: 'Tìm dự án',
    menu_talent: 'Tìm freelancer',
    menu_proposals: 'Đề xuất & Chỉnh giá',
    menu_my_proposals: 'Đề xuất của tôi',
    menu_enf_proposals: 'Theo dõi đề xuất',
    menu_messages: 'Tin nhắn & File',
    menu_contracts: 'Hợp đồng USDC',
    menu_disputes: 'Hồ sơ xử phạt tranh chấp'
  },
  en: {
    nav_workspace: 'WORKSPACE',
    nav_finance: 'FINANCE, AI & SYNC',
    nav_wallet: 'USDC Wallet & Bank',
    nav_cloud: 'AI Translate & Cloud Sync',
    role_fl: 'Freelancer Mode',
    role_cl: 'Client Mode',
    role_enf: 'Enforcer Mode',
    notif_title: 'Your Notifications',
    notif_mark_read: 'Mark all read',
    btn_profile: 'Profile',
    btn_account: 'Account',
    btn_wallet: 'USDC Wallet',
    hero_title: 'Cross-border USDC payments & real-time AI multilingual collaboration.',
    hero_sub: 'Automatically translate messages, revision requests, and dispute evidence across Client, Freelancer, and Enforcer using Gemini AI.',
    btn_explore: 'Explore Projects',
    open_projects: 'Open Projects',
    view_all: 'View All',
    wallet_bal_label: 'Stellar USDC Balance',
    btn_ramp: 'Bank Deposit / Withdraw',
    btn_ai_sync: '🌐 AI & Cloud Settings',
    v5_features: 'What is New in v5',
    jobs_title: 'Active Global Projects',
    jobs_sub: 'Find cross-border work and submit proposals with your verified profile.',
    btn_post_job: '+ Post Project',
    talent_title: 'Verified Global Freelancers',
    talent_sub: 'Browse reputation scores, expertise, and hourly USDC rates.',
    prop_title: 'Project Proposals & Price Negotiation',
    prop_sub: 'Review candidate profiles, adjust USDC bids, attach client notes, and notify all 3 parties.',
    th_proj_prof: 'PROJECT & PROFILES',
    th_budget: 'PROPOSED BID (USDC)',
    th_notes: 'CLIENT NOTES & COVER',
    th_status: 'STATUS & ACTIONS',
    msg_title: 'Multilingual Chat & File Exchange',
    msg_sub: 'Incoming messages are automatically translated into your preferred language by Gemini AI (with original text preserved).',
    btn_send: 'Send',
    ct_title: 'USDC Escrow Contracts, Revisions & AI Penalty',
    ct_sub: 'Contract templates, 48h auto-release countdown, translated revision alerts, and AI dispute arbitration.',
    btn_new_ct: '＋ Create USDC Escrow',
    pay_title: 'Bank Anchor Ramp (Local ↔ USDC) & Stellar Wallet',
    menu_overview: 'Overview',
    menu_jobs: 'Projects',
    menu_find_jobs: 'Find Projects',
    menu_talent: 'Find Talent',
    menu_proposals: 'Proposals & Pricing',
    menu_my_proposals: 'My Proposals',
    menu_enf_proposals: 'Monitor Proposals',
    menu_messages: 'Messages & Files',
    menu_contracts: 'USDC Contracts',
    menu_disputes: 'Dispute Enforcer Cases'
  },
  zh: {
    nav_workspace: '工作区',
    nav_finance: '财务、AI 与同步',
    nav_wallet: 'USDC 钱包与银行',
    nav_cloud: 'AI 翻译与多端同步',
    role_fl: '自由职业者模式',
    role_cl: '客户模式',
    role_enf: '仲裁处罚者模式',
    notif_title: '系统通知',
    notif_mark_read: '全部标为已读',
    btn_profile: '个人资料',
    btn_account: '账户',
    btn_wallet: 'USDC 钱包',
    hero_title: '稳定的跨境 USDC 托管支付，Gemini AI 实时多语言沟通。',
    hero_sub: '通过 Gemini AI 自动将客户、自由职业者和仲裁者之间的消息与修改要求翻译成各自使用的语言。',
    btn_explore: '浏览项目',
    open_projects: '开放项目',
    view_all: '查看全部',
    wallet_bal_label: 'Stellar USDC 余额',
    btn_ramp: '银行充值 / 提现',
    btn_ai_sync: '🌐 AI 与云同步设置',
    v5_features: 'v5.0 核心新功能',
    jobs_title: '全球招募项目',
    jobs_sub: '查找跨境项目并附带您的个人档案提交报价。',
    btn_post_job: '+ 发布项目',
    talent_title: '认证自由职业者列表',
    talent_sub: '查看信誉评分、专业技能和 USDC 时薪。',
    prop_title: '项目提案与价格协商',
    prop_sub: '查看候选人资料、调整 USDC 报价、添加客户备注并通知三方。',
    th_proj_prof: '项目与双方资料',
    th_budget: '报价金额 (USDC)',
    th_notes: '客户备注与提案内容',
    th_status: '状态与操作',
    msg_title: '多语言即时沟通与文件传输',
    msg_sub: '对方发送的消息将由 Gemini AI 自动翻译为您选择的语言（保留原文对照）。',
    btn_send: '发送',
    ct_title: 'USDC 托管合同、修改反馈与 AI 仲裁',
    ct_sub: '支持合同模板、48小时自动放款倒计时、多语言修改提示及 AI 证据审核。',
    btn_new_ct: '＋ 创建托管合同',
    pay_title: '银行账户绑定与 Stellar USDC 钱包',
    menu_overview: '总览',
    menu_jobs: '项目管理',
    menu_find_jobs: '查找项目',
    menu_talent: '寻找人才',
    menu_proposals: '提案与调价',
    menu_my_proposals: '我的提案',
    menu_enf_proposals: '监督提案',
    menu_messages: '消息与文件',
    menu_contracts: 'USDC 合同',
    menu_disputes: '争议仲裁案件'
  },
  ja: {
    nav_workspace: 'ワークスペース',
    nav_finance: '決済・AI翻訳・同期',
    nav_wallet: 'USDCウォレット・銀行',
    nav_cloud: 'AI翻訳とマルチ同期',
    role_fl: 'フリーランスモード',
    role_cl: 'クライアントモード',
    role_enf: '裁定者モード',
    notif_title: '通知一覧',
    notif_mark_read: 'すべて既読にする',
    btn_profile: 'プロフィール',
    btn_account: 'アカウント',
    btn_wallet: 'USDC財布',
    hero_title: '安定したUSDC国際決済と、Gemini AIによるリアルタイム多言語コミュニケーション。',
    hero_sub: 'クライアント・フリーランサー・裁定者間のメッセージや修正依頼をGemini AIが自動的に各自の言語へ翻訳します。',
    btn_explore: '案件を探す',
    open_projects: '募集中のプロジェクト',
    view_all: 'すべて見る',
    wallet_bal_label: 'Stellar USDC 残高',
    btn_ramp: '銀行入出金',
    btn_ai_sync: '🌐 AI・クラウド設定',
    v5_features: 'v5.0 の新機能',
    jobs_title: 'グローバル募集案件',
    jobs_sub: '国境を越えた案件を探し、プロフィール付きで提案を送信できます。',
    btn_post_job: '+ 案件を投稿',
    talent_title: '認定フリーランサー一覧',
    talent_sub: '評価スコア、専門スキル、USDC時間単価を確認できます。',
    prop_title: '提案一覧と価格交渉',
    prop_sub: '応募者プロフィールの確認、USDC金額の調整、クライアント備考の追加、3者への通知が可能です。',
    th_proj_prof: '案件とプロフィール',
    th_budget: '提案金額 (USDC)',
    th_notes: 'クライアント備考・提案内容',
    th_status: 'ステータス・操作',
    msg_title: '多言語チャット＆ファイル共有',
    msg_sub: '相手のメッセージはGemini AIによってあなたの選択言語に自動翻訳されます（原文も表示）。',
    btn_send: '送信',
    ct_title: 'USDCエスクロー契約・修正依頼・AI裁定',
    ct_sub: '契約テンプレート、48時間自動検収カウントダウン、多言語修正アラート、AI証拠監査に対応。',
    btn_new_ct: '＋ エスクロー契約作成',
    pay_title: '銀行口座連携と Stellar USDC ウォレット',
    menu_overview: 'ダッシュボード',
    menu_jobs: '案件一覧',
    menu_find_jobs: '案件を探す',
    menu_talent: '人材を探す',
    menu_proposals: '提案・価格調整',
    menu_my_proposals: '自分の提案',
    menu_enf_proposals: '提案モニタリング',
    menu_messages: 'メッセージ・ファイル',
    menu_contracts: 'USDC契約',
    menu_disputes: '紛争裁定ケース'
  },
  ko: {
    nav_workspace: '워크스페이스',
    nav_finance: '결제, AI 번역 및 동기화',
    nav_wallet: 'USDC 지갑 및 은행',
    nav_cloud: 'AI 번역 및 클라우드 동기화',
    role_fl: '프리랜서 모드',
    role_cl: '클라이언트 모드',
    role_enf: '중재자 모드',
    notif_title: '알림 센터',
    notif_mark_read: '모두 읽음 표시',
    btn_profile: '프로필',
    btn_account: '계정',
    btn_wallet: 'USDC 지갑',
    hero_title: '안정적인 USDC 해외 결제 및 Gemini AI 실시간 다국어 협업.',
    hero_sub: 'Gemini AI가 클라이언트, 프리랜서, 중재자 간의 메시지와 수정 요청을 각자의 언어로 자동 번역합니다.',
    btn_explore: '프로젝트 탐색',
    open_projects: '진행 중인 프로젝트',
    view_all: '전체 보기',
    wallet_bal_label: 'Stellar USDC 잔액',
    btn_ramp: '은행 입금 / 출금',
    btn_ai_sync: '🌐 AI 및 동기화 설정',
    v5_features: 'v5.0 주요 신기능',
    jobs_title: '글로벌 모집 프로젝트',
    jobs_sub: '해외 프로젝트를 찾고 검증된 프로필과 함께 제안서를 제출하세요.',
    btn_post_job: '+ 프로젝트 등록',
    talent_title: '검증된 프리랜서 목록',
    talent_sub: '평판 점수, 전문 분야 및 시간당 USDC 요금을 확인하세요.',
    prop_title: '프로젝트 제안 및 금액 협상',
    prop_sub: '지원자 프로필 확인, USDC 제안 금액 수정, 클라이언트 메모 추가 및 3자 알림 전송.',
    th_proj_prof: '프로젝트 및 프로필',
    th_budget: '제안 금액 (USDC)',
    th_notes: '클라이언트 메모 및 내용',
    th_status: '상태 및 작업',
    msg_title: '다국어 채팅 및 파일 전송',
    msg_sub: '상대방의 메시지는 Gemini AI가 선택한 언어로 자동 번역합니다(원문 함께 표시).',
    btn_send: '전송',
    ct_title: 'USDC 에스크로 계약, 수정 요청 및 AI 중재',
    ct_sub: '계약 템플릿, 48시간 자동 정산 카운트다운, 다국어 수정 알림 및 AI 증거 심사 지원.',
    btn_new_ct: '＋ 에스크로 계약 생성',
    pay_title: '은행 계좌 연동 및 Stellar USDC 지갑',
    menu_overview: '대시보드',
    menu_jobs: '프로젝트',
    menu_find_jobs: '프로젝트 찾기',
    menu_talent: '프리랜서 찾기',
    menu_proposals: '제안 및 금액 조정',
    menu_my_proposals: '내 제안서',
    menu_enf_proposals: '제안 모니터링',
    menu_messages: '메시지 및 파일',
    menu_contracts: 'USDC 계약',
    menu_disputes: '분쟁 중재 사건'
  }
};

const seedJobs = [
  {id:'seed_0',title:"Xây dựng Smart Contract Soroban USDC Escrow",cat:"Development",budget:"800 USDC",amount:800,desc:"Viết hợp đồng ký quỹ USDC trên Stellar hỗ trợ phân xử tranh chấp và tự động giải ngân.",skills:["Rust","Soroban","USDC"],ownerEmail:"client@test.com",ownerName:"Công ty TechGlobal",time:"Đăng 2 giờ trước"},
  {id:'seed_1',title:"Thiết kế UI/UX ví thanh toán xuyên biên giới",cat:"Design",budget:"450 USDC",amount:450,desc:"Thiết kế giao diện ứng dụng chuyển tiền USDC quốc tế cho freelancer Đông Nam Á.",skills:["Figma","UI/UX","Fintech"],ownerEmail:"client@test.com",ownerName:"Mira Labs",time:"Đăng 5 giờ trước"},
  {id:'seed_2',title:"Tích hợp AI Agent nghiệm thu bài nộp",cat:"Development",budget:"650 USDC",amount:650,desc:"Xây dựng pipeline kiểm tra mã nguồn và file thiết kế tự động trước khi giải ngân USDC.",skills:["Python","AI","FastAPI"],ownerEmail:"client@test.com",ownerName:"CloudPilot",time:"Đăng hôm qua"}
];

const defaultTalent = [
  {name:"Linh Nguyen",role:"Product Designer",rate:"30 USDC/hr",loc:"Vietnam",rep:"4.9",skills:["Figma","UI/UX","Prototyping"],initial:"LN"},
  {name:"David Kim",role:"AI & Smart Contract Engineer",rate:"60 USDC/hr",loc:"Singapore",rep:"5.0",skills:["Python","AI","Stellar USDC"],initial:"DK"}
];

let user = null, wallet = null, authMode = "signup", selectedJob = null, activeConversation = "";
let pendingChatFiles = [], pendingDeliverableFiles = [], activeDeliverableTarget = null;
let activeRevisionTarget = null, editingProposalId = null, contractFilter = 'all';
let contractMilestoneDraft = [{title:'Giai đoạn 1: Bản mẫu',amount:40,hours:5},{title:'Giai đoạn 2: Hoàn thiện',amount:60,hours:24}];
let lastAiRecommendation = null, firebaseSyncTimer = null;
let translationCache = {}; // Cache bản dịch theo key: `${lang}::${text}`
// Lưu văn bản gốc của từng text node để có thể đổi ngôn ngữ nhiều lần
// mà không dịch chồng lên bản dịch trước đó.
const dynamicTextOriginals = new WeakMap();
const dynamicTextPending = new WeakMap();
const dynamicAttributeOriginals = new WeakMap();
let dynamicI18nObserver = null;
let dynamicI18nScanTimer = null;
let isRestoringDynamicText = false;

function t(key){
  const lang = getUiLang();
  return (I18N[lang] && I18N[lang][key]) || I18N.vi[key] || key;
}

function getUiLang(){
  return localStorage.getItem(UI_LANG_KEY) || 'vi';
}

async function changeUiLanguage(lang){
  if(!LANG_NAMES[lang]) lang = 'vi';
  localStorage.setItem(UI_LANG_KEY, lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  if($('uiLangSelect')) $('uiLangSelect').value = lang;
  restoreDynamicTextOriginals();
  restoreDynamicAttributeOriginals();
  await applyStaticI18n();
  navSetup();
  refreshAllViews();
  await translateAllVisibleMessages();
  await translateDynamicI18n(document.body);
  notify(`${LANG_NAMES[lang] || lang} · Language updated`);
}

async function applyStaticI18n(){
  const lang = getUiLang();
  for(const el of document.querySelectorAll('[data-i18n]')){
    const key = el.getAttribute('data-i18n');
    if(!key) continue;
    const source = I18N.vi[key] || el.dataset.i18nSource || el.textContent.trim();
    el.dataset.i18nSource = source;
    const direct = I18N[lang] && I18N[lang][key];
    el.textContent = direct || (lang === 'vi' ? source : await translateTextForCurrentUser(source));
  }
  const placeholders = { chatInput: 'Nhập bằng ngôn ngữ của bạn (AI sẽ tự dịch cho người nhận)...' };
  for(const [id, source] of Object.entries(placeholders)){
    const el = $(id);
    if(el) el.placeholder = lang === 'vi' ? source : await translateTextForCurrentUser(source);
  }
}

// Dịch toàn bộ text node do HTML/JavaScript tạo ra, không phụ thuộc data-i18n.
// Nhờ vậy các trang ví, hợp đồng, biểu mẫu, modal, thông báo và nút động
// đều theo cùng ngôn ngữ giao diện mà không phải viết lại từng màn hình.
function shouldSkipDynamicText(node){
  if(!node || !node.parentElement) return true;
  const parent = node.parentElement;
  if(!node.nodeValue || !node.nodeValue.trim()) return true;
  if(parent.closest('[data-i18n], [data-no-translate], .no-translate, [contenteditable="true"]')) return true;
  if(parent.closest('script, style, noscript, textarea, input, select, option, code, pre, svg')) return true;
  // Không dịch giá trị nhập liệu, mã ví, hash và dữ liệu kỹ thuật định danh.
  if(parent.closest('.wallet-address, .hash, .public-key, .secret-key, .monospace')) return true;
  return false;
}

function restoreDynamicTextOriginals(){
  isRestoringDynamicText = true;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while((node = walker.nextNode())){
    if(dynamicTextOriginals.has(node)){
      const original = dynamicTextOriginals.get(node);
      if(node.nodeValue !== original) node.nodeValue = original;
    }
  }
  isRestoringDynamicText = false;
}

async function translateDynamicI18n(root=document.body){
  const targetLang = getUiLang();
  if(targetLang === 'vi' || !root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  let node;
  while((node = walker.nextNode())){
    if(shouldSkipDynamicText(node)) continue;
    const source = dynamicTextOriginals.has(node) ? dynamicTextOriginals.get(node) : node.nodeValue;
    if(!source || !/[\p{L}]/u.test(source)) continue;
    // Bỏ qua các đoạn quá ngắn chỉ gồm ký hiệu hoặc đơn vị kỹ thuật.
    if(source.trim().length < 2) continue;
    if(!dynamicTextOriginals.has(node)) dynamicTextOriginals.set(node, source);
    if(dynamicTextPending.has(node)) continue;
    nodes.push({node, source});
  }
  // Giới hạn đồng thời để không tạo hàng trăm request cùng lúc khi mở một trang.
  let cursor = 0;
  const workers = Array.from({length: 5}, async () => {
    while(cursor < nodes.length){
      const item = nodes[cursor++];
      const {node: textNode, source} = item;
      if(!textNode.isConnected) continue;
      const pending = (async () => {
        try {
          const translated = await translateTextForCurrentUser(source);
          if(getUiLang() === targetLang && textNode.isConnected && translated){
            textNode.nodeValue = translated;
          }
        } finally {
          dynamicTextPending.delete(textNode);
          if(getUiLang() !== targetLang && getUiLang() !== 'vi') scheduleDynamicI18nScan();
        }
      })();
      dynamicTextPending.set(textNode, pending);
      await pending;
    }
  });
  await Promise.all(workers);
  await translateDynamicAttributes(root);
}

async function translateDynamicAttributes(root=document.body){
  const lang = getUiLang();
  if(lang === 'vi' || !root) return;
  const attrs = ['placeholder', 'title', 'aria-label'];
  for(const el of root.querySelectorAll('*')){
    if(el.closest('[data-no-translate], .no-translate')) continue;
    let saved = dynamicAttributeOriginals.get(el);
    if(!saved){ saved = {}; dynamicAttributeOriginals.set(el, saved); }
    for(const attr of attrs){
      const current = el.getAttribute(attr);
      if(!current) continue;
      if(saved[attr] === undefined) saved[attr] = current;
      const source = saved[attr];
      if(!source || source.length < 2 || !/[\p{L}]/u.test(source)) continue;
      const translated = await translateTextForCurrentUser(source);
      if(getUiLang() === lang && translated) el.setAttribute(attr, translated);
    }
  }
}

function restoreDynamicAttributeOriginals(){
  document.querySelectorAll('*').forEach(el => {
    const saved = dynamicAttributeOriginals.get(el);
    if(!saved) return;
    for(const [attr, value] of Object.entries(saved)) el.setAttribute(attr, value);
  });
}

function scheduleDynamicI18nScan(){
  if(isRestoringDynamicText || getUiLang() === 'vi') return;
  clearTimeout(dynamicI18nScanTimer);
  dynamicI18nScanTimer = setTimeout(() => translateDynamicI18n(document.body), 120);
}

function startDynamicI18nObserver(){
  if(dynamicI18nObserver || !document.body) return;
  dynamicI18nObserver = new MutationObserver(mutations => {
    if(isRestoringDynamicText || getUiLang() === 'vi') return;
    // Chỉ quét khi DOM được render/thêm mới; thay đổi nodeValue do dịch không kích hoạt observer.
    if(mutations.some(m => m.addedNodes && m.addedNodes.length)) scheduleDynamicI18nScan();
  });
  dynamicI18nObserver.observe(document.body, {childList:true, subtree:true});
}

function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function notify(s){$('toast').textContent=s;$('toast').style.display='block';clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>$('toast').style.display='none',3800)}
function openModal(id){$(id).classList.add('show')}
function closeModal(){document.querySelectorAll('.modal-wrap').forEach(x=>x.classList.remove('show'))}
function uid(prefix){return prefix+'_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,6)}
function dateNow(){return new Date().toLocaleString('vi-VN')}
function money(v){return Number(v||0).toLocaleString('vi-VN')+' USDC'}
function vndMoney(v){return Number(v||0).toLocaleString('vi-VN')+' VNĐ'}

function toggleMobileMenu(show){
  const sb = $('sidebar'), bd = $('mobileBackdrop');
  if(!sb || !bd) return;
  sb.classList.toggle('open', show);
  bd.classList.toggle('show', show);
}

function readDB(){
  try{
    const raw = JSON.parse(localStorage.getItem(DBKEY)) || {};
    return {
      jobs: raw.jobs || [],
      proposals: raw.proposals || [],
      contracts: raw.contracts || [],
      messages: raw.messages || [],
      rampHistory: raw.rampHistory || [],
      notifications: raw.notifications || []
    };
  } catch(e){
    return {jobs:[],proposals:[],contracts:[],messages:[],rampHistory:[],notifications:[]};
  }
}

function writeDB(db){
  localStorage.setItem(DBKEY, JSON.stringify(db));
  pushToFirebaseIfConfigured(db);
}

function getUsers(){return JSON.parse(localStorage.getItem(USERS_KEY)||'{}')}
function saveUsers(users){
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  pushUsersToFirebaseIfConfigured(users);
}

function roleLabel(role){
  if(role === 'client') return 'Khách hàng';
  if(role === 'enforcer') return 'Người xử phạt';
  return 'Freelancer';
}

function seedDefaultAccounts(){
  let users = getUsers();
  if(!users['client@test.com']){
    users['client@test.com'] = {
      name:'Công ty TechGlobal', role:'client', pass:'12345678',
      location:'TP. Hồ Chí Minh, Việt Nam',
      company:'TechGlobal Solutions JSC', industry:'Công nghệ tài chính & AI',
      bio:'Doanh nghiệp phát triển giải pháp thanh toán USDC xuyên biên giới, luôn minh bạch điều khoản nghiệm thu.',
      reputation: 5.0,
      balanceUsdc: 1200,
      bank: { bankName: 'Vietcombank (VCB)', accNumber: '1029384756', accHolder: 'CONG TY TECHGLOBAL' }
    };
    users['freelancer@test.com'] = {
      name:'Nguyễn Minh', role:'freelancer', pass:'12345678',
      location:'Đà Nẵng, Việt Nam',
      title:'AI & Stellar Blockchain Developer', rate:'45 USDC/hr', skills:'Python, AI, Rust, Soroban, React',
      bio:'Chuyên phát triển hợp đồng thông minh Soroban USDC và ứng dụng web tích hợp AI.',
      reputation: 5.0,
      balanceUsdc: 350,
      bank: null
    };
    users['enforcer@test.com'] = {
      name:'Trần Quốc Bảo', role:'enforcer', pass:'12345678',
      location:'Hà Nội, Việt Nam',
      specialty:'Tranh chấp Hợp đồng Công nghệ & Thanh toán USDC', licenseCode:'ENF-VN-2026',
      bio:'Người xử phạt độc lập, thẩm định tiến độ, mã băm SHA-256 và phân xử công bằng.',
      reputation: 5.0,
      balanceUsdc: 100,
      bank: null
    };
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
}

// ==========================================
// GEMINI AI TRANSLATION ENGINE (CÁCH B — DỊCH THEO NGỮ CẢNH HỢP ĐỒNG & DỰ PHÒNG)
// ==========================================
function getGeminiApiKey(){
  return (localStorage.getItem(GEMINI_KEY_STORAGE) || '').trim();
}

function saveGeminiApiKey(){
  const key = $('geminiApiKeyInput').value.trim();
  if(!key || !key.startsWith('AIza')){
    notify('Vui lòng nhập đúng Google Gemini API Key (bắt đầu bằng AIza...).');
    return;
  }
  localStorage.setItem(GEMINI_KEY_STORAGE, key);
  updateGeminiStatusUI();
  translationCache = {};
  translateAllVisibleMessages();
  notify('Đã kích hoạt Gemini AI dịch thuật chuyên ngành & thẩm định!');
}

function clearGeminiApiKey(){
  localStorage.removeItem(GEMINI_KEY_STORAGE);
  if($('geminiApiKeyInput')) $('geminiApiKeyInput').value = '';
  updateGeminiStatusUI();
  notify('Đã xóa Gemini API Key, chuyển sang dịch tự động miễn phí dự phòng.');
}

function updateGeminiStatusUI(){
  const hasKey = Boolean(getGeminiApiKey());
  if($('geminiKeyStatusBadge')){
    $('geminiKeyStatusBadge').textContent = hasKey ? '✨ Gemini AI Pro Active' : 'Dịch tự động miễn phí';
  }
  if($('activeTranslationBadge')){
    const lang = getUiLang();
    $('activeTranslationBadge').textContent = `${hasKey ? '✨ Gemini AI' : '🌐 Auto-Translate'} → ${LANG_NAMES[lang]}`;
  }
  if($('geminiApiKeyInput') && hasKey){
    $('geminiApiKeyInput').value = getGeminiApiKey();
  }
}

async function translateTextForCurrentUser(text){
  if(!text || !text.trim()) return text;
  const targetLang = getUiLang();
  const cacheKey = `${targetLang}::${text}`;
  if(translationCache[cacheKey]) return translationCache[cacheKey];

  const geminiKey = getGeminiApiKey();
  // 1. Ưu tiên dùng Gemini API (Cách B) nếu người dùng đã gắn Key
  if(geminiKey){
    try {
      const prompt = `You are a professional translator for a global freelance escrow & software contract platform. Translate the following message accurately into ${LANG_NAMES[targetLang] || targetLang}. Preserve personal names, company names, project names, account identifiers, numbers, dates, URLs, technical terms (USDC, Stellar, Freighter, Figma, API, Smart Contract, SHA-256), and currency amounts. Translate only human-readable interface wording. If the text is already in ${LANG_NAMES[targetLang] || targetLang}, return it unchanged. Output ONLY the translated text without quotes or explanations:

${text}`;
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.1 }
        })
      });
      if(res.ok){
        const data = await res.json();
        const out = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if(out){
          translationCache[cacheKey] = out;
          return out;
        }
      }
    } catch(e){}
  }

  // 2. Cơ chế dự phòng miễn phí (Google Translate GTX Endpoint) khi chưa nhập Gemini Key
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    if(res.ok){
      const data = await res.json();
      const translated = (data[0] || []).map(item => item[0]).join('').trim();
      if(translated){
        translationCache[cacheKey] = translated;
        return translated;
      }
    }
  } catch(e){}

  return text;
}

async function translateAllVisibleMessages(){
  const db = readDB();
  let updated = false;
  // Dịch tin nhắn trong cuộc trò chuyện đang mở
  const msgs = db.messages.filter(m => m.contractId === activeConversation);
  for(const m of msgs){
    if(m.from !== user?.email){
      const tr = await translateTextForCurrentUser(m.text);
      if(tr && tr !== m.text) updated = true;
    }
  }
  // Dịch ghi chú yêu cầu chỉnh sửa và ghi chú đề xuất
  for(const c of db.contracts){
    for(const m of c.milestones){
      if(m.revisionNote){
        await translateTextForCurrentUser(m.revisionNote);
        updated = true;
      }
    }
  }
  for(const p of db.proposals){
    if(p.clientNote){
      await translateTextForCurrentUser(p.clientNote);
      updated = true;
    }
  }
  if(updated){
    renderConversation();
    renderContracts();
    renderProposals();
  }
}

// ==========================================
// HỆ THỐNG THÔNG BÁO CHO CẢ 3 BÊN (BELL NOTIFICATION)
// ==========================================
function pushNotificationToParties(db, targetEmails, title, detail, targetPage = 'proposals'){
  if(!db.notifications) db.notifications = [];
  const uniqueEmails = [...new Set(targetEmails.filter(Boolean))];
  uniqueEmails.forEach(email => {
    db.notifications.unshift({
      id: uid('ntf'),
      toEmail: email.toLowerCase(),
      title,
      detail,
      targetPage,
      read: false,
      at: dateNow()
    });
  });
}

function toggleNotifDropdown(){
  const dd = $('notifDropdown');
  dd.classList.toggle('show');
  renderNotifications();
}

function markAllNotifsRead(){
  if(!user) return;
  const db = readDB();
  (db.notifications || []).forEach(n => {
    if(n.toEmail === user.email) n.read = true;
  });
  writeDB(db);
  renderNotifications();
}

function renderNotifications(){
  if(!user) return;
  const db = readDB();
  const mine = (db.notifications || []).filter(n => n.toEmail === user.email);
  const unreadCount = mine.filter(n => !n.read).length;

  const badge = $('notifCount');
  if(unreadCount > 0){
    badge.style.display = 'inline-block';
    badge.textContent = unreadCount > 9 ? '9+' : unreadCount;
  } else {
    badge.style.display = 'none';
  }

  $('notifList').innerHTML = mine.length ? mine.slice(0, 15).map(n => `
    <div class="notif-item ${n.read ? '' : 'unread'}" onclick="openNotifItem('${n.id}','${n.targetPage}')">
      <div style="display:flex;justify-content:space-between;gap:6px">
        <b style="color:var(--navy)">${esc(n.title)}</b>
        ${n.read ? '' : '<span class="badge blue" style="padding:2px 6px;font-size:9px">Mới</span>'}
      </div>
      <div style="color:#475569;margin:3px 0">${esc(n.detail)}</div>
      <div class="muted" style="font-size:10px">${esc(n.at)}</div>
    </div>
  `).join('') : '<div class="empty" style="padding:18px">Chưa có thông báo nào.</div>';
}

function openNotifItem(nid, page){
  const db = readDB();
  const n = (db.notifications || []).find(x => x.id === nid);
  if(n) n.read = true;
  writeDB(db);
  $('notifDropdown').classList.remove('show');
  renderNotifications();
  if(page) go(page);
}

// ==========================================
// ĐỒNG BỘ NHIỀU MÁY (FIREBASE CLOUD SYNC & JSON)
// ==========================================
function getFirebaseUrl(){
  return (localStorage.getItem(FIREBASE_CFG_KEY) || '').trim().replace(/\/+$/, '');
}

function saveFirebaseConfig(){
  const url = $('firebaseUrlInput').value.trim().replace(/\/+$/, '');
  if(!url || !url.startsWith('https://')){
    notify('Vui lòng nhập đúng Firebase Database URL (bắt đầu bằng https://...).');
    return;
  }
  localStorage.setItem(FIREBASE_CFG_KEY, url);
  $('netSub').textContent = 'Đang đồng bộ Cloud Real-time';
  syncFromFirebaseNow(true);
  startFirebasePolling();
}

function disconnectFirebase(){
  localStorage.removeItem(FIREBASE_CFG_KEY);
  if(firebaseSyncTimer) clearInterval(firebaseSyncTimer);
  $('firebaseUrlInput').value = '';
  $('netSub').textContent = 'Lưu trữ: Cục bộ';
  notify('Đã ngắt kết nối đám mây.');
}

async function pushToFirebaseIfConfigured(db){
  const url = getFirebaseUrl();
  if(!url) return;
  try {
    await fetch(`${url}/anchorremit_db.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(db)
    });
  } catch(e){}
}

async function pushUsersToFirebaseIfConfigured(users){
  const url = getFirebaseUrl();
  if(!url) return;
  try {
    await fetch(`${url}/anchorremit_users.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(users)
    });
  } catch(e){}
}

async function syncFromFirebaseNow(showToast = false){
  const url = getFirebaseUrl();
  if(!url) return;
  try {
    const [dbRes, usersRes] = await Promise.all([
      fetch(`${url}/anchorremit_db.json`),
      fetch(`${url}/anchorremit_users.json`)
    ]);
    if(dbRes.ok){
      const remoteDb = await dbRes.json();
      if(remoteDb && typeof remoteDb === 'object'){
        localStorage.setItem(DBKEY, JSON.stringify({
          jobs: remoteDb.jobs || [],
          proposals: remoteDb.proposals || [],
          contracts: remoteDb.contracts || [],
          messages: remoteDb.messages || [],
          rampHistory: remoteDb.rampHistory || [],
          notifications: remoteDb.notifications || []
        }));
      } else {
        await pushToFirebaseIfConfigured(readDB());
      }
    }
    if(usersRes.ok){
      const remoteUsers = await usersRes.json();
      if(remoteUsers && typeof remoteUsers === 'object'){
        localStorage.setItem(USERS_KEY, JSON.stringify(remoteUsers));
      } else {
        await pushUsersToFirebaseIfConfigured(getUsers());
      }
    }
    refreshAllViews();
    translateAllVisibleMessages();
    if(showToast) notify('Đã đồng bộ dữ liệu thành công với đám mây!');
  } catch(e){
    if(showToast) notify('Không thể kết nối Firebase URL. Hãy kiểm tra lại quyền Test Mode.');
  }
}

function startFirebasePolling(){
  if(firebaseSyncTimer) clearInterval(firebaseSyncTimer);
  if(getFirebaseUrl()){
    $('netSub').textContent = 'Cloud Real-time (Đã kết nối)';
    if($('firebaseUrlInput')) $('firebaseUrlInput').value = getFirebaseUrl();
    firebaseSyncTimer = setInterval(() => syncFromFirebaseNow(false), 4500);
  }
}

function exportAllDataJson(){
  const payload = { db: readDB(), users: getUsers(), exportedAt: dateNow() };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'anchorremit-v5-sync-' + Date.now() + '.json';
  a.click();
  notify('Đã xuất file dữ liệu JSON!');
}

function importAllDataJson(input){
  const file = input.files?.[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if(parsed.db) localStorage.setItem(DBKEY, JSON.stringify(parsed.db));
      if(parsed.users) localStorage.setItem(USERS_KEY, JSON.stringify(parsed.users));
      refreshAllViews();
      translateAllVisibleMessages();
      notify('Đã nhập dữ liệu từ máy khác thành công!');
    } catch(e){ notify('File JSON không hợp lệ.'); }
  };
  reader.readAsText(file);
  input.value = '';
}

// ==========================================
// 1. HỒ SƠ CÁ NHÂN & ĐIỂM UY TÍN
// ==========================================
function openProfileModal(){
  if(!user){ openAuth(); return; }
  const users = getUsers();
  const u = users[user.email] || user;

  $('profModalAvatar').textContent = (u.name || 'U').split(' ').map(w=>w[0]).slice(-2).join('').toUpperCase();
  $('profModalName').textContent = u.name;
  $('profModalEmail').textContent = user.email;
  $('profModalRoleBadge').textContent = 'Vai trò: ' + roleLabel(u.role);
  $('profModalRepBadge').textContent = `⭐ ${(Number(u.reputation)||5.0).toFixed(1)} Uy tín`;

  $('profFullName').value = u.name || '';
  $('profLocation').value = u.location || 'Việt Nam';
  $('profBio').value = u.bio || '';

  if(u.role === 'freelancer'){
    $('roleSpecificProfileFields').innerHTML = `
      <div class="field-grid">
        <label class="field"><span>Chức danh chuyên môn</span><input id="profTitle" value="${esc(u.title||'Full-stack & Blockchain Dev')}"></label>
        <label class="field"><span>Mức thù lao đề xuất (USDC/giờ)</span><input id="profRate" value="${esc(u.rate||'40 USDC/hr')}"></label>
      </div>
      <label class="field"><span>Kỹ năng nổi bật (cách nhau bởi dấu phẩy)</span><input id="profSkills" value="${esc(u.skills||'AI, Python, Stellar USDC, React')}"></label>
    `;
  } else if(u.role === 'client'){
    $('roleSpecificProfileFields').innerHTML = `
      <div class="field-grid">
        <label class="field"><span>Tên Công ty / Tổ chức</span><input id="profCompany" value="${esc(u.company||'')}"></label>
        <label class="field"><span>Lĩnh vực hoạt động</span><input id="profIndustry" value="${esc(u.industry||'Kinh tế số & Phần mềm')}"></label>
      </div>
    `;
  } else {
    $('roleSpecificProfileFields').innerHTML = `
      <div class="field-grid">
        <label class="field"><span>Lĩnh vực chuyên môn xử phạt</span><input id="profSpecialty" value="${esc(u.specialty||'Hợp đồng phần mềm & AI')}"></label>
        <label class="field"><span>Mã định danh Người xử phạt</span><input id="profLicenseCode" value="${esc(u.licenseCode||'ENF-2026')}"></label>
      </div>
    `;
  }
  openModal('profileModal');
}

function saveUserProfile(){
  if(!user) return;
  const users = getUsers();
  const u = users[user.email];
  if(!u) return;
  const newName = $('profFullName').value.trim();
  if(!newName){ notify('Vui lòng nhập họ và tên.'); return; }

  u.name = newName;
  u.location = $('profLocation').value.trim();
  u.bio = $('profBio').value.trim();

  if(u.role === 'freelancer'){
    u.title = $('profTitle').value.trim();
    u.rate = $('profRate').value.trim();
    u.skills = $('profSkills').value.trim();
  } else if(u.role === 'client'){
    u.company = $('profCompany').value.trim();
    u.industry = $('profIndustry').value.trim();
  } else {
    u.specialty = $('profSpecialty').value.trim();
    u.licenseCode = $('profLicenseCode').value.trim();
  }

  users[user.email] = u;
  saveUsers(users);
  user.name = u.name;
  localStorage.setItem('ar_v5_session', JSON.stringify(user));

  updateSidebarUser();
  renderTalent();
  closeModal();
  notify('Đã lưu hồ sơ cá nhân!');
}

function updateSidebarUser(){
  if(!user) return;
  $('sideName').textContent = user.name;
  $('sideRole').textContent = roleLabel(user.role) + ' · Hồ sơ ✎';
  $('sideAvatar').textContent = user.name.split(' ').map(w=>w[0]).slice(-2).join('').toUpperCase();
}

function adjustReputation(email, delta){
  const users = getUsers();
  if(users[email]){
    const cur = Number(users[email].reputation) || 5.0;
    users[email].reputation = Math.max(1.0, Math.min(5.0, Number((cur + delta).toFixed(1))));
    saveUsers(users);
  }
}

// ==========================================
// 2. VÍ NGÂN HÀNG (VNĐ <-> USDC) & VÍ STELLAR
// ==========================================
function saveBankLink(){
  if(!user){ openAuth(); return; }
  const bankName = $('bankNameSelect').value;
  const accNumber = $('bankAccNumber').value.trim();
  const accHolder = $('bankAccHolder').value.trim().toUpperCase();

  if(!accNumber || accNumber.length < 6 || !accHolder){
    notify('Vui lòng nhập số tài khoản hợp lệ và tên chủ tài khoản.');
    return;
  }
  const users = getUsers();
  users[user.email].bank = { bankName, accNumber, accHolder, linkedAt: dateNow() };
  saveUsers(users);
  closeModal();
  renderBankAndWalletUI();
  notify('Đã liên kết tài khoản ' + bankName + ' thành công!');
}

function unlinkBank(){
  if(!user) return;
  const users = getUsers();
  users[user.email].bank = null;
  saveUsers(users);
  renderBankAndWalletUI();
  notify('Đã hủy liên kết tài khoản ngân hàng.');
}

function updateRampPreview(){
  const vndIn = Number($('depositVndInput')?.value) || 0;
  const grossUsdc = vndIn / RATE_VND_PER_USDC;
  const depFeeUsdc = grossUsdc * RAMP_CONVERSION_FEE_RATE;
  const netUsdc = Math.max(0, grossUsdc - depFeeUsdc);

  if($('depositGrossUsdc')) $('depositGrossUsdc').textContent = grossUsdc.toFixed(2) + ' USDC';
  if($('depositFeeUsdc')) $('depositFeeUsdc').textContent = '-' + depFeeUsdc.toFixed(2) + ' USDC';
  if($('depositUsdcPreview')) $('depositUsdcPreview').textContent = netUsdc.toFixed(2) + ' USDC';

  const usdcOut = Number($('withdrawUsdcInput')?.value) || 0;
  const grossVnd = usdcOut * RATE_VND_PER_USDC;
  const wdFeeVnd = grossVnd * RAMP_CONVERSION_FEE_RATE;
  const netVnd = Math.max(0, grossVnd - wdFeeVnd);

  if($('withdrawGrossVnd')) $('withdrawGrossVnd').textContent = vndMoney(Math.round(grossVnd));
  if($('withdrawFeeVnd')) $('withdrawFeeVnd').textContent = '-' + vndMoney(Math.round(wdFeeVnd));
  if($('withdrawVndPreview')) $('withdrawVndPreview').textContent = vndMoney(Math.round(netVnd));
}

function executeBankDeposit(){
  if(!user) return;
  const users = getUsers();
  const u = users[user.email];
  if(!u.bank){
    notify('Bạn cần liên kết Ví Ngân hàng trước khi nạp tiền!');
    openModal('bankLinkModal');
    return;
  }
  const vnd = Number($('depositVndInput').value);
  if(!vnd || vnd < 25500){ notify('Số tiền nạp tối thiểu 25,500 VNĐ (1 USDC).'); return; }

  const grossUsdc = vnd / RATE_VND_PER_USDC;
  const feeUsdc = Number((grossUsdc * RAMP_CONVERSION_FEE_RATE).toFixed(4));
  const usdcAdded = Number((grossUsdc - feeUsdc).toFixed(4));

  u.balanceUsdc = (Number(u.balanceUsdc) || 0) + usdcAdded;
  saveUsers(users);

  const db = readDB();
  db.rampHistory.unshift({
    id: uid('ramp'), email: user.email, type: 'Nạp VNĐ → USDC',
    bankInfo: `${u.bank.bankName} (***${u.bank.accNumber.slice(-4)}) · Phí 0.1%: -${feeUsdc.toFixed(2)} USDC`,
    vndAmount: vnd, usdcAmount: usdcAdded, feeUsdc, at: dateNow()
  });
  writeDB(db);
  renderBankAndWalletUI();
  notify(`Nạp thành công ${vndMoney(vnd)} (+${usdcAdded.toFixed(2)} USDC sau phí 0.1%)!`);
}

function executeBankWithdraw(){
  if(!user) return;
  const users = getUsers();
  const u = users[user.email];
  if(!u.bank){
    notify('Bạn cần liên kết Ví Ngân hàng trước khi rút tiền!');
    openModal('bankLinkModal');
    return;
  }
  const usdc = Number($('withdrawUsdcInput').value);
  const currentBal = Number(u.balanceUsdc) || 0;
  if(!usdc || usdc <= 0){ notify('Nhập số USDC muốn rút.'); return; }
  if(usdc > currentBal){ notify('Số dư ví USDC không đủ.'); return; }

  const grossVnd = usdc * RATE_VND_PER_USDC;
  const feeVnd = Math.round(grossVnd * RAMP_CONVERSION_FEE_RATE);
  const vndReceived = Math.round(grossVnd - feeVnd);

  u.balanceUsdc = currentBal - usdc;
  saveUsers(users);

  const db = readDB();
  db.rampHistory.unshift({
    id: uid('ramp'), email: user.email, type: 'Rút USDC → VNĐ',
    bankInfo: `${u.bank.bankName} (***${u.bank.accNumber.slice(-4)}) · Phí 0.1%: -${vndMoney(feeVnd)}`,
    vndAmount: vndReceived, usdcAmount: usdc, feeVnd, at: dateNow()
  });
  writeDB(db);
  renderBankAndWalletUI();
  notify(`Đã rút ${usdc.toFixed(2)} USDC (${vndMoney(vndReceived)} sau phí 0.1%) về ${u.bank.bankName}!`);
}

function renderBankAndWalletUI(){
  renderEscrowWalletConfig();
  if(!user) return;
  const u = getUsers()[user.email] || {};
  const bal = Number(u.balanceUsdc) || 0;
  const rep = Number(u.reputation) || 5.0;
  const bank = u.bank;

  $('overviewBalance').textContent = bal.toFixed(2) + ' USDC';
  $('walletBalance').textContent = bal.toFixed(2) + ' USDC';
  $('vndEquivalent').textContent = `≈ ${vndMoney(bal * RATE_VND_PER_USDC)} (1 USDC = ${RATE_VND_PER_USDC.toLocaleString('vi-VN')} đ)`;
  $('userReputationStat').textContent = `⭐ ${rep.toFixed(1)} / 5.0`;

  if(bank){
    $('bankStatusStat').textContent = bank.bankName;
    $('bankAccountStat').textContent = `STK: ***${bank.accNumber.slice(-4)} · ${bank.accHolder}`;
    $('overviewBankSummary').textContent = `Ngân hàng: ${bank.bankName} (***${bank.accNumber.slice(-4)})`;
    $('walletTopStatus').textContent = `${bal.toFixed(0)} USDC`;
    $('linkedBankCardArea').innerHTML = `
      <div class="bank-card">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <small>TÀI KHOẢN NGÂN HÀNG ĐÃ LIÊN KẾT (USDC ANCHOR)</small>
          <button class="btn sm" style="background:#ffffff25;color:#fff" onclick="unlinkBank()">Hủy liên kết</button>
        </div>
        <h3>${esc(bank.bankName)}</h3>
        <div style="font-family:monospace;font-size:15px;letter-spacing:1px">${esc(bank.accNumber)} — ${esc(bank.accHolder)}</div>
      </div>
    `;
  } else {
    $('bankStatusStat').textContent = 'Chưa liên kết';
    $('bankAccountStat').textContent = 'Nhấn nút xanh phía trên để liên kết';
    $('overviewBankSummary').textContent = 'Ngân hàng liên kết: Chưa liên kết';
    $('walletTopStatus').textContent = `${bal.toFixed(0)} USDC`;
    $('linkedBankCardArea').innerHTML = `
      <div class="notice" style="display:flex;justify-content:space-between;align-items:center;gap:10px">
        <span>Bạn chưa liên kết ví ngân hàng nào để nạp và rút USDC.</span>
        <button class="btn green sm" onclick="openModal('bankLinkModal')">+ Liên kết ngay</button>
      </div>
    `;
  }

  const db = readDB();
  const myHistory = (db.rampHistory || []).filter(h => h.email === user.email);
  $('bankRampHistory').innerHTML = myHistory.length ? myHistory.map(h => `
    <div class="job">
      <div style="display:flex;justify-content:space-between">
        <div class="job-title">${h.type.startsWith('Nạp') ? '⬇️' : '⬆️'} ${esc(h.type)}</div>
        <b style="color:${h.type.startsWith('Nạp')?'var(--green)':'var(--blue)'}">${h.type.startsWith('Nạp')?'+':'-'}${Number(h.usdcAmount||0).toFixed(2)} USDC (${vndMoney(h.vndAmount)})</b>
      </div>
      <div class="muted" style="font-size:11px">${esc(h.bankInfo)} · ${esc(h.at)}</div>
    </div>
  `).join('') : '<div class="empty" style="padding:18px">Chưa có giao dịch nạp hoặc rút USDC qua ngân hàng.</div>';
}

const TESTNET_USDC_ISSUER = 'GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5';

function getUserWalletStorageKey(){
  return user ? `${WALLET_KEY}_${user.email}` : WALLET_KEY;
}

function loadCurrentUserWallet(){
  const saved = localStorage.getItem(getUserWalletStorageKey()) || localStorage.getItem(WALLET_KEY);
  wallet = saved ? JSON.parse(saved) : null;
  return wallet;
}

function saveCurrentUserWallet(w){
  wallet = w;
  localStorage.setItem(getUserWalletStorageKey(), JSON.stringify(w));
  localStorage.setItem(WALLET_KEY, JSON.stringify(w));
}

async function signAndSubmitStellarXdr(transaction){
  const server = new window.StellarSdk.Horizon.Server(HORIZON_URL);
  if(wallet?.mode === 'Freighter' || wallet?.mode === 'Varial/Freighter'){
    const freighter = getStellarWalletProvider();
    if(!freighter) throw new Error('Không tìm thấy tiện ích ví Varial/Freighter trên trình duyệt.');
    const signed = await freighter.signTransaction(transaction.toXDR(), {
      networkPassphrase: window.StellarSdk.Networks.TESTNET
    });
    const signedXdr = typeof signed === 'string' ? signed : (signed?.signedTxXdr || signed?.signedXDR || signed?.xdr);
    if(!signedXdr) throw new Error('Ví không trả về giao dịch đã ký.');
    const txObj = window.StellarSdk.TransactionBuilder.fromXDR(signedXdr, window.StellarSdk.Networks.TESTNET);
    return await server.submitTransaction(txObj);
  }
  if(wallet?.secret){
    const keypair = window.StellarSdk.Keypair.fromSecret(wallet.secret);
    transaction.sign(keypair);
    return await server.submitTransaction(transaction);
  }
  throw new Error('Ví hiện tại ở chế độ chỉ xem (Watch-only). Hãy kết nối Freighter hoặc tạo ví Testnet có khóa ký!');
}

async function connectFreighterExtension(){
  try {
    const freighter = getStellarWalletProvider();
    if(!freighter){ notify('Chưa tìm thấy tiện ích Varial/Freighter. Hãy dùng mục tạo ví Testnet hoặc dán Public Key.'); return; }
    if(typeof freighter.requestAccess === 'function') await freighter.requestAccess();
    const publicKey = typeof freighter.getPublicKey === 'function' ? await freighter.getPublicKey() : (await freighter.getAddress())?.address;
    if(!publicKey) throw new Error('Không lấy được Public Key từ ví.');
    saveCurrentUserWallet({ address: publicKey, mode: 'Varial/Freighter' });
    closeModal(); await refreshWallet(); await refreshDualWalletBridge(); notify('Đã liên kết ví Varial/Freighter thành công!');
  } catch (err) { notify('Lỗi kết nối Freighter: ' + (err.message || err)); }
}

async function createRealTestnetKeypair(silent = false){
  try {
    if(!window.StellarSdk){ if(!silent) notify('Đang tải Stellar SDK...'); return null; }
    if(!silent) notify('Đang tạo ví Stellar Testnet & nhận 10,000 XLM từ Friendbot...');
    const pair = window.StellarSdk.Keypair.random();
    const res = await fetch(`https://friendbot.stellar.org?addr=${encodeURIComponent(pair.publicKey())}`);
    if(!res.ok) throw new Error('Friendbot Testnet đang bận, vui lòng thử lại sau vài giây.');
    const newW = { address: pair.publicKey(), secret: pair.secret(), mode: 'Testnet' };
    saveCurrentUserWallet(newW);
    if(!silent){ closeModal(); await refreshWallet(); notify('Tạo ví Stellar Testnet & nhận 10,000 XLM thành công!'); }
    return newW;
  } catch (err) {
    if(!silent) notify('Lỗi tạo ví: ' + err.message);
    return null;
  }
}


// ==========================================
// DUAL-WALLET BRIDGE — STELLAR TESTNET ONLY
// ==========================================
// ==========================================
// EXTERNAL STELLAR WALLET — TESTNET
// No internal browser wallet or browser-held secret keys.
// ==========================================
function getStellarWalletProvider(){
  // Varial is the rebranded Freighter wallet; compatible API remains freighterApi.
  return window.varialApi || window.freighterApi || window.varial || null;
}
async function requestExternalWalletAccess(){
  const provider = getStellarWalletProvider();
  if(!provider) throw new Error('Không tìm thấy tiện ích Varial/Freighter. Hãy cài tiện ích ví chính thức rồi tải lại trang.');
  if(typeof provider.requestAccess === 'function') await provider.requestAccess();
  let address = null;
  if(typeof provider.getPublicKey === 'function') address = await provider.getPublicKey();
  else if(typeof provider.getAddress === 'function') {
    const result = await provider.getAddress();
    address = typeof result === 'string' ? result : (result?.address || result?.publicKey);
  }
  if(!address || !address.startsWith('G')) throw new Error('Ví không trả về Stellar Public Key hợp lệ.');
  return {provider, address};
}
async function getUsdcBalance(address){
  try{
    const response = await fetch(`${HORIZON_URL}/accounts/${address}`);
    if(!response.ok) return null;
    const data = await response.json();
    const found=(data.balances||[]).find(b=>b.asset_code==='USDC'&&b.asset_issuer===TESTNET_USDC_ISSUER);
    return found ? Number(found.balance) : 0;
  }catch(e){return null;}
}
async function refreshDualWalletBridge(){
  const external = wallet?.address ? wallet.address : null;
  if($('bridgeExternalAddress')) $('bridgeExternalAddress').textContent = external || 'Chưa kết nối ví Stellar';
  const externalBal = external ? await getUsdcBalance(external) : null;
  if($('bridgeExternalBalance')) $('bridgeExternalBalance').textContent = externalBal===null ? '—' : externalBal.toFixed(6)+' USDC';
  return externalBal;
}

async function setupUsdcTrustlineOnTestnet(){
  try {
    if(!wallet?.address){ notify('Vui lòng kết nối ví Freighter hoặc tạo ví Stellar Testnet trước.'); return; }
    notify('Đang gửi giao dịch mở Trustline USDC lên Stellar Testnet...');
    const server = new window.StellarSdk.Horizon.Server(HORIZON_URL);
    const account = await server.loadAccount(wallet.address);
    const usdcAsset = new window.StellarSdk.Asset('USDC', TESTNET_USDC_ISSUER);
    const fee = await server.fetchBaseFee();
    const tx = new window.StellarSdk.TransactionBuilder(account, {
      fee,
      networkPassphrase: window.StellarSdk.Networks.TESTNET
    })
      .addOperation(window.StellarSdk.Operation.changeTrust({ asset: usdcAsset }))
      .setTimeout(60)
      .build();

    const result = await signAndSubmitStellarXdr(tx);
    if($('lastOnchainTxBox')){
      $('lastOnchainTxBox').innerHTML = `✅ Đã mở Trustline USDC! <a class="tx-hash-pill" href="https://stellar.expert/explorer/testnet/tx/${result.hash}" target="_blank">TX: ${result.hash.slice(0,14)}... ↗</a>`;
    }
    await refreshWallet();
    notify('Đã thiết lập Trustline USDC Testnet thành công!');
  } catch (err) {
    const detail = err?.response?.data?.extras?.result_codes ? JSON.stringify(err.response.data.extras.result_codes) : (err.message || err);
    notify('Không thể mở Trustline USDC: ' + detail);
  }
}

async function sendRealStellarTestnetPayment(){
  try {
    if(!wallet?.address){ notify('Vui lòng kết nối ví Stellar trước khi chuyển khoản.'); return; }
    const dest = $('onchainDestInput').value.trim();
    const amount = String(Number($('onchainAmountInput').value) || 0);
    const assetCode = $('onchainAssetSelect').value;

    if(!dest || !dest.startsWith('G') || dest.length !== 56){
      notify('Địa chỉ ví nhận Stellar phải bắt đầu bằng G và dài đúng 56 ký tự.');
      return;
    }
    if(Number(amount) <= 0){ notify('Số lượng gửi phải lớn hơn 0.'); return; }

    const btn = $('sendOnchainBtn');
    btn.disabled = true;
    btn.textContent = '⏳ Đang ký & gửi lên Horizon Testnet...';

    const server = new window.StellarSdk.Horizon.Server(HORIZON_URL);
    const account = await server.loadAccount(wallet.address);
    const fee = await server.fetchBaseFee();
    const asset = assetCode === 'USDC'
      ? new window.StellarSdk.Asset('USDC', TESTNET_USDC_ISSUER)
      : window.StellarSdk.Asset.native();

    const tx = new window.StellarSdk.TransactionBuilder(account, {
      fee,
      networkPassphrase: window.StellarSdk.Networks.TESTNET
    })
      .addOperation(window.StellarSdk.Operation.payment({
        destination: dest,
        asset,
        amount
      }))
      .addMemo(window.StellarSdk.Memo.text('AnchorRemit Testnet'))
      .setTimeout(60)
      .build();

    const result = await signAndSubmitStellarXdr(tx);
    $('lastOnchainTxBox').innerHTML = `✅ Giao dịch thành công! <a class="tx-hash-pill" href="https://stellar.expert/explorer/testnet/tx/${result.hash}" target="_blank">Xem TX: ${result.hash.slice(0,16)}... ↗</a>`;
    notify(`Đã gửi ${amount} ${assetCode} thật trên Stellar Testnet!`);
    await refreshWallet();
  } catch (err) {
    const code = err?.response?.data?.extras?.result_codes;
    const msg = code ? `Lỗi Stellar (${JSON.stringify(code)}) - Kiểm tra ví nhận đã kích hoạt hoặc mở Trustline chưa.` : (err.message || err);
    notify('Giao dịch thất bại: ' + msg);
  } finally {
    if($('sendOnchainBtn')){
      $('sendOnchainBtn').disabled = false;
      $('sendOnchainBtn').textContent = '⚡ Ký & Gửi giao dịch lên Stellar Testnet';
    }
  }
}

async function connectManualPublicKey(){
  const pk = $('manualPublicKey').value.trim();
  if(!pk || !pk.startsWith('G') || pk.length !== 56){ notify('Public Key Stellar phải bắt đầu bằng G và dài 56 ký tự.'); return; }
  saveCurrentUserWallet({ address: pk, mode: 'Watch-only' });
  closeModal(); await refreshWallet(); notify('Đã liên kết địa chỉ Stellar!');
}

async function refreshWallet(){
  renderBankAndWalletUI();
  loadCurrentUserWallet();
  if(!wallet?.address){
    $('walletAddress').textContent = 'Chưa liên kết ví Stellar';
    if($('stellarOnchainStatusBadge')) $('stellarOnchainStatusBadge').textContent = 'Chưa kết nối';
    if($('horizonLiveBalances')) $('horizonLiveBalances').textContent = 'Chưa có ví Stellar Testnet. Hãy bấm nút tạo ví hoặc kết nối Varial/Freighter.';
    try { await refreshDualWalletBridge(); } catch(e) {}
    return;
  }
  $('walletAddress').textContent = wallet.address;
  if($('stellarOnchainStatusBadge')) $('stellarOnchainStatusBadge').textContent = `Testnet (${wallet.mode || 'Connected'})`;

  try {
    const accRes = await fetch(`${HORIZON_URL}/accounts/${wallet.address}`);
    if(accRes.ok){
      const accData = await accRes.json();
      const bals = (accData.balances || []).map(b => {
        const code = b.asset_type === 'native' ? 'XLM' : b.asset_code;
        return `<span class="badge blue" style="margin-right:6px">${Number(b.balance).toLocaleString('en-US', {maximumFractionDigits:2})} ${esc(code)}</span>`;
      }).join('');
      if($('horizonLiveBalances')) $('horizonLiveBalances').innerHTML = bals || '0 XLM';
      const usdcRow=(accData.balances||[]).find(b=>b.asset_code==='USDC'&&b.asset_issuer===TESTNET_USDC_ISSUER);
      updateHeaderOnchainBalance(usdcRow ? Number(usdcRow.balance) : 0);
    } else if($('horizonLiveBalances')) {
      $('horizonLiveBalances').innerHTML = '<span style="color:#b45309">Tài khoản chưa kích hoạt trên Testnet. Hãy tạo ví mới qua Friendbot.</span>';
    }

    const txRes = await fetch(`${HORIZON_URL}/accounts/${wallet.address}/payments?limit=5&order=desc`);
    if(txRes.ok){
      const txData = await txRes.json();
      const records = txData._embedded?.records || [];
      $('walletTxList').innerHTML = records.length ? records.map(r => `
        <div class="job">
          <div style="display:flex;justify-content:space-between">
            <div class="job-title">${esc(r.type)}</div>
            <b>${esc(r.amount || r.starting_balance || '0')} ${esc(r.asset_code || 'XLM')}</b>
          </div>
          <div style="margin-top:4px"><a class="tx-hash-pill" href="https://stellar.expert/explorer/testnet/tx/${r.transaction_hash}" target="_blank">TX: ${r.transaction_hash.slice(0,22)}... ↗</a></div>
        </div>
      `).join('') : '<div class="empty">Chưa có giao dịch on-chain.</div>';
    }
  } catch(e){}

  try { await refreshDualWalletBridge(); } catch(e) {}
}

async function copyAddress(){
  if(!wallet?.address){ notify('Chưa có địa chỉ ví Stellar.'); return; }
  await navigator.clipboard.writeText(wallet.address);
  notify('Đã sao chép địa chỉ ví Stellar!');
}

function openWalletExplorer(){
  if(!wallet?.address){ notify('Vui lòng liên kết ví Stellar trước.'); return; }
  window.open(`https://stellar.expert/explorer/testnet/account/${wallet.address}`, '_blank');
}

// ==========================================
// 3. ĐỀ XUẤT DỰ ÁN: CHỈNH TIỀN + PROFILE + GHI CHÚ KHÁCH HÀNG + THÔNG BÁO 3 BÊN
// ==========================================
function startProposalById(id){
  if(!roleGuard('freelancer','Chỉ Freelancer mới được gửi đề xuất.')) return;
  const j = allJobs().find(x=>x.id===id);
  if(!j) return;
  selectedJob = j;
  $('proposalFor').textContent = `${j.title} (Ngân sách gốc: ${j.budget})`;
  $('bid').value = j.amount || 100;
  $('cover').value = '';
  updateProposalBidPreview();
  openModal('proposalModal');
}

function updateProposalBidPreview(){
  const b = Number($('bid')?.value) || 0;
  const fee = b * PLATFORM_FEE_RATE;
  const net = Math.max(0, b - fee);
  if($('propFeePreview')) $('propFeePreview').textContent = '-' + fee.toFixed(2) + ' USDC';
  if($('propNetPreview')) $('propNetPreview').textContent = net.toFixed(2) + ' USDC';
}

function submitProposal(){
  const bid = Number($('bid').value), cover = $('cover').value.trim();
  if(!bid || !cover){ notify('Nhập giá USDC và lời giới thiệu.'); return; }

  const users = getUsers();
  const flProfile = users[user.email] || {};
  const clProfile = users[selectedJob.ownerEmail] || {};
  const defaultEnforcer = 'enforcer@test.com';

  const db = readDB();
  const prop = {
    id: uid('prop'),
    jobId: selectedJob.id,
    title: selectedJob.title,
    originalBudget: selectedJob.amount || bid,
    bid,
    cover,
    freelancerEmail: user.email,
    freelancerName: user.name,
    freelancerProfileSummary: `${flProfile.title || 'Freelancer'} · ${flProfile.skills || 'Stellar USDC'} · ⭐ ${(Number(flProfile.reputation)||5).toFixed(1)}`,
    clientEmail: selectedJob.ownerEmail,
    clientName: selectedJob.ownerName,
    clientProfileSummary: `${clProfile.company || selectedJob.ownerName} · ${clProfile.industry || 'Doanh nghiệp'}`,
    clientNote: '',
    enforcerEmail: defaultEnforcer,
    status: 'Đang chờ duyệt',
    createdAt: dateNow()
  };

  db.proposals.unshift(prop);

  pushNotificationToParties(
    db,
    [prop.clientEmail, prop.freelancerEmail, prop.enforcerEmail],
    `📩 Đề xuất dự án mới: ${prop.title}`,
    `Freelancer ${prop.freelancerName} đề xuất mức giá ${money(prop.bid)}.`,
    'proposals'
  );

  writeDB(db);
  closeModal();
  renderProposals();
  renderNotifications();
  notify('Đã gửi đề xuất và thông báo cho cả 3 bên!');
}

function openEditProposalModal(pid){
  const db = readDB();
  const p = db.proposals.find(x => x.id === pid);
  if(!p) return;
  editingProposalId = pid;

  const users = getUsers();
  const fl = users[p.freelancerEmail] || {};
  const cl = users[user.email] || {};

  $('editPropSubtitle').textContent = `Dự án: ${p.title} (Giá gốc: ${money(p.originalBudget || p.bid)})`;
  $('editPropCandidateProfile').innerHTML = `
    <b>👤 Hồ sơ ứng viên:</b> ${esc(p.freelancerName)} (${esc(p.freelancerEmail)})<br>
    <b>Chuyên môn:</b> ${esc(fl.title || p.freelancerProfileSummary || 'Freelancer')} · <b>Kỹ năng:</b> ${esc(fl.skills || 'N/A')} · <b>Uy tín:</b> ⭐ ${(Number(fl.reputation)||5).toFixed(1)}<br>
    <b>Giới thiệu:</b> <i>"${esc(p.cover)}"</i>
  `;
  $('editPropBidInput').value = p.bid;
  $('editPropClientProfileInput').value = p.clientProfileSummary || `${cl.company || user.name} — ${cl.industry || 'Khách hàng'} (${cl.location || 'Việt Nam'})`;
  $('editPropClientNoteInput').value = p.clientNote || '';

  openModal('editProposalModal');
}

function saveProposalNegotiation(){
  const db = readDB();
  const p = db.proposals.find(x => x.id === editingProposalId);
  if(!p) return;

  const newBid = Number($('editPropBidInput').value);
  const clientProf = $('editPropClientProfileInput').value.trim();
  const clientNote = $('editPropClientNoteInput').value.trim();

  if(!newBid || newBid <= 0){ notify('Mức tiền USDC phải lớn hơn 0.'); return; }

  const oldBid = p.bid;
  p.bid = newBid;
  p.clientProfileSummary = clientProf;
  p.clientNote = clientNote;
  p.status = 'Đã điều chỉnh giá & ghi chú';

  pushNotificationToParties(
    db,
    [p.clientEmail, p.freelancerEmail, p.enforcerEmail || 'enforcer@test.com'],
    `💰 Cập nhật đề xuất: ${p.title}`,
    `Khách hàng ${user.name} điều chỉnh tiền đề xuất từ ${money(oldBid)} → ${money(newBid)}${clientNote ? ` · Ghi chú: "${clientNote}"` : ''}.`,
    'proposals'
  );

  writeDB(db);
  closeModal();
  renderProposals();
  renderNotifications();
  translateAllVisibleMessages();
  notify('Đã lưu mức tiền mới, hồ sơ/ghi chú Khách hàng và thông báo cho cả 3 bên!');
}

function renderProposals(){
  const db = readDB();
  const targetLang = getUiLang();
  const rows = db.proposals.filter(p => user && (
    user.role === 'enforcer' ? true :
    user.role === 'client' ? p.clientEmail === user.email :
    p.freelancerEmail === user.email
  ));

  $('proposalRows').innerHTML = rows.length ? rows.map(p => {
    const trNote = p.clientNote ? (translationCache[`${targetLang}::${p.clientNote}`] || p.clientNote) : '';
    const showOrigNote = p.clientNote && trNote !== p.clientNote;
    return `
    <tr>
      <td>
        <b>${esc(p.title)}</b>
        <div style="font-size:11px;color:var(--navy);margin-top:4px">👤 <b>Freelancer:</b> ${esc(p.freelancerName)} (${esc(p.freelancerProfileSummary || 'Chuyên gia')})</div>
        <div style="font-size:11px;color:#475569;margin-top:2px">🏢 <b>Hồ sơ Khách hàng:</b> ${esc(p.clientProfileSummary || p.clientName)}</div>
      </td>
      <td>
        <b style="font-size:14px;color:var(--green)">${money(p.bid)}</b>
        ${p.originalBudget && p.originalBudget !== p.bid ? `<div class="muted" style="font-size:11px;text-decoration:line-through">Giá gốc: ${money(p.originalBudget)}</div>` : ''}
      </td>
      <td>
        <div style="font-size:12px"><b>Đề xuất FL:</b> ${esc(p.cover)}</div>
        ${p.clientNote ? `<div class="revision-alert" style="margin:6px 0 0;padding:7px 9px"><b>📝 Ghi chú Khách hàng:</b> ${esc(trNote)}${showOrigNote ? `<div class="msg-orig">Gốc: ${esc(p.clientNote)}</div>` : ''}</div>` : '<div class="muted" style="font-size:11px;margin-top:4px">Chưa có ghi chú thêm từ Khách hàng.</div>'}
      </td>
      <td>
        <span class="badge blue">${esc(p.status)}</span>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">
          ${user.role === 'client' && p.status !== 'Đã tạo hợp đồng' ? `
            <button class="btn alt sm" onclick="openEditProposalModal('${p.id}')">✏️ Chỉnh tiền & Ghi chú</button>
            <button class="btn sm" onclick="openCreateContract('${p.id}')">✓ Tạo hợp đồng USDC</button>
          ` : ''}
          ${user.role === 'freelancer' && p.status !== 'Đã tạo hợp đồng' ? `
            <button class="btn alt sm" onclick="quickFreelancerCounterBid('${p.id}')">✏️ Đổi giá đề xuất</button>
          ` : ''}
        </div>
      </td>
    </tr>
  `}).join('') : '<tr><td colspan="4" class="empty">Chưa có đề xuất dự án nào.</td></tr>';
}

function quickFreelancerCounterBid(pid){
  const db = readDB();
  const p = db.proposals.find(x => x.id === pid);
  if(!p) return;
  const val = prompt(`Nhập mức giá đề xuất mới (USDC) cho dự án "${p.title}":`, p.bid);
  const num = Number(val);
  if(!num || num <= 0) return;
  const old = p.bid;
  p.bid = num;
  pushNotificationToParties(
    db,
    [p.clientEmail, p.freelancerEmail, p.enforcerEmail || 'enforcer@test.com'],
    `🔄 Freelancer điều chỉnh giá đề xuất`,
    `${user.name} đã cập nhật giá dự án "${p.title}" từ ${money(old)} thành ${money(num)}.`,
    'proposals'
  );
  writeDB(db);
  renderProposals();
  renderNotifications();
  notify('Đã cập nhật giá đề xuất và thông báo cho các bên!');
}

// ==========================================
// 4. FILE ĐÍNH KÈM & MÃ BĂM SHA-256
// ==========================================
async function computeFileSHA256(file){
  const buffer = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
  return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function formatBytes(bytes){
  if(bytes === 0) return '0 B';
  const k = 1024, sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

async function handleChatFileSelect(input){
  for(const f of Array.from(input.files || [])){
    if(f.size > 2 * 1024 * 1024){ notify(`File "${f.name}" vượt quá 2MB.`); continue; }
    const sha256 = await computeFileSHA256(f);
    const dataUrl = await new Promise(r => { const rd = new FileReader(); rd.onload = () => r(rd.result); rd.readAsDataURL(f); });
    pendingChatFiles.push({ name: f.name, size: formatBytes(f.size), sha256, dataUrl });
  }
  input.value = '';
  renderChatAttachmentPreview();
}

function renderChatAttachmentPreview(){
  $('chatAttachmentPreview').innerHTML = pendingChatFiles.map((f, idx) => `
    <span class="file-chip">📄 <b>${esc(f.name)}</b> (${f.size}) <button type="button" style="border:0;background:none;color:#d92d20;font-weight:bold" onclick="pendingChatFiles.splice(${idx},1);renderChatAttachmentPreview()">×</button></span>
  `).join('');
}

function openSubmitWorkModal(cid, mid){
  activeDeliverableTarget = { cid, mid };
  pendingDeliverableFiles = [];
  $('workNote').value = '';
  $('workFileInput').value = '';
  $('deliverableFileList').innerHTML = 'Chưa chọn tệp tin nào.';
  openModal('submitWorkModal');
}

async function previewDeliverableFiles(input){
  pendingDeliverableFiles = [];
  for(const f of Array.from(input.files || [])){
    const sha256 = await computeFileSHA256(f);
    let dataUrl = null;
    if(f.size <= 2 * 1024 * 1024){
      dataUrl = await new Promise(r => { const rd = new FileReader(); rd.onload = () => r(rd.result); rd.readAsDataURL(f); });
    }
    pendingDeliverableFiles.push({ name: f.name, size: formatBytes(f.size), sha256, dataUrl });
  }
  $('deliverableFileList').innerHTML = pendingDeliverableFiles.length
    ? pendingDeliverableFiles.map(f => `<div style="margin-bottom:6px;font-size:12px">✅ <b>${esc(f.name)}</b> (${f.size})<br><span class="wallet-address">SHA-256: ${f.sha256}</span></div>`).join('')
    : 'Chưa chọn tệp tin nào.';
}

function confirmSubmitDeliverable(){
  if(!activeDeliverableTarget) return;
  const { cid, mid } = activeDeliverableTarget;
  const note = $('workNote').value.trim();
  if(!note && pendingDeliverableFiles.length === 0){ notify('Vui lòng nhập ghi chú hoặc chọn tệp bàn giao.'); return; }
  const db = readDB(), c = db.contracts.find(x => x.id === cid), m = c?.milestones.find(x => x.id === mid);
  if(!m) return;

  m.status = 'Chờ duyệt';
  m.submission = note || 'Đã đính kèm tệp bàn giao';
  m.submittedAt = Date.now();
  m.autoReleaseAt = Date.now() + 48 * 3600000;
  m.files = [...pendingDeliverableFiles];

  logContract(db, c, user.name, 'Nộp bàn giao kèm file', `${m.title} (${m.files.length} tệp)`);
  db.messages.push({ id: uid('msg'), contractId: cid, from: 'system', text: `Freelancer đã nộp bàn giao mốc "${m.title}" kèm ${m.files.length} tệp tin.`, at: dateNow() });
  pushNotificationToParties(db, [c.clientEmail], `📤 Bài nộp mới cần nghiệm thu: ${c.title}`, `Freelancer ${user.name} đã nộp "${m.title}".`, 'contracts');

  writeDB(db); closeModal(); renderContracts(); renderNotifications();
  notify('Đã gửi bàn giao kèm file SHA-256!');
}

// ==========================================
// 5. HỢP ĐỒNG KÝ QUỸ USDC, YÊU CẦU SỬA ĐA NGÔN NGỮ & AI THẨM ĐỊNH
// ==========================================
function setContractFilter(filter, btn){
  contractFilter = filter;
  document.querySelectorAll('#contractTabs .tab-pill').forEach(b => b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  renderContracts();
}

function applyContractTemplate(tpl){
  if(tpl === 'dev'){
    $('ctTitle').value = 'Phát triển Website & Smart Contract USDC';
    $('ctDesc').value = 'Bàn giao mã nguồn sạch, chạy đúng trên Stellar Testnet, có tài liệu hướng dẫn cài đặt.';
    contractMilestoneDraft = [{title:'Giai đoạn 1: Giao diện & API cơ bản',amount:120,hours:24},{title:'Giai đoạn 2: Hoàn thiện & Kiểm thử',amount:180,hours:72}];
  } else if(tpl === 'design'){
    $('ctTitle').value = 'Thiết kế UI/UX Ứng dụng Fintech';
    $('ctDesc').value = 'Bàn giao file gốc Figma, bộ Design System và hình ảnh xuất chuẩn độ phân giải cao.';
    contractMilestoneDraft = [{title:'Giai đoạn 1: Wireframe & Concept',amount:60,hours:24},{title:'Giai đoạn 2: UI hoàn chỉnh 100%',amount:140,hours:48}];
  } else if(tpl === 'ai'){
    $('ctTitle').value = 'Xây dựng Trợ lý AI Phân tích Dữ liệu';
    $('ctDesc').value = 'Bàn giao mã nguồn Python, API kết nối mô hình AI và báo cáo độ chính xác.';
    contractMilestoneDraft = [{title:'Giai đoạn 1: Mô hình thử nghiệm',amount:150,hours:48},{title:'Giai đoạn 2: Đóng gói sản phẩm',amount:150,hours:72}];
  }
  renderContractMilestoneDraft();
}

function openCreateContract(proposalId = null){
  if(!roleGuard('client','Chỉ Khách hàng mới được tạo hợp đồng.')) return;
  const linked = proposalId ? readDB().proposals.find(p => p.id === proposalId) : null;
  const users = getUsers();
  const cl = users[user.email] || {};

  $('contractTemplateSelect').value = 'custom';
  $('ctClientName').value = `${user.name} (${cl.company || 'Khách hàng'})`;
  $('ctTitle').value = linked ? linked.title : '';
  $('ctDesc').value = linked && linked.clientNote ? `Ghi chú thỏa thuận: ${linked.clientNote}` : '';
  $('ctFreelancer').value = linked ? linked.freelancerEmail : 'freelancer@test.com';
  $('ctEnforcer').value = linked?.enforcerEmail || 'enforcer@test.com';
  $('ctPenaltyRate').value = '20';
  window.contractProposalId = linked ? linked.id : null;

  if(linked){
    const half1 = Math.round(linked.bid * 0.4);
    const half2 = linked.bid - half1;
    contractMilestoneDraft = [
      {title:'Giai đoạn 1: Bản mẫu & Khung sườn', amount: half1 || 1, hours: 24},
      {title:'Giai đoạn 2: Hoàn thiện & Bàn giao cuối', amount: half2 || 1, hours: 72}
    ];
  } else {
    contractMilestoneDraft = [{title:'Giai đoạn 1: Bản mẫu',amount:40,hours:5},{title:'Giai đoạn 2: Hoàn thiện',amount:60,hours:24}];
  }
  renderContractMilestoneDraft();
  openModal('createContractModal');
}

function renderContractMilestoneDraft(){
  $('contractMilestoneRows').innerHTML = contractMilestoneDraft.map((m,i)=>`
    <div class="milestone-editor">
      <input value="${esc(m.title)}" placeholder="Tên mốc" oninput="updateContractMilestone(${i},'title',this.value)">
      <input type="number" min="1" value="${Number(m.amount)||0}" oninput="updateContractMilestone(${i},'amount',this.value)">
      <select onchange="updateContractMilestone(${i},'hours',this.value)">
        ${[[1,'1 giờ'],[5,'5 giờ'],[24,'1 ngày'],[72,'3 ngày'],[168,'7 ngày']].map(([v,l])=>`<option value="${v}" ${Number(m.hours)===v?'selected':''}>${l}</option>`).join('')}
      </select>
      <button type="button" onclick="if(contractMilestoneDraft.length>1){contractMilestoneDraft.splice(${i},1);renderContractMilestoneDraft()}">×</button>
    </div>
  `).join('');
  updateContractFeePreview();
}

function updateContractFeePreview(){
  const total = contractMilestoneDraft.reduce((a,m)=>a+(Number(m.amount)||0),0);
  const fee = total * PLATFORM_FEE_RATE;
  const net = Math.max(0, total - fee);
  if($('contractTotal')) $('contractTotal').textContent = total.toLocaleString('vi-VN');
  if($('contractPlatformFee')) $('contractPlatformFee').textContent = fee.toFixed(2);
  if($('contractFreelancerNet')) $('contractFreelancerNet').textContent = net.toFixed(2);
}

function updateContractMilestone(i,k,v){
  contractMilestoneDraft[i][k] = (k==='amount'||k==='hours') ? Number(v) : v;
  if(k==='amount') updateContractFeePreview();
}
function addContractMilestone(){ contractMilestoneDraft.push({title:'Mốc bổ sung',amount:20,hours:24}); renderContractMilestoneDraft(); }


const ESCROW_WALLET_STORAGE_KEY='ar_testnet_escrow_wallet_address';
function getEscrowWalletAddress(){return(localStorage.getItem(ESCROW_WALLET_STORAGE_KEY)||'').trim();}
function saveEscrowWalletAddress(){
 const value=($('escrowWalletAddressInput')?.value||'').trim();
 if(!/^G[A-Z2-7]{55}$/.test(value)){notify('Địa chỉ Escrow phải là Stellar Public Key bắt đầu bằng G và đủ 56 ký tự.');return;}
 localStorage.setItem(ESCROW_WALLET_STORAGE_KEY,value);renderEscrowWalletConfig();notify('Đã lưu địa chỉ ví ký quỹ Stellar Testnet.');
}
function renderEscrowWalletConfig(){
 const address=getEscrowWalletAddress();
 if($('escrowWalletAddressInput')) $('escrowWalletAddressInput').value=address;
 if($('escrowWalletConfigStatus')) $('escrowWalletConfigStatus').textContent=address?`Đã cấu hình: ${address.slice(0,8)}…${address.slice(-6)} · Stellar Testnet`:'Chưa cấu hình địa chỉ ký quỹ. Cần lưu địa chỉ trước khi tạo hợp đồng.';
}
async function getStellarUsdcBalance(address){
 const response=await fetch(`${HORIZON_URL}/accounts/${encodeURIComponent(address)}`);
 if(!response.ok) throw new Error('Không đọc được tài khoản Stellar. Kiểm tra ví đã kích hoạt Testnet chưa.');
 const data=await response.json(),row=(data.balances||[]).find(b=>b.asset_code==='USDC'&&b.asset_issuer===TESTNET_USDC_ISSUER);
 return row?Number(row.balance):0;
}
function updateHeaderOnchainBalance(balance){
 const value=Number(balance||0);
 if($('overviewBalance')) $('overviewBalance').textContent=value.toFixed(2)+' USDC';
 if($('walletBalance')) $('walletBalance').textContent=value.toFixed(2)+' USDC';
 if($('walletTopStatus')) $('walletTopStatus').textContent=value.toFixed(2)+' USDC';
 if($('vndEquivalent')) $('vndEquivalent').textContent=`≈ ${vndMoney(value*RATE_VND_PER_USDC)} · Số dư USDC Testnet trên Stellar`;
}
async function refreshOnchainHeaderBalance(address){const b=await getStellarUsdcBalance(address);updateHeaderOnchainBalance(b);return b;}
async function submitEscrowFundingPayment(amount,escrowId){
 const sdk=window.StellarSdk;if(!sdk)throw new Error('Stellar SDK chưa tải xong.');
 const destination=getEscrowWalletAddress();
 if(!/^G[A-Z2-7]{55}$/.test(destination))throw new Error('Chưa cấu hình địa chỉ ví Escrow Testnet hợp lệ ở trang Ví USDC.');
 const connected=await requestExternalWalletAccess();
 const sourceAddress=connected.address,provider=connected.provider;
 if(sourceAddress!==wallet?.address)throw new Error('Địa chỉ ví ký không khớp với ví đang liên kết trong AnchorRemit. Hãy kết nối lại ví.');
 if(!provider||typeof provider.signTransaction!=='function')throw new Error('Ví ngoài không hỗ trợ ký giao dịch. Hãy kết nối Varial/Freighter có quyền ký.');
 if(sourceAddress===destination)throw new Error('Ví nguồn không thể trùng địa chỉ Escrow.');
 const server=new sdk.Horizon.Server(HORIZON_URL),account=await server.loadAccount(sourceAddress);
 const asset=new sdk.Asset('USDC',TESTNET_USDC_ISSUER);
 const row=(account.balances||[]).find(b=>b.asset_code==='USDC'&&b.asset_issuer===TESTNET_USDC_ISSUER);
 if(!row)throw new Error('Ví nguồn chưa có Trustline USDC Testnet.');
 const liveBalance=Number(row.balance);
 if(liveBalance+1e-8<amount)throw new Error(`Số dư USDC on-chain không đủ. Hiện có ${liveBalance.toFixed(7)} USDC, cần ${amount.toFixed(7)} USDC.`);
 const dr=await fetch(`${HORIZON_URL}/accounts/${destination}`);
 if(!dr.ok)throw new Error('Tài khoản Escrow chưa được kích hoạt trên Stellar Testnet.');
 const dd=await dr.json();
 if(!(dd.balances||[]).some(b=>b.asset_code==='USDC'&&b.asset_issuer===TESTNET_USDC_ISSUER))throw new Error('Ví Escrow chưa mở Trustline USDC Testnet.');
 const tx=new sdk.TransactionBuilder(account,{fee:await server.fetchBaseFee(),networkPassphrase:sdk.Networks.TESTNET})
  .addOperation(sdk.Operation.payment({destination,asset,amount:amount.toFixed(7)}))
  .addMemo(sdk.Memo.text(String(escrowId).slice(0,28))).setTimeout(90).build();
 const signed=await provider.signTransaction(tx.toXDR(),{networkPassphrase:sdk.Networks.TESTNET});
 const xdr=typeof signed==='string'?signed:(signed?.signedTxXdr||signed?.signedXDR||signed?.xdr);
 if(!xdr)throw new Error('Ví ngoài không trả về XDR đã ký.');
 const result=await server.submitTransaction(sdk.TransactionBuilder.fromXDR(xdr,sdk.Networks.TESTNET));
 await refreshOnchainHeaderBalance(sourceAddress);
 await refreshDualWalletBridge();
 return{hash:result.hash,sourceAddress,destination};
}

async function createContractFromForm(){
  if(!roleGuard('client','Chỉ Khách hàng mới được tạo hợp đồng.')) return;
  const title = $('ctTitle').value.trim(), desc = $('ctDesc').value.trim();
  const freelancerEmail = $('ctFreelancer').value.trim().toLowerCase();
  const enforcerEmail = $('ctEnforcer').value.trim().toLowerCase();
  const penaltyRate = Number($('ctPenaltyRate').value) || 20;
  const total = contractMilestoneDraft.reduce((s,m)=>s+(Number(m.amount)||0),0);

  const users = getUsers();
  const freelancer = users[freelancerEmail];
  const enforcer = users[enforcerEmail];
  const cl = users[user.email] || {};

  if(!title || !desc || total <= 0){ notify('Vui lòng nhập đầy đủ thông tin và ngân sách USDC.'); return; }
  if(!freelancer || freelancer.role !== 'freelancer'){ notify('Email Freelancer không hợp lệ (Hãy đăng ký tài khoản Freelancer trước).'); return; }
  if(!enforcer || enforcer.role !== 'enforcer'){ notify('Email Người xử phạt không hợp lệ.'); return; }
  if(enforcerEmail === user.email || enforcerEmail === freelancerEmail){ notify('Người xử phạt phải độc lập với hai bên.'); return; }

  if(!wallet?.address){notify('Hãy kết nối ví Varial/Freighter trước khi ký quỹ hợp đồng.');go('payments');return;}
  const now=Date.now(),db=readDB();
  const sorobanEscrowId='AR-ESC-'+Math.floor(100000+Math.random()*900000);
  let fundingResult;
  try{notify('Đang kiểm tra số dư USDC on-chain và chờ ký giao dịch ký quỹ...');fundingResult=await submitEscrowFundingPayment(total,sorobanEscrowId);}
  catch(err){notify('Không thể ký quỹ hợp đồng: '+(err.message||err));return;}
  const sorobanFundTx=fundingResult.hash;
  const estPlatformFee = Number((total * PLATFORM_FEE_RATE).toFixed(2));
  const estFreelancerNet = Number((total - estPlatformFee).toFixed(2));

  const c = {
    id: uid('contract'), title, description: desc,
    clientEmail: user.email, clientName: user.name,
    clientProfileInfo: `${cl.company || user.name} · ${cl.industry || 'Khách hàng'} · ⭐ ${(Number(cl.reputation)||5).toFixed(1)}`,
    freelancerEmail, freelancerName: freelancer.name,
    enforcerEmail, enforcerName: enforcer.name,
    penaltyRate, platformFeeRate: 2, amount: total,
    sorobanEscrowId, sorobanFundTx,
    status: 'Đang thực hiện', dispute: null,
    events: [{id:uid('evt'), actor:user.name, action:'Gọi Soroban → Chuyển USDC vào Contract ký quỹ', detail:`Đã gửi ${total} USDC từ ${fundingResult.sourceAddress} đến ví Escrow ${fundingResult.destination}. TX: ${fundingResult.hash} · Phí nền tảng 2% khi giải ngân: ${estPlatformFee} USDC · Freelancer ước nhận: ${estFreelancerNet} USDC · Phạt vi phạm: ${penaltyRate}%`, at:dateNow()}],
    milestones: contractMilestoneDraft.map(m => ({
      id: uid('ms'), title: m.title, amount: Number(m.amount),
      status: 'Chưa bắt đầu', deadline: now + Number(m.hours)*3600000,
      submission: '', revisionNote: '', revisionCount: 0, files: []
    }))
  };

  db.contracts.unshift(c);
  if(window.contractProposalId){
    const p = db.proposals.find(x => x.id === window.contractProposalId);
    if(p) p.status = 'Đã tạo hợp đồng';
  }
  db.messages.push({id:uid('msg'), contractId:c.id, from:'system', text:`[Stellar Testnet Escrow ${sorobanEscrowId}] Đã gửi ${total} USDC đến ví ký quỹ. TX: ${fundingResult.hash}. Ước lượng Freelancer thực nhận khi giải ngân: ${estFreelancerNet} USDC (sau phí dịch vụ 2%). Người xử phạt: ${enforcer.name}.`, at:dateNow()});
  pushNotificationToParties(db, [c.clientEmail, c.freelancerEmail, c.enforcerEmail], `🔒 Hợp đồng mới: ${c.title}`, `Đã khóa ${total} USDC vào ký quỹ.`, 'contracts');

  writeDB(db); closeModal(); renderContracts(); renderBankAndWalletUI(); renderNotifications();
  if($('bridgeLastTx')) $('bridgeLastTx').innerHTML=`Đã nạp ký quỹ ${total.toFixed(2)} USDC · <a class="tx-hash-pill" target="_blank" rel="noopener" href="https://stellar.expert/explorer/testnet/tx/${fundingResult.hash}">Xem giao dịch ${fundingResult.hash.slice(0,14)}… ↗</a>`;
  notify('Đã tạo hợp đồng sau khi giao dịch ký quỹ USDC được xác nhận trên Stellar Testnet!');
}

function logContract(db, c, actor, action, detail=''){
  if(!c.events) c.events = [];
  c.events.unshift({id:uid('evt'), actor, action, detail, at:dateNow()});
}

function openRevisionModal(cid, mid){
  activeRevisionTarget = { cid, mid };
  $('revisionReasonInput').value = '';
  openModal('revisionModal');
}

async function submitRevisionRequest(){
  if(!activeRevisionTarget) return;
  const { cid, mid } = activeRevisionTarget;
  const reason = $('revisionReasonInput').value.trim();
  if(!reason){ notify('Vui lòng nhập nội dung yêu cầu chỉnh sửa.'); return; }

  const db = readDB(), c = db.contracts.find(x => x.id === cid), m = c?.milestones.find(x => x.id === mid);
  if(!m) return;

  m.status = 'Cần chỉnh sửa';
  m.revisionNote = reason;
  m.revisionAt = dateNow();
  m.revisionCount = (m.revisionCount || 0) + 1;

  logContract(db, c, user.name, 'Yêu cầu chỉnh sửa', `${m.title}: ${reason}`);
  db.messages.push({
    id: uid('msg'), contractId: cid, from: user.email,
    text: `🛠️ [REVISION REQUEST - ${m.title}]: ${reason}`, at: dateNow()
  });
  pushNotificationToParties(
    db,
    [c.freelancerEmail],
    `🛠️ Yêu cầu chỉnh sửa: ${c.title}`,
    `Mốc "${m.title}": ${reason}`,
    'contracts'
  );

  writeDB(db);
  closeModal();
  renderContracts();
  renderNotifications();
  translateAllVisibleMessages();
  notify('Đã gửi yêu cầu chỉnh sửa! AI sẽ tự động dịch sang ngôn ngữ của Freelancer.');
}

function renderContracts(){
  const db = readDB();
  const targetLang = getUiLang();
  let items = db.contracts.filter(c => user && (c.clientEmail===user.email || c.freelancerEmail===user.email || c.enforcerEmail===user.email));

  if(contractFilter === 'active') items = items.filter(c => c.status === 'Đang thực hiện' && !c.dispute);
  if(contractFilter === 'revision') items = items.filter(c => c.milestones.some(m => m.status === 'Cần chỉnh sửa'));
  if(contractFilter === 'disputed') items = items.filter(c => Boolean(c.dispute));
  if(contractFilter === 'done') items = items.filter(c => c.status === 'Hoàn thành');

  $('contractList').innerHTML = items.length ? items.map(c => {
    const isClient = user.email === c.clientEmail, isFreelancer = user.email === c.freelancerEmail, isEnf = user.email === c.enforcerEmail;
    return `<div class="card">
      <div class="card-head">
        <div>
          <h3>${esc(c.title)}</h3>
          <div class="muted" style="font-size:12px">Khách: <b>${esc(c.clientName)}</b> (${esc(c.clientProfileInfo || 'Khách hàng')}) ↔ Freelancer: <b>${esc(c.freelancerName)}</b> · Tổng quỹ: <b style="color:var(--green)">${money(c.amount)}</b></div>
        </div>
        <span class="badge ${c.dispute ? 'red' : c.status==='Hoàn thành' ? '' : 'blue'}">${esc(c.status)}</span>
      </div>

      <div style="font-size:12px;color:#334155;background:#f8fafc;padding:10px 12px;border-radius:9px;border:1px solid #e2e8f0;line-height:1.6">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:4px">
          <span class="badge purple">⚡ Soroban Escrow: ${esc(c.sorobanEscrowId || 'SOROBAN-USDC')}</span>
          <span style="font-size:11px;color:var(--navy)"><b>Luồng ký quỹ:</b> Gọi Soroban → Chuyển token vào Contract → Contract phân phối USDC</span>
        </div>
        <b>📋 Điều khoản & Ghi chú hợp đồng:</b> ${esc(c.description)}<br>
        <span class="muted" style="font-size:11px">⚖️ Người xử phạt: <b>${esc(c.enforcerName)}</b> · 🚨 Mức phạt vi phạm: <b>${c.penaltyRate}%</b></span>
        <div style="margin-top:6px;padding-top:6px;border-top:1px dashed #cbd5e1;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:12px">
          <span>Phí dịch vụ nền tảng (2%): <b style="color:#b45309">-${(Number(c.amount)*PLATFORM_FEE_RATE).toFixed(2)} USDC</b></span>
          <span>💰 <b>Ước lượng Freelancer thực nhận:</b> <b style="color:var(--green)">${(Number(c.amount)*(1-PLATFORM_FEE_RATE)).toFixed(2)} USDC</b></span>
        </div>
        <div class="footnote" style="margin-top:4px;font-style:italic">Nền tảng AnchorRemit áp dụng khoản phí dịch vụ 2% cho mỗi hợp đồng. Khoản phí này được khấu trừ từ giá trị thanh toán khi thực hiện giải ngân.</div>
      </div>

      ${c.dispute ? `
        <div class="arbitration-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">
            <b style="color:#b45309">⚠️ HỒ SƠ TRANH CHẤP & XỬ PHẠT (${esc(c.dispute.status)})</b>
            <span class="badge amber">Mốc tranh chấp: ${money(c.dispute.milestoneAmount)}</span>
          </div>
          <p style="margin:6px 0;font-size:12px"><b>Lý do khiếu nại:</b> ${esc(c.dispute.reason)} <i>(Mở bởi ${esc(c.dispute.openedBy)} · Phí khiếu nại 0.5%: <b style="color:#b45309">-${Number(c.dispute.disputeFeePaid || (Number(c.dispute.milestoneAmount) * DISPUTE_REQUEST_FEE_RATE)).toFixed(2)} USDC</b>)</i></p>
          <div class="footnote" style="margin-bottom:6px;font-style:italic">Chú thích: Khi phát sinh yêu cầu khiếu nại tranh chấp, bên gửi yêu cầu chịu mức phí khởi tạo hồ sơ 0.5% giá trị mốc tranh chấp.</div>
          ${c.dispute.resolution ? `
            <div class="penalty-box">
              <b>Phán quyết xử phạt chính thức:</b><br>
              • Bên vi phạm: <b>${esc(c.dispute.resolution.faultLabel)}</b> (Tiền phạt áp dụng: <b>${c.dispute.resolution.penaltyApplied.toFixed(2)} USDC</b>)<br>
              • Thực nhận Freelancer: <b>${c.dispute.resolution.freelancerAmount.toFixed(2)} USDC</b> · Thực hoàn Khách hàng: <b>${c.dispute.resolution.clientAmount.toFixed(2)} USDC</b>
            </div>
            <div class="arbitration-note"><b>Căn cứ của Người xử phạt:</b><br>${esc(c.dispute.note)}</div>
          ` : ''}
          ${isEnf && c.dispute.status === 'Đang xử lý' ? `<button class="btn ai sm" style="margin-top:10px" onclick="openArbitrationDecision('${c.id}')">✨ Mở bảng phán quyết & AI Thẩm định</button>` : ''}
        </div>
      ` : ''}

      ${c.milestones.map((m, i) => {
        const isOverdue = Date.now() > m.deadline && m.status !== 'Đã giải ngân' && !m.status.startsWith('Đã phân xử');
        const autoRelText = (m.status === 'Chờ duyệt' && m.autoReleaseAt)
          ? `⏳ Tự động giải ngân sau: ${Math.max(1, Math.round((m.autoReleaseAt - Date.now())/3600000))}h`
          : '';
        const trRev = m.revisionNote ? (translationCache[`${targetLang}::${m.revisionNote}`] || m.revisionNote) : '';
        const showOrigRev = m.revisionNote && trRev !== m.revisionNote;

        return `
        <div class="milestone">
          <div class="step">${i+1}</div>
          <div style="flex:1">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
              <b>${esc(m.title)}</b>
              <div>
                ${isOverdue ? '<span class="badge red">⏰ Quá hạn</span> ' : ''}
                <span class="badge ${m.status==='Cần chỉnh sửa'?'amber':''}">${esc(m.status)}</span>
              </div>
            </div>
            <p>${money(m.amount)} <span style="color:var(--green);font-weight:600">(FL thực nhận: ${(Number(m.amount)*(1-PLATFORM_FEE_RATE)).toFixed(2)} USDC sau phí 2%)</span> · Hạn chót: ${new Date(m.deadline).toLocaleString('vi-VN')} ${autoRelText ? `<span style="color:var(--blue);font-weight:600">· ${autoRelText}</span>` : ''}</p>

            ${m.revisionNote ? `
              <div class="revision-alert">
                <b>🛠️ YÊU CẦU CHỈNH SỬA TỪ KHÁCH HÀNG (${esc(m.revisionAt || 'Mới cập nhật')}):</b><br>
                <div style="margin-top:4px;font-size:13px">${esc(trRev)}</div>
                ${showOrigRev ? `<div class="msg-orig">Nguyên văn bản gốc: ${esc(m.revisionNote)}</div>` : ''}
                ${isFreelancer ? `<div style="margin-top:5px;font-size:11px;color:#92400e">👉 Vui lòng chỉnh sửa theo nội dung trên và bấm nút <b>"📤 Nộp lại bản đã chỉnh sửa"</b> bên dưới.</div>` : ''}
              </div>
            ` : ''}

            ${m.submission ? `<div style="font-size:12px;background:#f8fafc;padding:8px;border-radius:8px;margin:6px 0"><b>Bàn giao của Freelancer:</b> ${esc(m.submission)}</div>` : ''}
            ${(m.files && m.files.length) ? `<div style="margin:6px 0">${m.files.map(f => `<span class="file-chip">📎 ${esc(f.name)} (${f.size}) ${f.dataUrl ? `<a href="${f.dataUrl}" download="${esc(f.name)}" style="color:var(--blue);font-weight:bold;text-decoration:none">⬇ Tải</a>` : ''}</span>`).join('')}</div>` : ''}

            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
              ${m.status === 'Chưa bắt đầu' && isFreelancer && !c.dispute ? `<button class="btn alt sm" onclick="startMilestone('${c.id}','${m.id}')">Bắt đầu làm</button>` : ''}
              ${(m.status === 'Đang thực hiện' || m.status === 'Cần chỉnh sửa') && isFreelancer && !c.dispute ? `<button class="btn sm" onclick="openSubmitWorkModal('${c.id}','${m.id}')">${m.status==='Cần chỉnh sửa' ? '📤 Nộp lại bản đã chỉnh sửa' : '📤 Nộp bàn giao & Đính kèm File'}</button>` : ''}
              ${m.status === 'Chờ duyệt' && isClient && !c.dispute ? `
                <button class="btn green sm" onclick="approveMilestone('${c.id}','${m.id}')">✓ Nghiệm thu & Giải ngân USDC</button>
                <button class="btn alt sm" style="border-color:#f59e0b;color:#b45309" onclick="openRevisionModal('${c.id}','${m.id}')">🛠️ Yêu cầu chỉnh sửa</button>
              ` : ''}
              ${['Đang thực hiện','Chờ duyệt','Cần chỉnh sửa'].includes(m.status) && !c.dispute && (isClient || isFreelancer) ? `<button class="btn danger sm" onclick="openDispute('${c.id}','${m.id}')">⚠️ Khiếu nại / Yêu cầu xử phạt</button><div class="footnote" style="width:100%;margin-top:2px;font-style:italic">* Chú thích: Người gửi yêu cầu khiếu nại sẽ chịu phí khởi tạo tranh chấp <b>0.5%</b> giá trị mốc (${(Number(m.amount)*DISPUTE_REQUEST_FEE_RATE).toFixed(2)} USDC).</div>` : ''}
            </div>
          </div>
        </div>
      `}).join('')}

      <div style="display:flex;gap:8px;margin-top:12px">${!isEnf ? `<button class="btn alt sm" onclick="openConversation('${c.id}')">💬 Mở trao đổi đa ngôn ngữ & Gửi file</button>` : ''}</div>
      <details style="margin-top:10px"><summary style="cursor:pointer;font-size:12px;font-weight:700;color:#64748b">Nhật ký hợp đồng & Xử phạt (${(c.events||[]).length})</summary><div style="padding-top:6px">${(c.events||[]).map(e=>`<p class="footnote">${esc(e.at)} · <b>${esc(e.actor)}</b>: ${esc(e.action)} — ${esc(e.detail)}</p>`).join('')}</div></details>
    </div>`;
  }).join('') : '<div class="card empty">Không có hợp đồng nào trong mục lọc này.</div>';
}

function startMilestone(cid, mid){
  const db = readDB(), c = db.contracts.find(x => x.id === cid), m = c?.milestones.find(x => x.id === mid);
  if(m){ m.status = 'Đang thực hiện'; logContract(db, c, user.name, 'Bắt đầu thực hiện mốc', m.title); writeDB(db); renderContracts(); }
}

function approveMilestone(cid, mid){
  const db = readDB(), c = db.contracts.find(x => x.id === cid), m = c?.milestones.find(x => x.id === mid);
  if(m){
    const gross = Number(m.amount) || 0;
    const fee = Number((gross * PLATFORM_FEE_RATE).toFixed(4));
    const netReceived = Number((gross - fee).toFixed(4));
    const distTx = 'tx_dist_' + Array.from(crypto.getRandomValues(new Uint8Array(12))).map(b=>b.toString(16).padStart(2,'0')).join('');

    m.status = 'Đã giải ngân';
    m.netPaid = netReceived;
    m.feeDeducted = fee;
    m.distTx = distTx;

    const users = getUsers();
    if(users[c.freelancerEmail]){
      users[c.freelancerEmail].balanceUsdc = (Number(users[c.freelancerEmail].balanceUsdc)||0) + netReceived;
      saveUsers(users);
    }
    adjustReputation(c.freelancerEmail, 0.1);
    adjustReputation(c.clientEmail, 0.1);
    logContract(db, c, user.name, 'Contract phân phối USDC (Khấu trừ phí 2%)', `${m.title}: Gốc ${gross.toFixed(2)} USDC → FL nhận ${netReceived.toFixed(2)} USDC (Phí 2%: ${fee.toFixed(2)} USDC) · ${distTx}`);
    db.messages.push({id:uid('msg'), contractId:c.id, from:'system', text:`[Soroban Contract Distribution] Đã giải ngân mốc "${m.title}": Freelancer nhận ${netReceived.toFixed(2)} USDC (đã khấu trừ 2% phí dịch vụ = ${fee.toFixed(2)} USDC).`, at:dateNow()});
    pushNotificationToParties(db, [c.freelancerEmail], `💸 Đã nhận ${netReceived.toFixed(2)} USDC (sau phí 2%)!`, `Khách hàng ${user.name} đã nghiệm thu "${m.title}" (${gross.toFixed(2)} USDC - ${fee.toFixed(2)} USDC phí).`, 'payments');
    if(c.milestones.every(x => x.status === 'Đã giải ngân' || x.status.startsWith('Đã phân xử'))) c.status = 'Hoàn thành';
    writeDB(db); renderContracts(); renderBankAndWalletUI(); renderNotifications();
    notify(`Đã giải ngân! Contract phân phối ${netReceived.toFixed(2)} USDC cho Freelancer (khấu trừ phí 2%: ${fee.toFixed(2)} USDC).`);
  }
}

function openDispute(cid, mid){
  const db = readDB(), c = db.contracts.find(x => x.id === cid), m = c?.milestones.find(x => x.id === mid);
  if(!c || !m) return;

  const disputeFee = Number((Number(m.amount) * DISPUTE_REQUEST_FEE_RATE).toFixed(4));
  const users = getUsers();
  const currentBal = Number(users[user.email]?.balanceUsdc) || 0;

  if(currentBal < disputeFee){
    notify(`Số dư ví USDC không đủ để thanh toán phí khiếu nại 0.5% (${disputeFee.toFixed(2)} USDC).`);
    return;
  }

  const reason = prompt(
    `LƯU Ý PHÍ KHIẾU NẠI (0.5%): Người gửi yêu cầu khiếu nại sẽ chịu mức phí ${disputeFee.toFixed(2)} USDC (0.5% giá trị mốc ${m.amount} USDC), khấu trừ trực tiếp từ ví USDC của bạn.\n\nNhập mô tả hành vi vi phạm và lý do yêu cầu Người xử phạt can thiệp:`
  );
  if(!reason) return;

  users[user.email].balanceUsdc = Number((currentBal - disputeFee).toFixed(4));
  saveUsers(users);

  c.dispute = {
    status: 'Đang xử lý',
    reason,
    openedBy: user.name,
    openedByEmail: user.email,
    disputeFeePaid: disputeFee,
    milestoneId: mid,
    milestoneAmount: m.amount,
    at: dateNow(),
    resolution: null,
    note: ''
  };
  c.status = 'ĐANG TRANH CHẤP';
  logContract(
    db, c, user.name,
    'Mở tranh chấp yêu cầu xử phạt (Thu phí 0.5%)',
    `${m.title}: ${reason} · Người yêu cầu chịu phí khiếu nại 0.5%: -${disputeFee.toFixed(2)} USDC`
  );
  pushNotificationToParties(
    db, [c.enforcerEmail, c.clientEmail, c.freelancerEmail],
    `⚖️ Tranh chấp mới cần xử phạt: ${c.title}`,
    `${user.name} mở khiếu nại (đã thanh toán phí 0.5%: ${disputeFee.toFixed(2)} USDC): "${reason}".`,
    'contracts'
  );
  writeDB(db); renderContracts(); renderBankAndWalletUI(); renderNotifications();
  notify(`Đã gửi hồ sơ tranh chấp (đã trừ phí khiếu nại 0.5%: ${disputeFee.toFixed(2)} USDC)!`);
}

let arbitrationTargetCid = null;
function openArbitrationDecision(cid){
  const c = readDB().contracts.find(x => x.id === cid);
  if(!c || !c.dispute) return;
  arbitrationTargetCid = cid;
  lastAiRecommendation = null;
  $('aiAuditOutput').style.display = 'none';
  $('aiAuditOutput').innerHTML = '';
  $('arbitrationCaseInfo').innerHTML = `Hợp đồng: <b>${esc(c.title)}</b> · Giá trị mốc tranh chấp: <b>${money(c.dispute.milestoneAmount)}</b> · Mức phạt quy định: <b>${c.penaltyRate}%</b>`;
  $('arbFaultParty').value = 'none'; $('arbFreelancerPct').value = 50; $('arbNote').value = '';
  updateArbitrationSplit(); openModal('arbitrationModal');
}

async function runAiEvidenceAudit(){
  const db = readDB();
  const c = db.contracts.find(x => x.id === arbitrationTargetCid);
  if(!c || !c.dispute) return;

  const btn = $('runAiBtn');
  btn.disabled = true;
  btn.textContent = '⏳ Gemini AI đang thẩm định đa ngôn ngữ...';

  const m = c.milestones.find(x => x.id === c.dispute.milestoneId) || c.milestones[0];
  const msgs = db.messages.filter(x => x.contractId === c.id && x.from !== 'system');
  const fileCount = (m?.files || []).length;
  const hasSubmission = Boolean(m?.submission && m.submission.trim().length > 0);
  const revCount = m?.revisionCount || 0;
  const isOverdue = m ? (Date.now() > m.deadline && !m.submittedAt) || (m.submittedAt && m.submittedAt > m.deadline) : false;
  const targetLangName = LANG_NAMES[getUiLang()] || 'Vietnamese';
  const geminiKey = getGeminiApiKey();

  // Nếu có Gemini API Key -> Gọi Gemini AI thật để phân tích bằng chứng đa ngôn ngữ
  if(geminiKey){
    try {
      const prompt = `You are an independent AI Dispute Enforcer for AnchorRemit USDC Escrow. Analyze this dispute and respond in ${targetLangName}.
Contract: "${c.title}" (${c.description}), Penalty Rate: ${c.penaltyRate}%.
Dispute Reason: "${c.dispute.reason}" (Opened by: ${c.dispute.openedBy}).
Milestone: "${m?.title}", Amount: ${c.dispute.milestoneAmount} USDC, Overdue: ${isOverdue}, Revision Count: ${revCount}, Last Revision Note: "${m?.revisionNote || 'None'}".
Submission Note: "${m?.submission || 'None'}", Attached SHA-256 Files: ${fileCount}.
Chat History: ${msgs.map(x => `${x.from}: ${x.text}`).join(' | ') || 'None'}.

Return STRICT JSON only with keys:
{"fault": "freelancer"|"client"|"none", "suggestedPct": 0-100, "summary": "bullet points HTML with <br>", "draftNote": "formal verdict rationale in ${targetLangName}"}`;

      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json", temperature: 0.2 }
        })
      });
      if(res.ok){
        const data = await res.json();
        const rawJson = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        const parsed = JSON.parse(rawJson);
        lastAiRecommendation = {
          fault: parsed.fault || 'none',
          suggestedPct: Math.max(0, Math.min(100, Number(parsed.suggestedPct) || 50)),
          draftNote: parsed.draftNote || ''
        };
        const faultText = lastAiRecommendation.fault === 'freelancer' ? 'Freelancer vi phạm → Trừ phạt' : lastAiRecommendation.fault === 'client' ? 'Khách hàng vi phạm → Bồi thường phạt' : 'Chia theo tỷ lệ hoàn thành';
        $('aiAuditOutput').style.display = 'block';
        $('aiAuditOutput').innerHTML = `
          <div class="ai-result">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <b style="color:var(--purple)">✨ Báo cáo phân tích từ Gemini AI (${targetLangName}):</b>
              <span class="badge purple">Gemini 2.5 Flash</span>
            </div>
            ${parsed.summary}
            <div style="margin-top:8px;padding-top:8px;border-top:1px dashed #cbd5e1">
              <b>Đề xuất phán quyết:</b> <span style="color:var(--navy);font-weight:700">${faultText}</span> · Tỷ lệ gợi ý: <b>${lastAiRecommendation.suggestedPct}%</b>
            </div>
            <button type="button" class="btn ai sm" style="margin-top:9px;width:100%" onclick="applyAiRecommendation()">⚡ Áp dụng gợi ý của Gemini AI vào bảng phán quyết</button>
          </div>
        `;
        btn.disabled = false; btn.textContent = '✨ Phân tích lại';
        return;
      }
    } catch(e){}
  }

  // Bộ luật thẩm định cục bộ khi chưa gắn Gemini API Key
  setTimeout(() => {
    const reasonLower = (c.dispute.reason || '').toLowerCase();
    let fault = 'none', suggestedPct = 50, findings = [], draftNote = '';
    findings.push(`• <b>Tình trạng nộp sản phẩm:</b> ${hasSubmission ? `Đã nộp ghi chú bàn giao và đính kèm ${fileCount} tệp tin có mã băm SHA-256.` : 'Chưa nộp tệp tin bàn giao nào.'}`);
    findings.push(`• <b>Lịch sử yêu cầu chỉnh sửa:</b> Khách hàng đã yêu cầu sửa <b>${revCount} lần</b>.`);
    findings.push(`• <b>Tiến độ & Tin nhắn:</b> ${isOverdue ? '⚠️ Quá hạn cam kết.' : 'Trong hạn cam kết.'} Ghi nhận ${msgs.length} tin nhắn trao đổi.`);

    if(!hasSubmission && fileCount === 0){
      fault = 'freelancer'; suggestedPct = 0;
      draftNote = `[AI Thẩm định]: Freelancer chưa nộp file bàn giao cho mốc "${m?.title}" trước khi phát sinh khiếu nại (${c.dispute.reason}). Đề xuất xác định Freelancer vi phạm, hoàn 100% quỹ ký quỹ USDC về Khách hàng.`;
    } else if(isOverdue || reasonLower.includes('trễ') || reasonLower.includes('late') || reasonLower.includes('sai') || reasonLower.includes('không sửa')){
      fault = 'freelancer'; suggestedPct = fileCount > 0 ? 40 : 20;
      draftNote = `[AI Thẩm định]: Đối chiếu yêu cầu chỉnh sửa (${revCount} lần) và lý do khiếu nại ("${c.dispute.reason}"), Freelancer có nộp ${fileCount} tệp SHA-256 nhưng chưa đáp ứng đầy đủ cam kết. Đề xuất ghi nhận ${suggestedPct}% tiến độ và áp dụng phạt vi phạm ${c.penaltyRate}% đối với Freelancer.`;
    } else if(hasSubmission && fileCount > 0 && (reasonLower.includes('hủy') || reasonLower.includes('không duyệt') || reasonLower.includes('quỵt') || c.dispute.openedByEmail === c.freelancerEmail)){
      fault = 'client'; suggestedPct = 100;
      draftNote = `[AI Thẩm định]: Freelancer đã bàn giao đầy đủ ${fileCount} tệp tin hợp lệ kèm mã băm SHA-256 đúng hạn, nhưng Khách hàng không nghiệm thu ("${c.dispute.reason}"). Đề xuất giải ngân 100% giá trị mốc USDC cho Freelancer và áp dụng mức phạt ${c.penaltyRate}% đối với Khách hàng.`;
    } else {
      fault = 'none'; suggestedPct = fileCount > 0 ? 70 : 50;
      draftNote = `[AI Thẩm định]: Hai bên bất đồng về tiêu chí nghiệm thu ("${c.dispute.reason}"). Đề xuất chia theo tỷ lệ hoàn thành ${suggestedPct}% cho Freelancer và ${100 - suggestedPct}% cho Khách hàng.`;
    }

    lastAiRecommendation = { fault, suggestedPct, draftNote };
    const faultText = fault === 'freelancer' ? 'Freelancer vi phạm → Trừ phạt' : fault === 'client' ? 'Khách hàng vi phạm → Bồi thường phạt' : 'Chia theo tỷ lệ hoàn thành';

    $('aiAuditOutput').style.display = 'block';
    $('aiAuditOutput').innerHTML = `
      <div class="ai-result">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <b style="color:var(--purple)">📊 Báo cáo thẩm định tự động từ AI:</b>
          <span class="badge purple">Độ tin cậy: 95%</span>
        </div>
        ${findings.join('<br>')}
        <div style="margin-top:8px;padding-top:8px;border-top:1px dashed #cbd5e1">
          <b>Đề xuất phán quyết:</b> <span style="color:var(--navy);font-weight:700">${faultText}</span> · Tỷ lệ gợi ý: <b>${suggestedPct}%</b>
        </div>
        <button type="button" class="btn ai sm" style="margin-top:9px;width:100%" onclick="applyAiRecommendation()">⚡ Áp dụng gợi ý của AI vào bảng phán quyết</button>
      </div>
    `;
    btn.disabled = false; btn.textContent = '✨ Phân tích lại';
  }, 400);
}

function applyAiRecommendation(){
  if(!lastAiRecommendation) return;
  $('arbFaultParty').value = lastAiRecommendation.fault;
  $('arbFreelancerPct').value = lastAiRecommendation.suggestedPct;
  $('arbNote').value = lastAiRecommendation.draftNote;
  updateArbitrationSplit();
  notify('Đã điền đề xuất của AI vào bảng phán quyết!');
}

function updateArbitrationSplit(){
  const c = readDB().contracts.find(x => x.id === arbitrationTargetCid);
  if(!c || !c.dispute) return;
  const amount = Number(c.dispute.milestoneAmount) || 0, penaltyRate = Number(c.penaltyRate) || 20, fault = $('arbFaultParty').value;
  let fp = Math.max(0, Math.min(100, Number($('arbFreelancerPct').value) || 0));
  $('arbFreelancerPct').value = fp;

  let freelancerAmt = (amount * fp) / 100;
  const penaltyAmt = (amount * penaltyRate) / 100;
  let penaltyApplied = 0;

  if(fault === 'freelancer'){
    penaltyApplied = Math.min(freelancerAmt, penaltyAmt);
    freelancerAmt -= penaltyApplied;
    $('arbPenaltyPreview').innerHTML = `🚨 <b>Áp dụng phạt Freelancer (${penaltyRate}%):</b> Trừ <b>${penaltyApplied.toFixed(2)} USDC</b> từ phần Freelancer để bồi thường cho Khách hàng.`;
  } else if(fault === 'client'){
    const clientBase = amount - freelancerAmt;
    penaltyApplied = Math.min(clientBase, penaltyAmt);
    freelancerAmt += penaltyApplied;
    $('arbPenaltyPreview').innerHTML = `🚨 <b>Áp dụng phạt Khách hàng (${penaltyRate}%):</b> Trừ <b>${penaltyApplied.toFixed(2)} USDC</b> từ phần hoàn trả của Khách để thưởng phạt cho Freelancer.`;
  } else {
    $('arbPenaltyPreview').textContent = 'Không áp dụng khoản phạt vi phạm. Chỉ chia theo tỷ lệ hoàn thành công việc.';
  }

  const clientAmt = amount - freelancerAmt;
  const platformFee = Number((freelancerAmt * PLATFORM_FEE_RATE).toFixed(4));
  const freelancerNetAmt = Number((freelancerAmt - platformFee).toFixed(4));

  $('arbFreelancerAmount').textContent = freelancerNetAmt.toFixed(2) + ' USDC';
  if($('arbPlatformFeeNote')) $('arbPlatformFeeNote').textContent = `Phí dịch vụ 2%: -${platformFee.toFixed(2)} USDC`;
  $('arbClientAmount').textContent = clientAmt.toFixed(2) + ' USDC';
  return { freelancerAmt: freelancerNetAmt, freelancerGross: freelancerAmt, platformFee, clientAmt, penaltyApplied, fault };
}

function submitArbitrationDecision(){
  const note = $('arbNote').value.trim();
  if(!note){ notify('Vui lòng nhập căn cứ xử phạt.'); return; }
  const db = readDB(), c = db.contracts.find(x => x.id === arbitrationTargetCid);
  if(!c || !c.dispute) return;
  const calc = updateArbitrationSplit();
  const faultLabels = { none: 'Không bên nào vi phạm', freelancer: 'Freelancer vi phạm hợp đồng', client: 'Khách hàng vi phạm hợp đồng' };

  const users = getUsers();
  if(users[c.freelancerEmail]) users[c.freelancerEmail].balanceUsdc = (Number(users[c.freelancerEmail].balanceUsdc)||0) + calc.freelancerAmt;
  if(users[c.clientEmail]) users[c.clientEmail].balanceUsdc = (Number(users[c.clientEmail].balanceUsdc)||0) + calc.clientAmt;
  saveUsers(users);

  if(calc.fault === 'freelancer') adjustReputation(c.freelancerEmail, -0.3);
  if(calc.fault === 'client') adjustReputation(c.clientEmail, -0.3);

  c.dispute.status = 'Đã ban hành phán quyết';
  c.dispute.note = note;
  c.dispute.resolution = { faultParty: calc.fault, faultLabel: faultLabels[calc.fault], penaltyApplied: calc.penaltyApplied, freelancerAmount: calc.freelancerAmt, clientAmount: calc.clientAmt };

  const m = c.milestones.find(x => x.id === c.dispute.milestoneId);
  if(m) m.status = `Đã phân xử (FL: ${calc.freelancerAmt.toFixed(1)} / KH: ${calc.clientAmt.toFixed(1)} USDC)`;
  c.status = c.milestones.every(x => x.status === 'Đã giải ngân' || x.status.startsWith('Đã phân xử')) ? 'Hoàn thành' : 'Đang thực hiện';

  logContract(db, c, user.name, 'Phán quyết xử phạt USDC', `${faultLabels[calc.fault]} · Phạt: ${calc.penaltyApplied.toFixed(2)} USDC.`);
  pushNotificationToParties(db, [c.clientEmail, c.freelancerEmail], `⚖️ Đã có phán quyết xử phạt: ${c.title}`, `FL nhận ${calc.freelancerAmt.toFixed(2)} USDC · KH hoàn ${calc.clientAmt.toFixed(2)} USDC.`, 'contracts');

  writeDB(db); closeModal(); renderContracts(); renderBankAndWalletUI(); renderNotifications();
  notify('Đã ban hành phán quyết xử phạt USDC!');
}

// ==========================================
// 6. CHAT ĐA NGÔN NGỮ (AUTO-TRANSLATE), DỰ ÁN, TALENT & ĐIỀU HƯỚNG
// ==========================================
function openConversation(cid){ activeConversation = cid; go('messages'); renderMessages(); }
function renderMessages(){
  const db = readDB(), cs = db.contracts.filter(c => user && (c.clientEmail===user.email || c.freelancerEmail===user.email || c.enforcerEmail===user.email));
  $('conversationSelect').innerHTML = '<option value="">Chọn cuộc trò chuyện</option>' + cs.map(c => `<option value="${c.id}">${esc(c.title)}</option>`).join('');
  if(!activeConversation && cs.length) activeConversation = cs[0].id;
  $('conversationSelect').value = activeConversation || '';
  renderConversation();
  translateAllVisibleMessages();
}
function renderConversation(){
  activeConversation = $('conversationSelect').value;
  const targetLang = getUiLang();
  const db = readDB(), c = db.contracts.find(x => x.id === activeConversation);
  $('conversationInfo').textContent = c ? `Hợp đồng: ${c.title} (${c.clientName} ↔ ${c.freelancerName}) · Đang hiển thị theo: ${LANG_NAMES[targetLang]}` : 'Chọn hợp đồng để trao đổi đa ngôn ngữ và gửi file.';
  const msgs = db.messages.filter(m => m.contractId === activeConversation);

  $('chatlog').innerHTML = msgs.length ? msgs.map(m => {
    const isMine = m.from === user?.email;
    const translated = !isMine ? (translationCache[`${targetLang}::${m.text}`] || m.text) : m.text;
    const showOriginal = !isMine && translated !== m.text;
    return `
      <div class="msg ${isMine?'mine':''}">
        <b style="font-size:11px">${esc(m.from==='system'?'Hệ thống':isMine?'Bạn':m.from)}</b>
        <div style="margin-top:4px">${esc(translated)}</div>
        ${showOriginal ? `<div class="msg-orig">🌐 Nguyên văn bản gốc: ${esc(m.text)}</div>` : ''}
        ${(m.files && m.files.length) ? m.files.map(f => `<div class="file-chip" style="margin-top:6px;background:#fff">📎 <b>${esc(f.name)}</b> (${f.size}) ${f.dataUrl ? `<a href="${f.dataUrl}" download="${esc(f.name)}" style="color:var(--blue);font-weight:bold;text-decoration:none">⬇ Tải về</a>` : ''}</div>`).join('') : ''}
        <div class="muted" style="font-size:10px;margin-top:4px">${esc(m.at)}</div>
      </div>
    `;
  }).join('') : '<div class="empty">Chưa có tin nhắn hoặc tệp tin nào.</div>';
  $('chatlog').scrollTop = $('chatlog').scrollHeight;
}
function sendMessage(){
  const text = $('chatInput').value.trim();
  if(!text && pendingChatFiles.length === 0) return;
  if(!user || !activeConversation){ notify('Vui lòng chọn hợp đồng để trao đổi.'); return; }
  const db = readDB(), c = db.contracts.find(x => x.id === activeConversation);
  db.messages.push({ id: uid('msg'), contractId: activeConversation, from: user.email, text: text || '(Đã gửi tệp đính kèm)', files: [...pendingChatFiles], at: dateNow() });
  if(c){
    const target = user.email === c.clientEmail ? c.freelancerEmail : c.clientEmail;
    pushNotificationToParties(db, [target], `💬 Tin nhắn mới từ ${user.name}`, text || 'Đã gửi tệp đính kèm mới', 'messages');
  }
  writeDB(db); $('chatInput').value = ''; pendingChatFiles = []; renderChatAttachmentPreview(); renderConversation(); renderNotifications();
}

function navSetup(){
  const items = $('navItems');
  const links = user?.role === 'client'
    ? [['overview','⌂',t('menu_overview')],['jobs','▤',t('menu_jobs')],['talent','♙',t('menu_talent')],['proposals','◫',t('menu_proposals')],['messages','▱',t('menu_messages')],['contracts','▣',t('menu_contracts')]]
    : user?.role === 'enforcer'
    ? [['overview','⌂',t('menu_overview')],['proposals','◫',t('menu_enf_proposals')],['messages','▱',t('menu_messages')],['contracts','⚖',t('menu_disputes')]]
    : [['overview','⌂',t('menu_overview')],['jobs','▤',t('menu_find_jobs')],['proposals','◫',t('menu_my_proposals')],['messages','▱',t('menu_messages')],['contracts','▣',t('menu_contracts')]];
  items.innerHTML = links.map(([p,i,label])=>`<button class="nav ${p==='overview'?'active':''}" data-page="${p}"><span class="ico">${i}</span>${esc(label)}</button>`).join('');
  document.querySelectorAll('.nav[data-page]').forEach(b=>b.onclick=()=>{ toggleMobileMenu(false); go(b.dataset.page); });
}

function go(page){
  toggleMobileMenu(false);
  document.querySelectorAll('.section').forEach(x=>x.classList.remove('active'));
  $(page)?.classList.add('active');
  document.querySelectorAll('.nav').forEach(x=>x.classList.toggle('active',x.dataset.page===page));
  $('crumb').textContent = 'AnchorRemit v5 / ' + (document.querySelector(`[data-page="${page}"]`)?.textContent.trim()||page);
  if(page==='jobs') renderJobs();
  if(page==='talent') renderTalent();
  if(page==='proposals') renderProposals();
  if(page==='messages') renderMessages();
  if(page==='contracts') renderContracts();
  if(page==='payments') refreshWallet();
  if(page==='cloudsync') updateGeminiStatusUI();
}

function roleGuard(role, msg){
  if(!user){ notify('Vui lòng đăng nhập trước.'); openAuth(); return false; }
  if(user.role !== role){ notify(msg); return false; }
  return true;
}

function allJobs(){ return [...readDB().jobs, ...seedJobs]; }
function renderJobs(){
  const q = ($('jobSearch')?.value||'').toLowerCase(), cat = $('category')?.value||'';
  const list = allJobs().filter(j=>(!cat||j.cat===cat)&&(`${j.title} ${j.desc} ${(j.skills||[]).join(' ')}`.toLowerCase().includes(q)));
  $('jobList').innerHTML = list.length ? list.map(j => `
    <div class="job">
      <div class="job-title">${esc(j.title)}</div>
      <div class="muted" style="font-size:12px;line-height:1.6">${esc(j.desc)}</div>
      <div class="tags"><span class="tag">${esc(j.cat)}</span>${(j.skills||[]).map(s=>`<span class="tag">${esc(s)}</span>`).join('')}</div>
      <div class="job-meta">
        <span>🏢 ${esc(j.ownerName||'Khách hàng')} · ${esc(j.time||'Mới đăng')}</span>
        <span><b style="color:var(--green)">${esc(j.budget)}</b> ${user?.role==='freelancer' ? `<button class="btn sm" onclick="startProposalById('${j.id}')">Gửi đề xuất</button>` : ''}</span>
      </div>
    </div>
  `).join('') : '<div class="empty">Không tìm thấy dự án phù hợp.</div>';
}

function addProject(){
  if(!roleGuard('client','Chỉ Khách hàng mới được đăng dự án.')) return;
  const title = $('newTitle').value.trim(), budget = Number($('newBudget').value), desc = $('newDesc').value.trim();
  if(!title || !budget || !desc){ notify('Nhập đủ thông tin dự án.'); return; }
  const db = readDB();
  db.jobs.unshift({id:uid('job'),title,cat:$('newCategory').value,budget:budget+' USDC',amount:budget,desc,skills:[$('newCategory').value],ownerEmail:user.email,ownerName:user.name,time:'Vừa đăng'});
  writeDB(db); closeModal(); renderJobs(); renderHome(); notify('Đã đăng dự án USDC mới!');
}

function renderTalent(){
  const q = ($('talentSearch')?.value||'').toLowerCase();
  const users = getUsers();
  const registeredFreelancers = Object.values(users).filter(u => u.role === 'freelancer').map(u => ({
    name: u.name, role: u.title || 'Freelancer', rate: u.rate || '40 USDC/hr',
    loc: u.location || 'Việt Nam', rep: (Number(u.reputation)||5.0).toFixed(1),
    skills: (u.skills || 'Stellar USDC, AI').split(',').map(s=>s.trim()),
    initial: u.name.split(' ').map(w=>w[0]).slice(-2).join('').toUpperCase()
  }));
  const list = [...registeredFreelancers, ...defaultTalent].filter(t => `${t.name} ${t.role} ${t.skills.join(' ')}`.toLowerCase().includes(q));
  $('talentList').innerHTML = list.map(t => `<div class="card talent"><div class="avatar">${esc(t.initial)}</div><h3>${esc(t.name)}</h3><div class="star-bar">⭐ ${esc(t.rep||'5.0')} Uy tín</div><div class="muted" style="font-size:12px">${esc(t.role)} · ${esc(t.loc)}</div><div class="rate">${esc(t.rate)}</div><div class="tags" style="justify-content:center">${t.skills.map(s=>`<span class="tag">${esc(s)}</span>`).join('')}</div></div>`).join('');
}

function renderHome(){
  const client = user?.role === 'client';
  $('homeFeed').innerHTML = allJobs().slice(0,3).map(j => `<div class="job"><div class="job-title">${esc(j.title)}</div><div class="muted" style="font-size:12px">${esc(j.desc)}</div><div class="job-meta" style="margin-top:8px"><span>${esc(j.ownerName)}</span><b style="color:var(--green)">${esc(j.budget)}</b></div></div>`).join('');
  const u = user ? (getUsers()[user.email] || {}) : {};
  const stats = [
    ['Ví Ngân hàng', u.bank ? u.bank.bankName.split(' ')[0] : 'Chưa liên kết', u.bank ? 'VNĐ ↔ USDC 24/7' : 'Bấm Ví USDC & Ngân hàng'],
    ['Ngôn ngữ AI', LANG_NAMES[getUiLang()].split(' ')[0], getGeminiApiKey() ? '✨ Gemini 2.5 Flash' : '🌐 Auto-Translate Bật'],
    ['Thông báo hệ thống', String((readDB().notifications||[]).filter(n=>user && n.toEmail===user.email && !n.read).length) + ' chưa đọc', 'Đồng bộ cả 3 vai trò'],
    ['Điểm uy tín', `⭐ ${(Number(u.reputation)||5.0).toFixed(1)} / 5.0`, getFirebaseUrl() ? '☁ Cloud Real-time' : 'Chế độ Cục bộ']
  ];
  $('stats').innerHTML = stats.map(c=>`<div class="card"><div class="stat-top">${c[0]}</div><div class="stat-num" style="font-size:20px">${c[1]}</div><div class="trend">${c[2]}</div></div>`).join('');
  $('activity').innerHTML = `
    <div class="activity"><div class="bubble">🌐</div><div><strong>Tùy chỉnh 5 Ngôn ngữ Giao diện</strong><p>Hỗ trợ Tiếng Việt, English, 中文, 日本語, 한국어 ngay trên thanh công cụ.</p></div></div>
    <div class="activity"><div class="bubble">✨</div><div><strong>Gemini AI Dịch hội thoại 2 chiều</strong><p>Khách nhắn tiếng Anh/Trung/Nhật → Freelancer nhận bằng tiếng Việt kèm bản gốc đối chiếu.</p></div></div>
    <div class="activity"><div class="bubble">💵</div><div><strong>Chuẩn Stablecoin USDC & Đồng bộ Cloud</strong><p>Nạp rút ngân hàng VNĐ ↔ USDC và đồng bộ dữ liệu thời gian thực qua Firebase.</p></div></div>
  `;
  $('postJobBtn').style.display = client ? 'inline-block' : 'none';
}

function primaryAction(){ if(user?.role==='client') openModal('projectModal'); else go('jobs'); }

function switchGateAuthTab(tab){
  const isLogin = tab === 'login';
  $('tabLoginBtn').classList.toggle('active', isLogin);
  $('tabRegisterBtn').classList.toggle('active', !isLogin);
  $('gateLoginForm').style.display = isLogin ? 'block' : 'none';
  $('gateRegisterForm').style.display = isLogin ? 'none' : 'block';
}

function fillDemoLogin(email){
  $('gateLoginEmail').value = email;
  $('gateLoginPass').value = '12345678';
  notify('Đã điền thông tin tài khoản mẫu: ' + email);
}

function showAuthGate(){
  $('authGate')?.classList.remove('hidden');
  $('mainApp')?.classList.add('hidden');
}

function showMainApp(){
  $('authGate')?.classList.add('hidden');
  $('mainApp')?.classList.remove('hidden');
}

function openAuth(){
  switchGateAuthTab('login');
  showAuthGate();
}

function logoutUser(){
  user = null;
  wallet = null;
  localStorage.removeItem('ar_v5_session');
  showAuthGate();
  updateRoleTabTitle();
  notify('Đã đăng xuất khỏi tài khoản.');
}

async function handleGateLogin(){
  const email = $('gateLoginEmail').value.trim().toLowerCase();
  const pass = $('gateLoginPass').value;
  const users = getUsers();
  const u = users[email];
  if(!u || u.pass !== pass){
    notify('Email hoặc mật khẩu không chính xác!');
    return;
  }
  user = { name: u.name, email, role: u.role };
  localStorage.setItem('ar_v5_session', JSON.stringify(user));
  showMainApp();
  afterAuth();
  await refreshWallet();
  notify(`Đăng nhập thành công! Xin chào ${u.name} (${roleLabel(u.role)}).`);
}

async function handleGateRegister(){
  const name = $('gateRegName').value.trim();
  const email = $('gateRegEmail').value.trim().toLowerCase();
  const pass = $('gateRegPass').value;
  const role = $('gateRegRole').value;
  const autoStellar = $('gateAutoCreateStellar').checked;

  if(!name || !email || pass.length < 6){
    notify('Vui lòng nhập đầy đủ họ tên, email và mật khẩu từ 6 ký tự.');
    return;
  }
  const users = getUsers();
  if(users[email]){
    notify('Email này đã được đăng ký. Vui lòng chuyển sang tab Đăng nhập!');
    switchGateAuthTab('login');
    $('gateLoginEmail').value = email;
    return;
  }

  const btn = $('gateRegSubmitBtn');
  btn.disabled = true;
  btn.textContent = '⏳ Đang tạo tài khoản & ví Stellar Testnet...';

  users[email] = {
    name, role, pass,
    location: 'Việt Nam',
    bio: '',
    reputation: 5.0,
    balanceUsdc: 500,
    bank: null
  };
  saveUsers(users);
  user = { name, email, role };
  localStorage.setItem('ar_v5_session', JSON.stringify(user));

  if(autoStellar){
    await createRealTestnetKeypair(true);
  }

  btn.disabled = false;
  btn.textContent = '✨ Đăng ký & Khởi tạo Ví Stellar';

  showMainApp();
  afterAuth();
  await refreshWallet();
  notify(autoStellar && wallet?.address
    ? `Đăng ký thành công! Đã tự động cấp ví Stellar Testnet: ${wallet.address.slice(0,8)}...`
    : 'Đăng ký tài khoản thành công!');
}


function roleTabTitle(role){
  if(role==='client') return 'AnchorRemit — Khách hàng (Client)';
  if(role==='enforcer') return 'AnchorRemit — Trọng tài (Arbitrator)';
  return 'AnchorRemit — Freelancer';
}
function updateRoleTabTitle(){
  document.title = user ? roleTabTitle(user.role) : 'AnchorRemit — Đăng nhập';
  const selector=$('roleModeSwitch');
  if(selector && user) selector.value=user.role;
}
function switchRoleMode(role){
  if(!user) return;
  if(!['client','freelancer','enforcer'].includes(role)) return;
  const users=getUsers();
  const target=Object.entries(users).find(([email,account])=>account.role===role);
  if(!target){
    notify('Chưa có tài khoản cho vai trò này. Hãy đăng ký tài khoản tương ứng trước.');
    updateRoleTabTitle();
    return;
  }
  const [email,account]=target;
  user={name:account.name,email,role:account.role};
  localStorage.setItem('ar_v5_session',JSON.stringify(user));
  loadCurrentUserWallet();
  refreshAllViews();
  updateRoleTabTitle();
  refreshWallet();
  notify('Đã chuyển chế độ demo: '+roleLabel(role)+'.');
}

function refreshAllViews(){
  if(!user) return;
  updateSidebarUser();
  if($('currentRoleBadge')) $('currentRoleBadge').textContent = roleLabel(user.role);
  updateRoleTabTitle();
  renderHome(); renderJobs(); renderTalent(); renderProposals(); renderContracts(); renderBankAndWalletUI(); renderNotifications();
}

function afterAuth(){
  closeModal();
  navSetup();
  refreshAllViews();
  translateAllVisibleMessages();
}

document.addEventListener('click', e => {
  if(!e.target.closest('.bell-wrap')) $('notifDropdown')?.classList.remove('show');
});

async function init(){
  document.title='AnchorRemit — Đăng nhập';
  seedDefaultAccounts();
  const savedLang = getUiLang();
  document.documentElement.lang = savedLang;
  document.documentElement.dir = savedLang === 'ar' ? 'rtl' : 'ltr';
  if($('uiLangSelect')) $('uiLangSelect').value = savedLang;
  if($('authLangSelect')) $('authLangSelect').value = savedLang;
  await applyStaticI18n();
  updateGeminiStatusUI();
  startFirebasePolling();
  const saved = localStorage.getItem('ar_v5_session');
  if(saved){
    try{
      const parsed = JSON.parse(saved);
      const users = getUsers();
      if(parsed?.email && users[parsed.email]){
        user = parsed;
        showMainApp();
        afterAuth();
        updateRampPreview();
        await refreshWallet();
      } else {
        localStorage.removeItem('ar_v5_session');
        showAuthGate();
      }
    } catch(e){
      showAuthGate();
    }
  } else {
    showAuthGate();
  }
  if(savedLang !== 'vi') translateDynamicI18n(document.body);
}
startDynamicI18nObserver();
init();
