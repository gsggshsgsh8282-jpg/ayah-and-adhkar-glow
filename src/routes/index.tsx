import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ذِكْرٌ وَطُمَأْنِينَة | أذكار وأدعية" },
      { name: "description", content: "آية كريمة وأذكار وأدعية في صفحة هادئة؛ صدقة جارية، لعلها تكون نورًا وأجرًا لا ينقطع." },
      { property: "og:title", content: "ذِكْرٌ وَطُمَأْنِينَة | أذكار وأدعية" },
      { property: "og:description", content: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ. أذكار وأدعية وطمأنينة للقلب." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const adhkar = [
  "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",
  "سُبْحَانَ اللَّهِ الْعَظِيمِ.",
  "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ.",
  "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.",
  "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ.",
  "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.",
  "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي.",
  "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي.",
  "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.",
  "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ.",
  "اللَّهُمَّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ.",
  "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ.",
  "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ.",
  "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.",
  "اللَّهُمَّ ارْزُقْنَا رَاحَةَ الْبَالِ وَطُمَأْنِينَةَ الْقَلْبِ.",
];

function IslamicStar({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 2 30.5 11.5 42 6 36.5 17.5 46 24 36.5 30.5 42 42 30.5 36.5 24 46 17.5 36.5 6 42 11.5 30.5 2 24 11.5 17.5 6 6 17.5 11.5Z" stroke="currentColor" strokeWidth=".8" />
      <path d="m24 10 14 14-14 14L10 24Z" stroke="currentColor" strokeWidth=".8" />
      <path d="M17 17h14v14H17Z" stroke="currentColor" strokeWidth=".8" />
      <circle cx="24" cy="24" r="3" stroke="currentColor" strokeWidth=".8" />
    </svg>
  );
}

function GeometricBackground() {
  return (
    <svg className="geometric-background" aria-hidden="true">
      <defs>
        <pattern id="islamic-lattice" width="160" height="160" patternUnits="userSpaceOnUse">
          <path d="M80 0 103 23 137 23 137 57 160 80 137 103 137 137 103 137 80 160 57 137 23 137 23 103 0 80 23 57 23 23 57 23Z M80 23 137 80 80 137 23 80Z M40 40H120V120H40Z" fill="none" stroke="currentColor" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#islamic-lattice)" />
    </svg>
  );
}

function Index() {
  return (
    <div className="remembrance-page" dir="rtl">
      <GeometricBackground />
      <header className="page-header fade-in">
        <span className="header-rule" aria-hidden="true" />
        <span className="bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>
        <span className="header-rule" aria-hidden="true" />
      </header>
      <main>
        <section className="verse-section" aria-label="دعاء يونس عليه السلام">
          <IslamicStar className="verse-ornament fade-in" />
          <h1 className="verse fade-in">
            <span className="verse-line"><span className="verse-bracket">﴿ </span>لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ</span>{" "}
            <span className="verse-line">إِنِّي كُنْتُ مِنَ الظَّالِمِينَ<span className="verse-bracket"> ﴾</span></span>
          </h1>
          <p className="verse-reference fade-in">سورة الأنبياء · الآية ٨٧</p>
          <div className="verse-divider fade-in"><IslamicStar className="small-star" /></div>
          <a className="scroll-link" href="#adhkar" aria-label="الانتقال إلى الأذكار والأدعية"><ArrowDown size={18} strokeWidth={1} /></a>
        </section>
        <section id="adhkar" className="adhkar-section fade-in" aria-labelledby="adhkar-heading">
          <div className="section-heading">
            <h2 id="adhkar-heading">أذكارٌ وأدعية</h2>
            <p>أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ</p>
          </div>
          <ul className="adhkar-grid">
            {adhkar.map((dhikr) => (
              <li className="dhikr" key={dhikr}>
                <svg className="dhikr-marker" viewBox="0 0 10 10" aria-hidden="true"><path d="m5 0 5 5-5 5-5-5Z" fill="currentColor" /></svg>
                <p>{dhikr}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="page-footer">
        <div className="footer-ornament"><IslamicStar className="footer-star" /></div>
        <p className="closing-text">«صَدَقَةٌ جَارِيَة، لَعَلَّهَا تَكُونُ نُورًا وَأَجْرًا لَا يَنْقَطِعُ»</p>
        <div className="footer-end" aria-hidden="true" />
      </footer>
    </div>
  );
}