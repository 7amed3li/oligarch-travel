import { BUILDER_UI } from '@/data/builder';
import { UI, type Locale } from '@/data/tours';

// ============================================================
// TRT tabii feature (Ergin's layout, 2026-11-29): the official TRT
// tabii logo on top, the FEATURED heading, Ergin's real photo from
// the programme beside the intro text, the behind-the-scenes photos
// as a thumbnail strip, and a GOLD button at the bottom that goes
// DIRECTLY to the episode's official watch page.
// The logo is the OFFICIAL tabii wordmark (green star + white
// lettering, transparent background) — the old tabii-badge.jpg was a
// black-box JPG squeezed into a square, which is why it looked wrong.
// Ergin will supply the direct Episode 7 link later — when he does,
// change ONLY this constant:
// ============================================================
export const OFFICIAL_EPISODE_URL = 'https://www.tabii.com';
// Ergin's photo from the programme (a still from Episode 7). Swap this
// path if he sends a different programme photo.
export const TABII_PROGRAM_PHOTO = '/img/tabii-scene-v2.jpg';
// Behind-the-scenes stills from Episode 7 (Büyükada).
const BTS = [1, 2, 3, 4, 5];

const INTRO: Record<Locale, { title: string; text: string }> = {
  en: {
    title: 'Ergin Karakoyun on Screen',
    text: 'Sharing the stories of Istanbul beyond the guided tours. With over 32 years of experience exploring Istanbul’s history and cultural heritage, Ergin Karakoyun also appeared in TRT tabii’s Like a Dream: Istanbul series. Watch his appearance in Episode 7, filmed in Büyükada, and discover another side of Istanbul through his eyes.',
  },
  de: {
    title: 'Ergin Karakoyun auf dem Bildschirm',
    text: 'Die Geschichten Istanbuls jenseits der geführten Touren. Mit über 32 Jahren Erfahrung in der Geschichte und dem kulturellen Erbe Istanbuls war Ergin Karakoyun auch in der TRT-tabii-Serie „Like a Dream: Istanbul“ zu sehen. Sehen Sie seinen Auftritt in Folge 7, gedreht auf Büyükada, und entdecken Sie eine andere Seite Istanbuls durch seine Augen.',
  },
  zh: {
    title: '荧屏上的 Ergin Karakoyun',
    text: '分享导览之外的伊斯坦布尔故事。Ergin Karakoyun 拥有 32 多年探索伊斯坦布尔历史与文化遗产的经验，他还出演了 TRT tabii 的剧集《Like a Dream: Istanbul》。观看他在第 7 集中的亮相——该集拍摄于 Büyükada——通过他的眼睛发现伊斯坦布尔的另一面。',
  },
  tr: {
    title: 'Ekranda Ergin Karakoyun',
    text: 'İstanbul’un hikâyelerini rehberli turların ötesinde paylaşıyor. İstanbul’un tarihini ve kültürel mirasını keşfetmede 32 yılı aşkın deneyime sahip Ergin Karakoyun, TRT tabii’nin Like a Dream: Istanbul dizisinde de yer aldı. Büyükada’da çekilen 7. bölümdeki görünümünü izleyin ve İstanbul’un bir başka yüzünü onun gözlerinden keşfedin.',
  },
};

export default function TabiiFeature({ locale }: { locale: Locale }) {
  const u = BUILDER_UI[locale];
  const intro = INTRO[locale];
  return (
    <div className="tf">
      <div className="tf-top">
        <img
          className="tf-logo"
          src="/img/tabii-logo.png"
          alt="TRT tabii"
          loading="lazy"
          width={2000}
          height={620}
        />
      </div>
      <h3 className="tf-heading">{u.trt_heading}</h3>
      <div className="tf-grid">
        <img
          className="tf-photo"
          src={TABII_PROGRAM_PHOTO}
          alt="Ergin Karakoyun in Like a Dream: Istanbul — TRT tabii, Episode 7, Büyükada"
          loading="lazy"
          width={880}
          height={620}
        />
        <div className="tf-text">
          <h4>{intro.title}</h4>
          <p>{intro.text}</p>
        </div>
      </div>
      <div className="tf-bts" role="group" aria-label={UI[locale].tabii_bts}>
        {BTS.map((n) => (
          <a
            key={n}
            href={`/img/tabii-bts-${n}-lg.jpg`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={`/img/tabii-bts-${n}.jpg`} alt="" loading="lazy" />
          </a>
        ))}
      </div>
      <a
        className="tf-btn"
        href={OFFICIAL_EPISODE_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        {u.trt_btn}
      </a>
    </div>
  );
}
