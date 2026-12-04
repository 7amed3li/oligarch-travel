import Link from 'next/link';
import type { Locale } from '@/data/tours';

const TEASER: Record<
  Locale,
  {
    kicker: string;
    headline: string;
    pitch: string;
    caption: string;
    stats: [string, string][];
    cta: string;
  }
> = {
  en: {
    kicker: 'Your Licensed Guide · Since 1995',
    headline: 'Thirty-two years behind the gates of Constantinople.',
    pitch:
      'Ergin Karakoyun is a Founding Delegate of the Chamber of Turkey Guides who leads private tours personally in English, German, Turkish, and Chinese, backed by a 9-language licensed team.',
    caption: 'Ergin Karakoyun · Sultanahmet',
    stats: [
      ['32 yrs', 'Sultanahmet'],
      ['EN · DE · TR · 中文', '9 team langs'],
      ['TÜRSAB 14998', 'Official licence'],
    ],
    cta: 'Meet Ergin & view credentials',
  },
  de: {
    kicker: 'Ihr lizenzierter Guide · Seit 1995',
    headline: 'Zweiunddreißig Jahre hinter den Toren Konstantinopels.',
    pitch:
      'Ergin Karakoyun ist Gründungsdelegierter der Kammer der türkischen Guides. Er führt selbst auf Deutsch, Englisch, Türkisch und Chinesisch, sein lizenziertes Team deckt neun Sprachen ab.',
    caption: 'Ergin Karakoyun · Sultanahmet',
    stats: [
      ['32 Jahre', 'Sultanahmet'],
      ['DE · EN · TR · 中文', '9 Team-Sprachen'],
      ['TÜRSAB 14998', 'Offizielle Lizenz'],
    ],
    cta: 'Ergin kennenlernen & Lizenz ansehen',
  },
  zh: {
    kicker: '您的持证导游 · 从 1995 年至今',
    headline: '三十二年，走过君士坦丁堡的一道道宫门。',
    pitch:
      'Ergin Karakoyun 是土耳其导游协会创始代表。他亲自用中文、英语、德语和土耳其语带私人团，团队里还有持证导游，一共覆盖 9 种语言。',
    caption: 'Ergin Karakoyun · 苏丹艾哈迈德',
    stats: [
      ['32 年', '深耕老城区'],
      ['中文 · EN · DE · TR', '团队 9 语种'],
      ['TÜRSAB 14998', '官方牌照'],
    ],
    cta: '认识 Ergin 并查看官方资质',
  },
  tr: {
    kicker: 'Lisanslı Rehberiniz · 1995’ten Beri',
    headline: 'Otuz iki yıldır aynı sokaklarda: Sultanahmet’te rehberlik.',
    pitch:
      'Türkiye Rehberler Odası Kurucu Delegesi Ergin Karakoyun, turlara İngilizce, Almanca, Türkçe ve Çince bizzat rehberlik eder; lisanslı ekibiyle toplam 9 dilde hizmet verir.',
    caption: 'Ergin Karakoyun · Sultanahmet',
    stats: [
      ['32 Yıl', 'Sultanahmet'],
      ['EN · DE · TR · 中文', 'Ekipte 9 Dil'],
      ['TÜRSAB 14998', 'Resmi Belge'],
    ],
    cta: 'Ergin’i tanıyın & belgeleri görün',
  },
  ru: {
   "caption": "Эргин Каракоюн · Султанахмет",
   "cta": "Познакомиться с Эргином и посмотреть его документы",
   "headline": "Тридцать два года за вратами Константинополя.",
   "kicker": "Ваш лицензированный гид · С 1995 года",
   "pitch": "Эргин Каракоюн: делегат-основатель Палаты гидов Турции. Сам он проводит частные туры на английском, немецком, турецком и китайском, а его лицензированная команда работает на 9 языках.",
   "stats": [
    [
     "32 года",
     "Султанахмет"
    ],
    [
     "EN · DE · TR · 中文",
     "9 языков команды"
    ],
    [
     "TÜRSAB 14998",
     "Официальная лицензия"
    ]
   ]
  },
  "fr": {
   "caption": "Ergin Karakoyun · Sultanahmet",
   "cta": "Rencontrez Ergin et voyez ses titres",
   "headline": "Trente-deux ans derrière les portes de Constantinople.",
   "kicker": "Votre guide agréé · Depuis 1995",
   "pitch": "Ergin Karakoyun est un délégué fondateur de la Chambre des guides de Turquie qui mène des visites privées personnellement en anglais, allemand, turc et chinois, soutenu par une équipe agréée de 9 langues.",
   "stats": [
    [
     "32 ans",
     "Sultanahmet"
    ],
    [
     "EN · DE · TR · 中文",
     "9 langues avec l'équipe"
    ],
    [
     "TÜRSAB 14998",
     "Licence officielle"
    ]
   ]
  }
};

export default function GuideTeaser({ locale }: { locale: Locale }) {
  const t = TEASER[locale] ?? TEASER.en;

  return (
    <section id="about" className="gt-section">
      <div className="wrap">
        <div className="gt-card">
          <div className="gt-media">
            <div className="gt-arch-frame">
              <div className="gt-arch-window">
                <img
                  src="/img/portrait-v2.webp"
                  alt="Ergin Karakoyun, licensed tourist guide"
                  className="gt-arch-img"
                  width={880}
                  height={1100}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="gt-caption">
                <span>{t.caption}</span>
              </div>
            </div>
          </div>

          <div className="gt-body">
            <p className="gt-kicker">
              <span className="gt-kicker-bar" aria-hidden="true" />
              <span>{t.kicker}</span>
            </p>
            <h2 className="gt-title">{t.headline}</h2>
            <p className="gt-pitch">{t.pitch}</p>

            <div className="gt-stats">
              {t.stats.map(([val, lbl]) => (
                <div className="gt-stat" key={lbl}>
                  <strong>{val}</strong>
                  <span>{lbl}</span>
                </div>
              ))}
            </div>

            <Link href={`/${locale}/guide`} className="gt-cta">
              <span>{t.cta}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
