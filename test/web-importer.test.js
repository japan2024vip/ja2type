const test = require("node:test");
const assert = require("node:assert/strict");

const { extractReadableArticle } = require("../src/web-importer");

test("extracts readable Japanese article text and ignores page chrome", () => {
  const html = `<!doctype html>
    <html lang="ja">
      <head><title>ページタイトル</title></head>
      <body>
        <header>サイトメニュー ログイン</header>
        <nav>ホーム ニュース 広告</nav>
        <main>
          <article>
            <h1>日本語の練習記事</h1>
            <p>今日は新しい文章を読んで、ゆっくり入力する練習をします。</p>
            <p>難しい漢字には読み方を確認しながら、正確に進めます。</p>
          </article>
        </main>
        <aside>関連記事 広告</aside>
        <footer>コピーライト</footer>
      </body>
    </html>`;

  const article = extractReadableArticle(html, "https://example.com/article");

  assert.equal(article.title, "日本語の練習記事");
  assert.match(article.text, /今日は新しい文章/);
  assert.match(article.text, /難しい漢字/);
  assert.doesNotMatch(article.text, /サイトメニュー/);
  assert.doesNotMatch(article.text, /関連記事/);
});

test("rejects non-http urls before fetching", () => {
  assert.throws(() => {
    extractReadableArticle("<html></html>", "file:///etc/passwd");
  }, /Only http and https URLs are supported/);
});

test("extracts NHK Easy article body instead of consent dialog text", () => {
  const html = `<!doctype html>
    <html lang="ja">
      <head><title>九州地方などでたくさん雨が降っている | NHKやさしいことばニュース</title></head>
      <body>
        <dialog open>
          <h2>ご利用にあたって</h2>
          <p>このページを見るには、次の内容を確認のうえ、チェックボックスにチェックをお願いします。</p>
          <p>すでに受信契約を締結されている場合は、別途のご契約や追加のご負担は必要ありません。</p>
        </dialog>
        <main class="easy-news">
          <article class="easy-article">
            <h1 class="article-title"><ruby>九州地方<rt>きゅうしゅうちほう</rt></ruby>で雨</h1>
            <div id="js-article-body" class="article-body">
              <p><ruby>九州地方<rt>きゅうしゅうちほう</rt></ruby>などで、<ruby>雨<rt>あめ</rt></ruby>がたくさん降っています。</p>
              <p><ruby>気象庁<rt>きしょうちょう</rt></ruby>は、災害に気をつけるように言っています。</p>
            </div>
          </article>
        </main>
      </body>
    </html>`;

  const article = extractReadableArticle(html, "https://news.web.nhk/news/easy/ne2026062513003/ne2026062513003.html");

  assert.match(article.title, /九州地方/);
  assert.match(article.text, /雨がたくさん降っています/);
  assert.match(article.text, /気象庁は、災害に気をつける/);
  assert.doesNotMatch(article.text, /ご利用にあたって/);
  assert.doesNotMatch(article.text, /きゅうしゅうちほう/);
  assert.doesNotMatch(article.text, /きしょうちょう/);
});
