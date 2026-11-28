export const JOURNEY_STEP_SECONDS = 9;
export const journeySteps = [
  {
    id: "hasat",
    title: "Hasat",
    short: "Ağaçtan ilk adım",
    description:
      "Yolculuk zeytin ağacında başlar. Toplayıcımız olgun meyveleri dallardan alır, sepetinde biriktirir ve işleme alanına taşır.",
    detail: "Meyveler, dallara ve zeytine zarar vermeden özenle toplanır.",
    x: -9,
    color: "#6d8655",
  },
  {
    id: "ayiklama",
    title: "Ayıklama",
    short: "Yalnızca zeytinler",
    description:
      "Toplanan zeytinler ayıklama tezgâhına dökülür. Yaprak ve dallar ayrılır; meyveler bir sonraki adıma hazırlanır.",
    detail:
      "Yaprakların ve yabancı maddelerin ayrılması hazırlığın ilk aşamasıdır.",
    x: -6,
    color: "#8b9560",
  },
  {
    id: "yikama",
    title: "Yıkama",
    short: "Temiz bir başlangıç",
    description:
      "Zeytinler yıkama haznesinden geçer. Toplayıcımız temizlenen meyveleri kırma bölümüne aktarır.",
    detail: "Yüzeydeki toz ve kalıntılar suyla uzaklaştırılır.",
    x: -3,
    color: "#6b99a0",
  },
  {
    id: "kirma",
    title: "Kırma",
    short: "Meyveden hamura",
    description:
      "Zeytinler çekirdekleriyle birlikte kırılır. Dönen taşların altında, yağ damlacıklarını taşıyan zeytin hamuru oluşur.",
    detail: "Bu sahne, kırma işlemini geleneksel taş düzeniyle temsil eder.",
    x: 0,
    color: "#8d826b",
  },
  {
    id: "yogurma",
    title: "Yoğurma",
    short: "Sabırla bir araya",
    description:
      "Zeytin hamuru haznede yavaşça karıştırılır. Küçük yağ damlacıklarının bir araya gelmesi, ayırma aşamasını kolaylaştırır.",
    detail:
      "Yoğurma, diğer adıyla malaksasyon, kontrollü bir hazırlık adımıdır.",
    x: 3,
    color: "#81925d",
  },
  {
    id: "sikim",
    title: "Sıkım ve ayırma",
    short: "Altın renkli an",
    description:
      "Hazırlanan hamur temsili preste sıkılır. Altın renkli yağ, hamurdan ayrılarak toplama kabına akar.",
    detail:
      "Pres, süreci anlatmak için kullanılır. Modern tesislerde ayırma santrifüjle de yapılabilir.",
    x: 6,
    color: "#b58b2c",
  },
  {
    id: "dolum",
    title: "Dinlendirme ve dolum",
    short: "Sofraya son bir adım",
    description:
      "Ayrılan yağın dinlendirme ve ürüne göre süzme aşamasının ardından şişeye doluşunu izleyin. Toplayıcımız kapağı kapatır; ağaçta başlayan yolculuk tamamlanır.",
    detail:
      "Bu animasyon temsili bir anlatımdır; gerçek üretim yöntemleri ürüne ve tesise göre değişir.",
    x: 9,
    color: "#9b7e33",
  },
] as const;
export const JOURNEY_DURATION = journeySteps.length * JOURNEY_STEP_SECONDS;
export function journeyFrame(seconds: number) {
  const safeTime = Number.isFinite(seconds)
    ? Math.max(0, Math.min(JOURNEY_DURATION, seconds))
    : 0;
  const index = Math.min(
    journeySteps.length - 1,
    Math.floor(safeTime / JOURNEY_STEP_SECONDS),
  );
  return {
    index,
    progress: Math.min(
      1,
      (safeTime - index * JOURNEY_STEP_SECONDS) / JOURNEY_STEP_SECONDS,
    ),
    time: safeTime,
  };
}
