// Language switch: English (default) + Japanese.
//
// Which language is shown:
//   1. ?lang=ja / ?lang=en in the address  → shareable link (e.g. for Japanese venues)
//   2. the visitor's last choice (localStorage)
//   3. browser language Japanese → ja, everything else → en
//
// Fixed page texts live in I18N below (keys used via data-i18n in index.html
// and t('key') in script.js). Texts from content.json (about, tagline,
// release description …) are translated via CONTENT_JA, keyed by the ENGLISH
// text. If that text is changed in the dashboard, the Japanese version simply
// falls back to the new English text until a matching translation is added here.

const I18N_LANGS = ['en', 'ja'];

const LANG = (function () {
  let fromUrl = null, stored = null;
  try { fromUrl = new URLSearchParams(location.search).get('lang'); } catch (e) {}
  if (I18N_LANGS.includes(fromUrl)) {
    try { localStorage.setItem('lang', fromUrl); } catch (e) {}
    return fromUrl;
  }
  try { stored = localStorage.getItem('lang'); } catch (e) {}
  if (I18N_LANGS.includes(stored)) return stored;
  const nav = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  return /^ja\b/i.test(nav) ? 'ja' : 'en';
})();
document.documentElement.lang = LANG;

const I18N = {
  en: {
    'nav.about': 'About', 'nav.releases': 'Releases', 'nav.photos': 'Photos', 'nav.videos': 'Videos',
    'nav.live': 'Live', 'nav.rider': 'Rider', 'nav.media': 'Media', 'nav.imprint': 'Imprint', 'nav.shop': 'Merch',
    'mq.symphony': 'electronic pop symphony', 'mq.noisepop': 'noise pop', 'mq.experimental': 'experimental', 'mq.leipzig': 'leipzig',
    'hero.scroll': 'scroll',
    'sec.about': 'About', 'sec.releases': 'Releases', 'sec.photos': 'Photos', 'sec.videos': 'Videos',
    'sec.live': 'Live', 'sec.rider': 'Stage Rider', 'sec.media': 'Media', 'sec.imprint': 'Imprint', 'sec.merch': 'Merch', 'sec.upcoming': 'Upcoming',
    'merch.note': 'shop + shipping by exe.network, Leipzig',
    'photos.by': 'Photos by',
    'photo.none': 'No photo yet',
    'release.listen': 'Listen on Bandcamp ↗',
    'live.upcoming': 'Upcoming', 'live.past': 'Past', 'live.none': 'No shows listed.', 'live.tickets': 'Tickets',
    'strip.label': 'upcoming', 'strip.more': '+{n} more →', 'marquee.next': 'next show:',
    'rider.summary': 'easy and minimal setup', 'rider.bring': 'Bring', 'rider.need': 'Need',
    'rider.b1': 'MPC + Synth', 'rider.b2': '1x Stereo Jack out', 'rider.b3': 'Vocal effect 1x XLR in 1x XLR out',
    'rider.n1': '2x Monitors', 'rider.n1note': 'preferred Stereo Monitoring or playing in front of stage',
    'rider.n2': 'Stereo DI', 'rider.n3': '1x Keyboard Stand with wooden plate (100 x 50 cm) or high table same dimensions',
    'rider.n4': '1x Microphone', 'rider.n5': '1x Mic Stand',
    'rider.total': 'In total <strong>3 channels</strong>', 'rider.download': '↓ download pdf',
    'media.zip': '↓ everything as zip', 'media.riderpdf': '↓ stage rider pdf', 'media.transparent': 'transparent',
    'press.title': 'Press', 'press.read': 'read article →', 'press.translated': 'translated from Dutch',
    'link.btn': 'link', 'link.title': 'Copy link', 'link.aria': 'Copy link',
    'toast.copied': 'link copied: ', 'prompt.copy': 'Copy link:',
    'lb.download': 'download', 'lb.prev': 'Previous photo', 'lb.next': 'Next photo',
    'form.name': 'Name', 'form.email': 'Your email', 'form.message': 'Message', 'form.send': 'Send', 'form.hint': '',
    'mail.subject': 'Contact from {name}', 'mail.from': 'From',
    'cube.click': 'click me',
    'lang.label': 'Language',
    'sec.privacy': 'Privacy', 'footer.privacy': 'privacy',
    'cookie.body': 'no cookies here. just anonymous visitor stats without cookies.<br><a href="#privacy">privacy</a>',
    'privacy.body': "<h3>Who is responsible</h3>\n<p>Achim Kohlbär, Leipzig, Germany. Contact: see imprint above.</p>\n\n<h3>Hosting</h3>\n<p>This website is hosted on GitHub Pages (GitHub Inc., USA). When you open the page, your browser sends technically necessary data (IP address, time, browser) to GitHub's servers so the page can be delivered.</p>\n\n<h3>Visitor statistics (no cookies)</h3>\n<p>I use my own small counter to see how many people visit and what interests them. It runs on Vercel (Vercel Inc., USA, servers in Frankfurt) with a database by Upstash (servers in Frankfurt). <strong>No cookies are set and nothing is stored on your device.</strong></p>\n<p>Recorded: which parts of the page you look at and for how long, clicks on links and buttons, the website you came from (domain only), page language, screen width, device type, operating system and browser, and the country, region and city derived from your IP address.</p>\n<p>Your IP address is <strong>not stored</strong>. To count a visitor only once per day, an anonymous code is made from IP address and browser together with a random value that changes every day and is deleted after two days; after that, the code can't be traced back to anyone. Data is kept for at most 400 days and is only seen by me.</p>\n<p>Legal basis: legitimate interest in knowing how the website is used (Art. 6 (1) (f) GDPR). Not counted at all: browsers with \"Do Not Track\" or \"Global Privacy Control\" switched on. You can also switch the counter off for your browser here: <a href=\"?nostats=1\">don't count me</a>.</p>\n\n<h3>YouTube videos</h3>\n<p>Videos are embedded in YouTube's privacy-enhanced mode (youtube-nocookie.com, Google Ireland Ltd.). When the page loads, your browser connects to YouTube; YouTube only stores information on your device once you play a video. See <a href=\"https://policies.google.com/privacy\" target=\"_blank\" rel=\"noopener\">Google's privacy policy</a>.</p>\n<p>Some videos are embedded from archive.hitness.club, the video archive of Hitness Club e.V. in Leipzig (PeerTube). When the page loads, your browser connects to that server, which technically transfers your IP address, date and time and browser information. No cookies are set, and peer-to-peer sharing between viewers is switched off.</p>\n\n<h3>Music player</h3>\n<p>The songs in the player are played directly from this website (GitHub Pages, see hosting); nothing is sent to Bandcamp or anyone else. An audio file is only loaded when you press play. The link \"buy on Bandcamp\" simply opens bandcamp.com.</p>\n\n<h3>Shop widget by exe.network</h3>\n<p>The merch shop is a widget by exe.network UG (haftungsbeschränkt), Wurzner Str. 182, 04318 Leipzig, the seller responsible for orders. When the widget loads, your browser fetches files from widget.exe.network (hosting: Vercel Inc., USA) and product images and shop components from cdn.shopify.com (Shopify International Limited, Ireland); this technically transfers your IP address, date and time and browser information. The widget sets no cookies; it keeps your cart in your browser's local storage. At checkout, the exe.network shop opens in its own window; data you enter there goes directly to exe.network UG and Shopify, not to me. See <a href=\"https://www.exe.ist/datenschutz\" target=\"_blank\" rel=\"noopener\">exe.ist/datenschutz</a>. Legal basis: legitimate interest in presenting and selling merchandise (Art. 6 (1) (f) GDPR), for orders the performance of a contract (Art. 6 (1) (b) GDPR).</p>\n\n<h3>Other</h3>\n<p>Fonts are hosted on this website itself (no Google Fonts). The contact form only opens your own e-mail program; nothing is stored here. Your language choice and the cookie note are saved in your browser's local storage and never sent anywhere.</p>\n\n<h3>Your rights</h3>\n<p>You have the right to access, rectification, erasure, restriction of processing, objection and data portability, and you can complain to a data protection authority (in Saxony: Sächsische Datenschutz- und Transparenzbeauftragte). As the statistics are anonymous, I usually can't link them to you.</p>",
    'embed.load': 'load player', 'embed.remember': 'always load', 'player.buy': 'buy on Bandcamp ↗',
    'embed.note': 'The player is loaded from Bandcamp – this sends data to Bandcamp and Google Analytics.',
  },
  ja: {
    'nav.about': 'プロフィール', 'nav.releases': 'リリース', 'nav.photos': '写真', 'nav.videos': '動画',
    'nav.live': 'ライブ', 'nav.rider': '機材リスト', 'nav.media': 'メディア', 'nav.imprint': '運営者情報', 'nav.shop': 'グッズ',
    'mq.symphony': 'エレクトロニック・ポップ・シンフォニー', 'mq.noisepop': 'ノイズポップ', 'mq.experimental': 'エクスペリメンタル', 'mq.leipzig': 'ライプツィヒ',
    'hero.scroll': 'スクロール',
    'sec.about': 'プロフィール', 'sec.releases': 'リリース', 'sec.photos': '写真', 'sec.videos': '動画',
    'sec.live': 'ライブ', 'sec.rider': '機材リスト', 'sec.media': 'メディア', 'sec.imprint': '運営者情報', 'sec.merch': 'グッズ', 'sec.upcoming': '今後のライブ',
    'merch.note': 'ショップ運営・発送：exe.network（ライプツィヒ）。ショップ画面はドイツ語表示です。',
    'photos.by': '撮影：',
    'photo.none': '写真はまだありません',
    'release.listen': 'Bandcampで聴く ↗',
    'live.upcoming': '今後のライブ', 'live.past': '過去のライブ', 'live.none': '予定されているライブはありません。', 'live.tickets': 'チケット',
    'strip.label': 'ライブ予定', 'strip.more': 'ほか{n}件 →', 'marquee.next': '次のライブ：',
    'rider.summary': '簡単でミニマルなセットアップ', 'rider.bring': '持参するもの', 'rider.need': '必要なもの',
    'rider.b1': 'MPC＋シンセサイザー', 'rider.b2': 'ステレオ・ジャック出力 ×1', 'rider.b3': 'ボーカル用エフェクター（XLR入力 ×1／XLR出力 ×1）',
    'rider.n1': 'モニタースピーカー（返し）×2', 'rider.n1note': 'できればステレオ返し希望（ステージ前のフロアでの演奏でも可）',
    'rider.n2': 'ステレオDI', 'rider.n3': '木製天板（100 × 50 cm）付きキーボードスタンド ×1、または同サイズのハイテーブル',
    'rider.n4': 'ボーカルマイク ×1', 'rider.n5': 'マイクスタンド ×1',
    'rider.total': '合計 <strong>3チャンネル</strong>', 'rider.download': '↓ PDFをダウンロード（英語）',
    'media.zip': '↓ すべてZIPでダウンロード', 'media.riderpdf': '↓ ステージライダーPDF（英語）', 'media.transparent': '透過',
    'press.title': 'プレス', 'press.read': '記事を読む →', 'press.translated': 'オランダ語からの翻訳',
    'link.btn': 'リンク', 'link.title': 'リンクをコピー', 'link.aria': 'リンクをコピー',
    'toast.copied': 'リンクをコピーしました：', 'prompt.copy': 'リンクをコピー：',
    'lb.download': 'ダウンロード', 'lb.prev': '前の写真', 'lb.next': '次の写真',
    'form.name': 'お名前', 'form.email': 'メールアドレス', 'form.message': 'メッセージ', 'form.send': '送信', 'form.hint': '※英語または日本語でどうぞ（返信は英語になります）',
    'mail.subject': 'お問い合わせ（{name}）', 'mail.from': '差出人',
    'cube.click': 'クリックしてね',
    'lang.label': '言語',
    'sec.privacy': 'プライバシーポリシー', 'footer.privacy': 'プライバシーポリシー',
    'cookie.body': 'このサイトはCookieを使用していません。Cookieなしの匿名アクセス解析のみ行っています。<br><a href="#privacy">プライバシーポリシー</a>',
    'privacy.body': "<h3>責任者</h3>\n<p>Achim Kohlbär（ドイツ・ライプツィヒ）。連絡先は上記の運営者情報をご覧ください。</p>\n\n<h3>ホスティング</h3>\n<p>本サイトは GitHub Pages（GitHub Inc.、米国）でホストされています。ページを開くと、表示に必要なデータ（IPアドレス、日時、ブラウザ情報）がGitHubのサーバーに送信されます。</p>\n\n<h3>アクセス解析（Cookieなし）</h3>\n<p>訪問者数や関心のある内容を知るため、独自の小さなカウンターを使用しています。Vercel（Vercel Inc.、米国、サーバーはフランクフルト）上で動作し、データベースはUpstash（サーバーはフランクフルト）です。<strong>Cookieは使用せず、お使いの端末には何も保存しません。</strong></p>\n<p>記録する内容：閲覧したページ内のセクションと閲覧時間、リンクやボタンのクリック、参照元サイト（ドメインのみ）、表示言語、画面幅、端末の種類・OS・ブラウザ、IPアドレスから推定した国・地域・都市。</p>\n<p>IPアドレスは<strong>保存しません</strong>。同じ訪問者を1日1回だけ数えるため、IPアドレスとブラウザ情報に毎日変わるランダムな値を組み合わせた匿名コードを作成します。ランダムな値は2日後に削除されるため、その後は誰のものか特定できません。データの保存期間は最長400日で、閲覧できるのは私だけです。</p>\n<p>法的根拠：サイトの利用状況を把握する正当な利益（GDPR第6条1項f）。「Do Not Track」または「Global Privacy Control」を有効にしているブラウザは一切カウントしません。こちらから、お使いのブラウザでのカウントを停止することもできます：<a href=\"?nostats=1\">カウントしない</a></p>\n\n<h3>YouTube動画</h3>\n<p>動画はYouTubeのプライバシー強化モード（youtube-nocookie.com、Google Ireland Ltd.）で埋め込んでいます。ページの読み込み時にブラウザがYouTubeに接続しますが、端末への情報の保存は動画を再生したときのみです。詳しくは<a href=\"https://policies.google.com/privacy?hl=ja\" target=\"_blank\" rel=\"noopener\">Googleのプライバシーポリシー</a>をご覧ください。</p>\n<p>一部の動画は、ライプツィヒのHitness Club e.V.の動画アーカイブ archive.hitness.club（PeerTube）から埋め込んでいます。ページの読み込み時にブラウザがこのサーバーに接続し、その際、技術的な理由でIPアドレス、日時、ブラウザ情報が送信されます。Cookieは使用せず、視聴者同士のP2P共有はオフにしています。</p>\n\n<h3>音楽プレーヤー</h3>\n<p>プレーヤーの曲は本サイト（GitHub Pages、上記ホスティング参照）から直接再生され、Bandcampなど第三者にはデータは送信されません。音声ファイルは再生ボタンを押したときにのみ読み込まれます。「Bandcampで購入」のリンクはbandcamp.comを開くだけです。</p>\n\n<h3>exe.network のショップウィジェット</h3>\n<p>グッズショップは exe.network UG (haftungsbeschränkt)（Wurzner Str. 182, 04318 Leipzig）のウィジェットで、注文の販売者・責任者は同社です。ウィジェットの読み込み時に、ブラウザは widget.exe.network（ホスティング：Vercel Inc.、米国）からファイルを、cdn.shopify.com（Shopify International Limited、アイルランド）から商品画像とショップ部品を取得します。その際、技術的な理由でIPアドレス、日時、ブラウザ情報が送信されます。ウィジェット自体はCookieを使用せず、カートはブラウザのローカルストレージに保存されます。購入手続きでは exe.network のショップが別ウィンドウで開き、入力したデータは私ではなく exe.network UG とShopifyに直接送られます。詳しくは<a href=\"https://www.exe.ist/datenschutz\" target=\"_blank\" rel=\"noopener\">exe.ist/datenschutz</a>をご覧ください。法的根拠：グッズの紹介・販売に関する正当な利益（GDPR第6条1項f）、注文については契約の履行（GDPR第6条1項b）。</p>\n\n<h3>その他</h3>\n<p>フォントは本サイト上でホストしています（Google Fontsは不使用）。お問い合わせフォームはお使いのメールソフトを開くだけで、本サイトには何も保存されません。言語の選択とCookieのお知らせはブラウザのローカルストレージに保存され、外部に送信されることはありません。</p>\n\n<h3>あなたの権利</h3>\n<p>あなたには、個人データへのアクセス、訂正、削除、処理の制限、異議申立て、データポータビリティの権利があり、データ保護監督機関（ザクセン州：Sächsische Datenschutz- und Transparenzbeauftragte）に苦情を申し立てることができます。アクセス解析のデータは匿名のため、通常はあなた個人と結び付けることはできません。</p>",
    'meta.description': 'Krachym – ドイツ・ライプツィヒ発のエレクトロニック・ポップ・シンフォニー',
    'country.DE': 'ドイツ', 'country.NL': 'オランダ', 'country.FR': 'フランス', 'country.AU': 'オーストラリア', 'country.JP': '日本',
    'embed.load': 'プレーヤーを読み込む', 'player.buy': 'Bandcampで購入 ↗', 'embed.remember': '次回から自動で読み込む',
    'embed.note': 'プレーヤーはBandcampから読み込まれます。その際、BandcampとGoogle Analyticsにデータが送信されます。',
  },
};

