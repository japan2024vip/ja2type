(function () {
  const KuroshiroClass = window.Kuroshiro?.default || window.Kuroshiro;
  const AnalyzerClass = window.KuromojiAnalyzer?.default || window.KuromojiAnalyzer;
  const kuroshiro = KuroshiroClass ? new KuroshiroClass() : null;
  const analyzer = AnalyzerClass ? new AnalyzerClass({
    dictPath: "./vendor/kuromoji-dict/",
  }) : null;
  let readyPromise = null;

  function init() {
    if (!kuroshiro || !analyzer) return Promise.reject(new Error("Reading engine is not available."));
    if (!readyPromise) {
      readyPromise = kuroshiro.init(analyzer);
    }
    return readyPromise;
  }

  async function toReading(text) {
    await init();
    const converted = await kuroshiro.convert(String(text || ""), {
      to: "hiragana",
      mode: "normal",
    });
    return window.wanakana.toHiragana(converted);
  }

  async function toTokenReadings(text) {
    await init();
    const tokens = await analyzer.parse(String(text || ""));
    return tokens.map((token) => ({
      surface: token.surface_form || token.word_id || "",
      reading: window.wanakana.toHiragana(token.reading || token.surface_form || ""),
    }));
  }

  window.JPReading = {
    init,
    toReading,
    toTokenReadings,
    toHiragana: window.wanakana.toHiragana,
    toKatakana: window.wanakana.toKatakana,
    toRomaji: window.wanakana.toRomaji,
  };
})();
