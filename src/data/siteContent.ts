export const siteContent = {
  name: 'にゃんふぇりあ',
  englishName: 'Nyanfelia',
  description:
    '東京都新宿区歌舞伎町の「にゃんふぇりあ」。新宿駅・西武新宿駅・東新宿駅から徒歩7分、19時から営業しています。',
  phone: {
    display: '080-6984-7949',
    href: 'tel:08069847949',
  },
  address: '東京都新宿区歌舞伎町一丁目２番１５号 歌舞伎ソシアルビル７階',
  access: '新宿駅・西武新宿駅・東新宿駅 徒歩7分',
  hours: [
    { label: '平日', value: '19-L' },
    { label: '土日祝', value: '19-L' },
  ],
  closed: 'なし',
  seats: '10席',
  menus: [
    { rank: '01', name: 'お絵描きオムライス', price: '¥2,000' },
    { rank: '02', name: 'お絵描きチェキ', price: '¥2,000' },
    { rank: '03', name: 'シャンパンガチャ', price: '¥15,000' },
  ],
  social: {
    instagram: {
      label: 'Instagram',
      account: '@nyanfelia_official',
      href: 'https://www.instagram.com/nyanfelia_official/',
    },
    x: {
      label: 'X',
      account: '@nyanfelia',
      href: 'https://x.com/nyanfelia',
    },
    line: {
      label: 'LINE公式',
      account: '336zfyhy',
      href: 'https://lin.ee/336zfyhy',
    },
  },
} as const;

export const navigation = [
  { label: 'トップ', subLabel: 'TOP', href: '#top' },
  { label: 'にゃんふぇりあ', subLabel: 'ABOUT', href: '#about' },
  { label: '人気メニュー', subLabel: 'MENU', href: '#menu' },
  { label: '店内', subLabel: 'GALLERY', href: '#gallery' },
  { label: '店舗情報', subLabel: 'ACCESS', href: '#access' },
] as const;