// Translations for texts that come from content.json (key = English original)
const CONTENT_JA = {
  'electronic pop symphony · noise pop · experimental':
    'エレクトロニック・ポップ・シンフォニー ／ ノイズポップ ／ エクスペリメンタル',
  "Krachym creates an Experimental Noise Pop Symphony with some synthesizers and a wireless Midi Guitar. The Leipzig (Germany) based basement crooner's influences varies from 80s japanese electronics over psych pop and rock music which get interrupted by spontaneous actions and improvisations resulting in ambient moments or an overall diy punk spirit.":
    'Krachymは、数台のシンセサイザーとワイヤレスMIDIギターで、実験的なノイズポップ・シンフォニーを生み出す。ドイツ・ライプツィヒを拠点とする「地下室のクルーナー」。80年代の日本のエレクトロニック・ミュージックからサイケポップ、ロックまで幅広い影響を受けたその音楽は、突発的なアクションや即興によってたびたび中断され、そこからアンビエントな瞬間が生まれたり、DIYパンク的な衝動があふれ出したりする。',
  'demo recordings with songs about love, war and animals':
    '愛と戦争と動物をうたったデモ音源集',
  'Album': 'アルバム',
  'EP': 'EP',
  'Single': 'シングル',
  'Leipzig, Germany': 'ドイツ・ライプツィヒ',
};

