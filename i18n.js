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
    'nav.live': 'Live', 'nav.rider': 'Rider', 'nav.media': 'Media', 'nav.imprint': 'Imprint', 'nav.shop': 'Shop ↗',
    'mq.symphony': 'electronic pop symphony', 'mq.noisepop': 'noise pop', 'mq.experimental': 'experimental', 'mq.leipzig': 'leipzig',
    'hero.scroll': 'scroll',
    'sec.about': 'About', 'sec.releases': 'Releases', 'sec.photos': 'Photos', 'sec.videos': 'Videos',
    'sec.live': 'Live', 'sec.rider': 'Stage Rider', 'sec.media': 'Media', 'sec.imprint': 'Imprint',
    'photos.by': 'Photos by',
    'photo.none': 'No photo yet',
    'release.listen': 'Listen on Bandcamp ↗',
    'live.upcoming': 'Upcoming', 'live.past': 'Past', 'live.none': 'No shows listed.', 'live.tickets': 'Tickets',
    'strip.label': 'upcoming', 'strip.more': '+{n} more →', 'marquee.next': 'next show:',
    'rider.summary': '3 channels · no backline', 'rider.bring': 'Bring', 'rider.need': 'Need',
    'rider.b1': 'MPC + Synth', 'rider.b2': '1x Stereo Jack out', 'rider.b3': 'Vocal effect 1x XLR in 1x XLR out',
    'rider.n1': '2x Monitors', 'rider.n1note': 'preferred Stereo Monitoring or playing in front of stage',
    'rider.n2': 'Stereo DI', 'rider.n3': '1x Keyboard Stand with wooden plate (100 x 50 cm) or high table same dimensions',
    'rider.n4': '1x Microphone', 'rider.n5': '1x Mic Stand',
    'rider.total': 'In total <strong>3 channels</strong>', 'rider.download': '↓ download pdf',
    'media.zip': '↓ everything as zip', 'media.riderpdf': '↓ stage rider pdf',
    'link.btn': 'link', 'link.title': 'Copy link', 'link.aria': 'Copy link',
    'toast.copied': 'link copied: ', 'prompt.copy': 'Copy link:',
    'lb.download': 'download', 'lb.prev': 'Previous photo', 'lb.next': 'Next photo',
    'form.name': 'Name', 'form.email': 'Your email', 'form.message': 'Message', 'form.send': 'Send',
    'mail.subject': 'Contact from {name}', 'mail.from': 'From',
    'cookie.body': 'this site uses no tracking cookies.<br>only technically necessary data.',
    'cube.click': 'click me',
    'lang.label': 'Language',
    'embed.load': 'load player', 'embed.remember': 'always load',
    'embed.note': 'The player is loaded from Bandcamp – this sends data to Bandcamp and Google Analytics.',
  },
  ja: {
    'nav.about': 'プロフィール', 'nav.releases': 'リリース', 'nav.photos': '写真', 'nav.videos': '動画',
    'nav.live': 'ライブ', 'nav.rider': 'ライダー', 'nav.media': 'メディア', 'nav.imprint': '運営者情報', 'nav.shop': 'ショップ ↗',
    'mq.symphony': 'エレクトロニック・ポップ・シンフォニー', 'mq.noisepop': 'ノイズポップ', 'mq.experimental': 'エクスペリメンタル', 'mq.leipzig': 'ライプツィヒ',
    'hero.scroll': 'スクロール',
    'sec.about': 'プロフィール', 'sec.releases': 'リリース', 'sec.photos': '写真', 'sec.videos': '動画',
    'sec.live': 'ライブ', 'sec.rider': 'ステージライダー', 'sec.media': 'メディア', 'sec.imprint': '運営者情報',
    'photos.by': '写真：',
    'photo.none': '写真はまだありません',
    'release.listen': 'Bandcampで聴く ↗',
    'live.upcoming': '今後のライブ', 'live.past': '過去のライブ', 'live.none': '予定されているライブはありません。', 'live.tickets': 'チケット',
    'strip.label': '次のライブ', 'strip.more': 'ほか{n}件 →', 'marquee.next': '次のライブ：',
    'rider.summary': '3チャンネル · バックライン不要', 'rider.bring': '持参するもの', 'rider.need': '必要なもの',
    'rider.b1': 'MPC＋シンセサイザー', 'rider.b2': 'ステレオ・ジャック出力 ×1', 'rider.b3': 'ボーカルエフェクト（XLR入力 ×1、XLR出力 ×1）',
    'rider.n1': 'モニター ×2', 'rider.n1note': 'ステレオモニタリング推奨、またはステージ前での演奏',
    'rider.n2': 'ステレオDI', 'rider.n3': '木製天板（100 × 50 cm）付きキーボードスタンド ×1、または同サイズのハイテーブル',
    'rider.n4': 'マイク ×1', 'rider.n5': 'マイクスタンド ×1',
    'rider.total': '合計 <strong>3チャンネル</strong>', 'rider.download': '↓ PDFをダウンロード（英語）',
    'media.zip': '↓ すべてZIPでダウンロード', 'media.riderpdf': '↓ ステージライダーPDF',
    'link.btn': 'リンク', 'link.title': 'リンクをコピー', 'link.aria': 'リンクをコピー',
    'toast.copied': 'リンクをコピーしました：', 'prompt.copy': 'リンクをコピー：',
    'lb.download': 'ダウンロード', 'lb.prev': '前の写真', 'lb.next': '次の写真',
    'form.name': 'お名前', 'form.email': 'メールアドレス', 'form.message': 'メッセージ', 'form.send': '送信',
    'mail.subject': '{name}様からのお問い合わせ', 'mail.from': '差出人',
    'cookie.body': 'このサイトはトラッキングCookieを使用していません。<br>技術的に必要なデータのみを扱います。',
    'cube.click': 'クリックしてね',
    'lang.label': '言語',
    'embed.load': 'プレーヤーを読み込む', 'embed.remember': '次回から自動で読み込む',
    'embed.note': 'プレーヤーはBandcampから読み込まれます。その際、BandcampとGoogle Analyticsにデータが送信されます。',
  },
};

// Translations for texts that come from content.json (key = English original)
const CONTENT_JA = {
  'electronic pop symphony · noise pop · experimental':
    'エレクトロニック・ポップ・シンフォニー · ノイズポップ · エクスペリメンタル',
  "Krachym creates an Experimental Noise Pop Symphony with some synthesizers and a wireless Midi Guitar. The Leipzig (Germany) based basement crooner's influences varies from 80s japanese electronics over psych pop and rock music which get interrupted by spontaneous actions and improvisations resulting in ambient moments or an overall diy punk spirit.":
    'Krachymは、数台のシンセサイザーとワイヤレスMIDIギターで、実験的なノイズポップ・シンフォニーを生み出す。ドイツ・ライプツィヒを拠点とする“地下室のクルーナー”。80年代の日本のエレクトロニクスからサイケポップ、ロックまで幅広い影響を受けたその音楽は、突発的なアクションや即興によって途切れ、アンビエントな瞬間や、全体を貫くDIYパンク精神へと姿を変えていく。',
  'demo recordings with songs about love, war and animals':
    '愛と戦争と動物をうたったデモ録音集',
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