function _normText(s) {
  return String(s == null ? '' : s).replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
}
const _CONTENT_JA_NORM = {};
Object.keys(CONTENT_JA).forEach(k => { _CONTENT_JA_NORM[_normText(k)] = CONTENT_JA[k]; });

// Fixed UI text
function t(key, vars) {
  let s = (I18N[LANG] && I18N[LANG][key]) ?? I18N.en[key] ?? key;
  if (vars) Object.keys(vars).forEach(v => { s = s.split('{' + v + '}').join(vars[v]); });
  return s;
}

// Text from content.json
function tc(text) {
  if (LANG === 'en' || !text) return text;
  return _CONTENT_JA_NORM[_normText(text)] || text;
}

// Apply translations to everything marked with data-i18n* in index.html
function applyStaticI18n(root) {
  (root || document).querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  (root || document).querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
  (root || document).querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
  (root || document).querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  document.querySelectorAll('.lang-switch [data-lang]').forEach(b => {
    const on = b.dataset.lang === LANG;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}

// Switch language: remember it, put it in the address (shareable) and reload
// in place — the browser keeps the scroll position on reload.
function setLang(lang) {
  if (!I18N_LANGS.includes(lang) || lang === LANG) return;
  try { localStorage.setItem('lang', lang); } catch (e) {}
  const url = new URL(location.href);
  if (lang === 'en') url.searchParams.delete('lang');
  else url.searchParams.set('lang', lang);
  history.replaceState(null, '', url.toString());
  location.reload();
}
