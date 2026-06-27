const STORAGE_KEY = "jptyping.local.v1";
const LOCALE_KEY = "jptyping.locale.v1";
const SUPPORTED_LOCALES = ["zh-CN", "ja", "en"];
const localeCodes = { "zh-CN": "中", ja: "日", en: "EN" };
const messages = {
  "zh-CN": {
    "nav.practice": "练习",
    "nav.courses": "课程",
    "nav.stats": "统计",
    "nav.settings": "数据",
    "language.label": "语言",
    "language.aria": "界面语言",
    "summary.today": "今日练习",
    "summary.speed": "平均速度",
    "summary.accuracy": "准确率",
    "unit.minute": "分钟",
    "unit.second": "秒",
    "unit.article": "篇",
    "unit.char": "字",
    "title.practice": "练习页面",
    "title.stats": "学习统计",
    "title.settings": "本地数据",
    "practice.noneMeta": "未选择",
    "practice.noLessonMeta": "无文章",
    "practice.noLessonTitle": "请先在课程页选择文章",
    "practice.meta": "第 {current}/{total} 句 · 自动読み方",
    "practice.placeholderRomaji": "按上方罗马音输入...",
    "practice.placeholderNormal": "在这里输入当前句...",
    "practice.hintRomaji": "罗马音练习：输入框提示就是当前句的罗马音目标，不需要切换日语输入法。",
    "practice.hintNormal": "系统会自动生成読み方。可在条件面板里选择罗马字、平假名或片假名注音。",
    "practice.initialHint": "支持假名、汉字、标点逐字符比对。输入开始后自动计时。",
    "practice.generatingRomaji": "罗马音生成中...",
    "practice.generatingRomajiWait": "罗马音生成中，请稍等一下。",
    "practice.incomplete": "当前句还没有完全正确。请修改错误字符，全部正确后才会进入下一句。",
    "practice.romajiMismatch": "当前罗马音不匹配，请先修正这个词。",
    "practice.wordMismatch": "当前词不匹配，请先修正这个词。",
    "practice.reading": "朗读当前句子中...",
    "practice.speechListening": "正在听你说日文...",
    "practice.speechOffline": "正在用本地 Vosk 识别...",
    "practice.speechUnavailable": "语音识别暂不可用，请检查麦克风权限或本地 Vosk 模型。",
    "practice.speechEmpty": "没有识别到日文，请再试一次。",
    "practice.speechComplete": "识别完成，可以修改后匹配练习。",
    "speech.eyebrow": "Speech",
    "speech.title": "语音输入",
    "speech.initial": "点击重新录音开始识别。",
    "speech.placeholder": "识别出的日文会显示在这里，可以手动修改。",
    "speech.retry": "重新录音",
    "speech.cancel": "取消",
    "speech.apply": "匹配练习",
    "practice.completeEyebrow": "Complete",
    "practice.completeTitle": "已完成练习",
    "practice.completeHint": "这篇课程已经完成。可以马上再练一次，或完成后关闭离开。",
    "button.read": "朗读",
    "button.speech": "语音输入",
    "button.options": "条件",
    "button.stats": "统计",
    "button.restart": "重来",
    "button.close": "关闭",
    "button.finish": "完成",
    "button.practiceAgain": "再练一次",
    "button.prevLesson": "上一节",
    "button.nextLesson": "下一节",
    "button.prevLessonNamed": "上一节：{title}",
    "button.nextLessonNamed": "下一节：{title}",
    "button.prevSentence": "上一句",
    "button.nextSentence": "下一句",
    "button.prevSentenceNumber": "上一句：第 {number} 句",
    "button.nextSentenceNumber": "下一句：第 {number} 句",
    "option.practiceMode": "练习方式",
    "option.normalPractice": "常规练习",
    "option.romajiPractice": "罗马音练习",
    "option.annotationMode": "注音类型",
    "option.hiragana": "平假名",
    "option.katakana": "片假名",
    "option.romaji": "罗马字",
    "option.translationLanguage": "翻译语言",
    "option.english": "英语",
    "option.simplifiedChinese": "简体中文",
    "option.visibility": "隐藏显示",
    "option.hideOriginal": "隐藏原文",
    "option.hideReading": "隐藏注音",
    "option.hideRomaji": "隐藏罗马音",
    "option.keySound": "按键音",
    "option.autoRead": "自动朗读",
    "option.voice": "朗读声音",
    "option.female": "女声",
    "option.male": "男声",
    "option.speed": "朗读语速",
    "metric.speed": "速度",
    "metric.accuracy": "准确率",
    "metric.progress": "进度",
    "metric.time": "用时",
    "course.search": "搜索",
    "course.searchPlaceholder": "标题、正文或标签",
    "course.new": "新建文章",
    "course.emptyAll": "还没有文章，先添加一篇自己的日语文本。",
    "course.emptySearch": "没有匹配的文章，换个关键词试试。",
    "course.noTags": "无标签",
    "course.practice": "我要练习",
    "course.deleteArticle": "删除文章",
    "stats.heading": "学习统计",
    "stats.clear": "清空统计",
    "stats.practiceCount": "练习次数",
    "stats.totalInput": "总输入",
    "stats.totalTime": "总时长",
    "stats.bestSpeed": "最佳速度",
    "stats.avgAccuracy": "平均准确率",
    "stats.emptyHistory": "完成一次练习后，这里会出现历史记录。",
    "stats.time": "时间",
    "stats.article": "文章",
    "stats.speed": "速度",
    "stats.accuracy": "准确率",
    "stats.duration": "用时",
    "stats.chars": "字数",
    "settings.eyebrow": "Storage",
    "settings.heading": "本地数据管理",
    "settings.open": "打开本地数据文件",
    "settings.save": "保存到当前文件",
    "settings.saveAs": "另存为文件",
    "settings.restore": "恢复示例数据",
    "settings.exportData": "下载备份文件",
    "settings.importData": "导入备份文件",
    "settings.exportText": "导出文章文本",
    "settings.importText": "导入文章文本",
    "settings.help": "普通用户建议用「新建文章」表单维护标题、标签和正文。备份文件是程序使用的完整数据；文章文本文件适合人工编辑。",
    "settings.details": "查看内部备份内容",
    "settings.serverStatus": "当前自动保存到项目磁盘：data/jptype.sqlite。无痕模式下新增文章也会保留。",
    "settings.fileStatus": "当前数据文件：{name}。保存课程和练习后会自动同步到这个文件。",
    "settings.fileSelected": "已选择文件",
    "settings.localStatus": "当前使用浏览器本地存储。可以点击「打开本地数据文件」或「另存为文件」绑定一个本地文件。",
    "settings.unsupportedStatus": "当前浏览器不支持直接写入本地文件。仍可使用「下载备份文件」和「导入备份文件」管理数据。",
    "editor.eyebrow": "Editor",
    "editor.addTitle": "添加文本练习",
    "editor.editTitle": "编辑文章",
    "editor.fromUrlTitle": "从网页添加文章",
    "editor.practiceCurrent": "我要练习",
    "editor.close": "关闭",
    "editor.saveClose": "保存并关闭",
    "editor.url": "网页链接",
    "editor.fetch": "获取正文",
    "editor.urlHint": "从网页链接提取正文后，会自动填入标题和正文。",
    "editor.title": "标题",
    "editor.tags": "标签",
    "editor.text": "正文",
    "editor.urlRequired": "请输入网页链接。",
    "editor.fetching": "正在抓取网页并提取正文...",
    "editor.fetched": "已提取正文，来源：{url}。确认标签后点击保存。",
    "editor.fetchFailed": "获取失败：{message}",
    "translation.loading": "翻译中...",
    "translation.unavailable": "翻译暂不可用",
    "confirm.clearStats": "清空所有练习统计？课程文章不会删除。",
    "confirm.restoreSeed": "恢复示例数据会覆盖当前课程和统计，确定继续？",
    "confirm.deleteLesson": "删除「{title}」？统计记录会保留。",
    "alert.emptyLesson": "正文清理标点后为空，请输入可练习的日语内容。",
    "alert.fileUnsupported": "这个浏览器暂不支持直接打开并保存本地文件。请使用「导入备份文件 / 下载备份文件」。",
    "alert.saveFailed": "保存失败，请尝试另存为文件。",
    "alert.importJsonFailed": "导入失败：JSON 格式不正确。",
    "alert.importTextEmpty": "没有识别到文章。格式示例：标题、标签、正文，文章之间用 --- 分隔。",
  },
  ja: {
    "nav.practice": "練習",
    "nav.courses": "教材",
    "nav.stats": "統計",
    "nav.settings": "データ",
    "language.label": "言語",
    "language.aria": "表示言語",
    "summary.today": "今日の練習",
    "summary.speed": "平均速度",
    "summary.accuracy": "正確率",
    "unit.minute": "分",
    "unit.second": "秒",
    "unit.article": "件",
    "unit.char": "字",
    "title.practice": "練習",
    "title.stats": "学習統計",
    "title.settings": "ローカルデータ",
    "practice.noneMeta": "未選択",
    "practice.noLessonMeta": "文章なし",
    "practice.noLessonTitle": "先に教材ページで文章を選択してください",
    "practice.meta": "第 {current}/{total} 文 · 自動読み方",
    "practice.placeholderRomaji": "上のローマ字を入力...",
    "practice.placeholderNormal": "現在の文を入力...",
    "practice.hintRomaji": "ローマ字練習：表示されたローマ字を入力します。日本語入力への切り替えは不要です。",
    "practice.hintNormal": "読み方は自動生成されます。条件パネルでローマ字・ひらがな・カタカナを選べます。",
    "practice.initialHint": "かな、漢字、句読点を文字単位で照合します。入力開始で自動計測します。",
    "practice.generatingRomaji": "ローマ字を生成中...",
    "practice.generatingRomajiWait": "ローマ字を生成中です。少しお待ちください。",
    "practice.incomplete": "この文はまだ完全には一致していません。間違いを直すと次へ進めます。",
    "practice.romajiMismatch": "現在のローマ字が一致していません。この語を修正してください。",
    "practice.wordMismatch": "現在の語が一致していません。この語を修正してください。",
    "practice.reading": "現在の文を読み上げ中...",
    "practice.speechListening": "日本語を聞き取っています...",
    "practice.speechOffline": "ローカル Vosk で認識中...",
    "practice.speechUnavailable": "音声認識を利用できません。マイク権限または Vosk モデルを確認してください。",
    "practice.speechEmpty": "日本語を認識できませんでした。もう一度お試しください。",
    "practice.speechComplete": "認識完了。修正してから練習に反映できます。",
    "speech.eyebrow": "Speech",
    "speech.title": "音声入力",
    "speech.initial": "もう一度録音を押すと認識を開始します。",
    "speech.placeholder": "認識した日本語がここに表示されます。手動で修正できます。",
    "speech.retry": "もう一度録音",
    "speech.cancel": "キャンセル",
    "speech.apply": "練習に反映",
    "practice.completeEyebrow": "Complete",
    "practice.completeTitle": "練習完了",
    "practice.completeHint": "この教材は完了しました。もう一度練習するか、完了して閉じられます。",
    "button.read": "読み上げ",
    "button.speech": "音声入力",
    "button.options": "条件",
    "button.stats": "統計",
    "button.restart": "やり直し",
    "button.close": "閉じる",
    "button.finish": "完了",
    "button.practiceAgain": "もう一度",
    "button.prevLesson": "前の教材",
    "button.nextLesson": "次の教材",
    "button.prevLessonNamed": "前の教材：{title}",
    "button.nextLessonNamed": "次の教材：{title}",
    "button.prevSentence": "前の文",
    "button.nextSentence": "次の文",
    "button.prevSentenceNumber": "前の文：第 {number} 文",
    "button.nextSentenceNumber": "次の文：第 {number} 文",
    "option.practiceMode": "練習方式",
    "option.normalPractice": "通常練習",
    "option.romajiPractice": "ローマ字練習",
    "option.annotationMode": "読み方表示",
    "option.hiragana": "ひらがな",
    "option.katakana": "カタカナ",
    "option.romaji": "ローマ字",
    "option.translationLanguage": "翻訳言語",
    "option.english": "英語",
    "option.simplifiedChinese": "簡体字中国語",
    "option.visibility": "表示を隠す",
    "option.hideOriginal": "原文を隠す",
    "option.hideReading": "読み方を隠す",
    "option.hideRomaji": "ローマ字を隠す",
    "option.keySound": "キー音",
    "option.autoRead": "自動読み上げ",
    "option.voice": "読み上げ音声",
    "option.female": "女性",
    "option.male": "男性",
    "option.speed": "読み上げ速度",
    "metric.speed": "速度",
    "metric.accuracy": "正確率",
    "metric.progress": "進捗",
    "metric.time": "時間",
    "course.search": "検索",
    "course.searchPlaceholder": "タイトル、本文、タグ",
    "course.new": "新規作成",
    "course.emptyAll": "文章がありません。日本語テキストを追加してください。",
    "course.emptySearch": "一致する文章がありません。キーワードを変えてください。",
    "course.noTags": "タグなし",
    "course.practice": "練習する",
    "course.deleteArticle": "文章を削除",
    "stats.heading": "学習統計",
    "stats.clear": "統計を消去",
    "stats.practiceCount": "練習回数",
    "stats.totalInput": "総入力",
    "stats.totalTime": "総時間",
    "stats.bestSpeed": "最高速度",
    "stats.avgAccuracy": "平均正確率",
    "stats.emptyHistory": "練習を完了すると、ここに履歴が表示されます。",
    "stats.time": "日時",
    "stats.article": "文章",
    "stats.speed": "速度",
    "stats.accuracy": "正確率",
    "stats.duration": "時間",
    "stats.chars": "文字数",
    "settings.eyebrow": "Storage",
    "settings.heading": "ローカルデータ管理",
    "settings.open": "データファイルを開く",
    "settings.save": "現在のファイルに保存",
    "settings.saveAs": "別名で保存",
    "settings.restore": "サンプルを復元",
    "settings.exportData": "バックアップをダウンロード",
    "settings.importData": "バックアップをインポート",
    "settings.exportText": "文章テキストを書き出し",
    "settings.importText": "文章テキストを読み込み",
    "settings.help": "通常は「新規作成」フォームでタイトル、タグ、本文を管理してください。バックアップは完全なデータ用、文章テキストは手編集向けです。",
    "settings.details": "内部バックアップ内容を表示",
    "settings.serverStatus": "現在はプロジェクトの data/jptype.sqlite に自動保存されています。プライベートモードでも追加した文章は保持されます。",
    "settings.fileStatus": "現在のデータファイル：{name}。教材や練習を保存すると自動同期されます。",
    "settings.fileSelected": "選択済みファイル",
    "settings.localStatus": "現在はブラウザのローカル保存を使用しています。「データファイルを開く」または「別名で保存」でローカルファイルを連携できます。",
    "settings.unsupportedStatus": "このブラウザはローカルファイルへの直接保存に対応していません。バックアップの読み込み/ダウンロードを使用できます。",
    "editor.eyebrow": "Editor",
    "editor.addTitle": "練習テキストを追加",
    "editor.editTitle": "文章を編集",
    "editor.fromUrlTitle": "Webページから追加",
    "editor.practiceCurrent": "練習する",
    "editor.close": "閉じる",
    "editor.saveClose": "保存して閉じる",
    "editor.url": "WebページURL",
    "editor.fetch": "本文を取得",
    "editor.urlHint": "Webページから本文を抽出し、タイトルと本文へ自動入力します。",
    "editor.title": "タイトル",
    "editor.tags": "タグ",
    "editor.text": "本文",
    "editor.urlRequired": "WebページURLを入力してください。",
    "editor.fetching": "Webページを取得して本文を抽出中...",
    "editor.fetched": "本文を抽出しました。出典：{url}。タグを確認して保存してください。",
    "editor.fetchFailed": "取得に失敗しました：{message}",
    "translation.loading": "翻訳中...",
    "translation.unavailable": "翻訳を利用できません",
    "confirm.clearStats": "すべての練習統計を消去しますか？教材は削除されません。",
    "confirm.restoreSeed": "サンプルを復元すると現在の教材と統計が上書きされます。続行しますか？",
    "confirm.deleteLesson": "「{title}」を削除しますか？統計記録は残ります。",
    "alert.emptyLesson": "句読点を整理した後の本文が空です。練習できる日本語を入力してください。",
    "alert.fileUnsupported": "このブラウザはローカルファイルの直接保存に対応していません。「バックアップをインポート / ダウンロード」を使用してください。",
    "alert.saveFailed": "保存に失敗しました。別名で保存をお試しください。",
    "alert.importJsonFailed": "インポート失敗：JSON形式が正しくありません。",
    "alert.importTextEmpty": "文章を認識できませんでした。例：タイトル、タグ、本文。文章間は --- で区切ります。",
  },
  en: {
    "nav.practice": "Practice",
    "nav.courses": "Courses",
    "nav.stats": "Stats",
    "nav.settings": "Data",
    "language.label": "Language",
    "language.aria": "Interface language",
    "summary.today": "Today",
    "summary.speed": "Avg speed",
    "summary.accuracy": "Accuracy",
    "unit.minute": "min",
    "unit.second": "sec",
    "unit.article": "items",
    "unit.char": "chars",
    "title.practice": "Practice",
    "title.stats": "Learning Stats",
    "title.settings": "Local Data",
    "practice.noneMeta": "Not selected",
    "practice.noLessonMeta": "No article",
    "practice.noLessonTitle": "Choose an article from Courses first",
    "practice.meta": "Sentence {current}/{total} · Auto reading",
    "practice.placeholderRomaji": "Type the romaji above...",
    "practice.placeholderNormal": "Type the current sentence...",
    "practice.hintRomaji": "Romaji practice: type the romaji target shown for the current sentence. No Japanese IME needed.",
    "practice.hintNormal": "Readings are generated automatically. Choose romaji, hiragana, or katakana in Options.",
    "practice.initialHint": "Kana, kanji, and punctuation are checked character by character. Timing starts when you type.",
    "practice.generatingRomaji": "Generating romaji...",
    "practice.generatingRomajiWait": "Generating romaji. Please wait.",
    "practice.incomplete": "The current sentence is not fully correct yet. Fix the wrong characters to continue.",
    "practice.romajiMismatch": "The current romaji does not match. Fix this word first.",
    "practice.wordMismatch": "The current word does not match. Fix this word first.",
    "practice.reading": "Reading current sentence...",
    "practice.speechListening": "Listening for Japanese...",
    "practice.speechOffline": "Recognizing with local Vosk...",
    "practice.speechUnavailable": "Speech recognition is unavailable. Check microphone permission or the local Vosk model.",
    "practice.speechEmpty": "No Japanese speech was recognized. Try again.",
    "practice.speechComplete": "Recognition complete. Edit it, then match practice.",
    "speech.eyebrow": "Speech",
    "speech.title": "Speech input",
    "speech.initial": "Use record again to start recognition.",
    "speech.placeholder": "Recognized Japanese appears here. You can edit it.",
    "speech.retry": "Record again",
    "speech.cancel": "Cancel",
    "speech.apply": "Match practice",
    "practice.completeEyebrow": "Complete",
    "practice.completeTitle": "Practice Complete",
    "practice.completeHint": "This course is complete. Practice again, or finish and leave.",
    "button.read": "Read",
    "button.speech": "Speech input",
    "button.options": "Options",
    "button.stats": "Stats",
    "button.restart": "Restart",
    "button.close": "Close",
    "button.finish": "Finish",
    "button.practiceAgain": "Practice again",
    "button.prevLesson": "Previous lesson",
    "button.nextLesson": "Next lesson",
    "button.prevLessonNamed": "Previous lesson: {title}",
    "button.nextLessonNamed": "Next lesson: {title}",
    "button.prevSentence": "Previous sentence",
    "button.nextSentence": "Next sentence",
    "button.prevSentenceNumber": "Previous sentence: {number}",
    "button.nextSentenceNumber": "Next sentence: {number}",
    "option.practiceMode": "Practice mode",
    "option.normalPractice": "Normal practice",
    "option.romajiPractice": "Romaji practice",
    "option.annotationMode": "Reading type",
    "option.hiragana": "Hiragana",
    "option.katakana": "Katakana",
    "option.romaji": "Romaji",
    "option.translationLanguage": "Translation languages",
    "option.english": "English",
    "option.simplifiedChinese": "Simplified Chinese",
    "option.visibility": "Hide display",
    "option.hideOriginal": "Hide original",
    "option.hideReading": "Hide reading",
    "option.hideRomaji": "Hide romaji",
    "option.keySound": "Key sound",
    "option.autoRead": "Auto read",
    "option.voice": "Voice",
    "option.female": "Female",
    "option.male": "Male",
    "option.speed": "Read speed",
    "metric.speed": "Speed",
    "metric.accuracy": "Accuracy",
    "metric.progress": "Progress",
    "metric.time": "Time",
    "course.search": "Search",
    "course.searchPlaceholder": "Title, body, or tags",
    "course.new": "New article",
    "course.emptyAll": "No articles yet. Add your own Japanese text first.",
    "course.emptySearch": "No matching articles. Try another keyword.",
    "course.noTags": "No tags",
    "course.practice": "Practice",
    "course.deleteArticle": "Delete article",
    "stats.heading": "Learning Stats",
    "stats.clear": "Clear stats",
    "stats.practiceCount": "Sessions",
    "stats.totalInput": "Total input",
    "stats.totalTime": "Total time",
    "stats.bestSpeed": "Best speed",
    "stats.avgAccuracy": "Avg accuracy",
    "stats.emptyHistory": "Complete one practice session and history will appear here.",
    "stats.time": "Time",
    "stats.article": "Article",
    "stats.speed": "Speed",
    "stats.accuracy": "Accuracy",
    "stats.duration": "Duration",
    "stats.chars": "Chars",
    "settings.eyebrow": "Storage",
    "settings.heading": "Local Data",
    "settings.open": "Open data file",
    "settings.save": "Save current file",
    "settings.saveAs": "Save as",
    "settings.restore": "Restore samples",
    "settings.exportData": "Download backup",
    "settings.importData": "Import backup",
    "settings.exportText": "Export article text",
    "settings.importText": "Import article text",
    "settings.help": "Most users should manage title, tags, and body with New Article. Backups are full app data; article text files are easier to edit manually.",
    "settings.details": "View internal backup content",
    "settings.serverStatus": "Currently auto-saving to project disk: data/jptype.sqlite. Articles added in private mode are also retained.",
    "settings.fileStatus": "Current data file: {name}. Courses and practice sync to it after saving.",
    "settings.fileSelected": "Selected file",
    "settings.localStatus": "Currently using browser local storage. Use Open data file or Save as to bind a local file.",
    "settings.unsupportedStatus": "This browser cannot write local files directly. You can still use backup import/download.",
    "editor.eyebrow": "Editor",
    "editor.addTitle": "Add practice text",
    "editor.editTitle": "Edit article",
    "editor.fromUrlTitle": "Add article from URL",
    "editor.practiceCurrent": "Practice",
    "editor.close": "Close",
    "editor.saveClose": "Save and close",
    "editor.url": "Page URL",
    "editor.fetch": "Fetch body",
    "editor.urlHint": "Extract body text from a URL and fill the title and body automatically.",
    "editor.title": "Title",
    "editor.tags": "Tags",
    "editor.text": "Body",
    "editor.urlRequired": "Enter a page URL.",
    "editor.fetching": "Fetching the page and extracting body text...",
    "editor.fetched": "Body extracted. Source: {url}. Confirm tags, then save.",
    "editor.fetchFailed": "Fetch failed: {message}",
    "translation.loading": "Translating...",
    "translation.unavailable": "Translation unavailable",
    "confirm.clearStats": "Clear all practice stats? Course articles will not be deleted.",
    "confirm.restoreSeed": "Restoring samples will overwrite current courses and stats. Continue?",
    "confirm.deleteLesson": "Delete “{title}”? Stats will be kept.",
    "alert.emptyLesson": "The body is empty after punctuation cleanup. Enter Japanese text for practice.",
    "alert.fileUnsupported": "This browser cannot open and save local files directly. Use Import backup / Download backup.",
    "alert.saveFailed": "Save failed. Try Save as.",
    "alert.importJsonFailed": "Import failed: invalid JSON.",
    "alert.importTextEmpty": "No articles recognized. Example format: Title, Tags, Body, separated by ---.",
  },
};

const seedLessons = [
  {
    id: "seed-n5-greeting",
    title: "朝のあいさつ",
    tags: ["日常", "かな"],
    text: "おはようございます。\n今日はいい天気ですね。\nいっしょに駅まで歩きましょう。",
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "seed-n4-konbini",
    title: "コンビニでの会話",
    tags: ["日常", "会話"],
    text: "店員：いらっしゃいませ。\nお弁当を温めますか。\n客：はい、お願いします。\n袋は一枚ください。",
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "seed-n3-work",
    title: "仕事の予定",
    tags: ["商务", "汉字"],
    text: "来週の会議では、新しい企画について説明する予定です。\n資料を確認してから、質問をまとめてください。",
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "seed-n2-news",
    title: "短いニュース",
    tags: ["新闻", "阅读"],
    text: "地域の図書館では、外国語を学ぶ人のために交流イベントを開催した。\n参加者は互いの学習方法を紹介し、継続の大切さを語った。",
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "seed-n1-essay",
    title: "継続について",
    tags: ["随笔", "长文"],
    text: "語学の上達は、短期間の努力だけで測れるものではない。\n毎日の小さな反復が、やがて自然な理解と表現につながっていく。",
    createdAt: "2026-01-01T00:00:00.000Z",
  },
];

const defaultState = () => ({
  lessons: seedLessons.map(normalizeLesson).filter(Boolean),
  sessions: [],
  selectedLessonId: seedLessons[0].id,
});

const seedLessonMap = new Map(seedLessons.map((lesson) => [lesson.id, normalizeLesson(lesson)]));

let state = loadState();
let dataFileHandle = null;
let dataFileName = "";
let isSavingFile = false;
let serverStorageAvailable = false;
let isSavingServerData = false;
let audioContext = null;
let currentTtsAudio = null;
let isComposingText = false;
let isAdvancingPractice = false;
let isSpeechRecognizing = false;
let speechDialogPosition = { x: 0, y: 0 };
let speechDialogDrag = null;
let lastIntroReadKey = "";
const readingCache = new Map();
const readingPending = new Set();
const translationCache = new Map();
const translationPending = new Set();
let practice = {
  startedAt: null,
  timer: null,
  elapsedSeconds: 0,
  sentenceIndex: 0,
  totals: null,
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
let currentLocale = loadLocale();

const views = {
  practice: $("#practiceView"),
  courses: $("#coursesView"),
  stats: $("#statsView"),
  settings: $("#settingsView"),
};

const titles = {
  practice: "title.practice",
  courses: "",
  stats: "title.stats",
  settings: "title.settings",
};

function loadLocale() {
  try {
    const locale = localStorage.getItem(LOCALE_KEY);
    return SUPPORTED_LOCALES.includes(locale) ? locale : "zh-CN";
  } catch {
    return "zh-CN";
  }
}

function saveLocale(locale) {
  try {
    localStorage.setItem(LOCALE_KEY, locale);
  } catch {}
}

function t(key, params = {}) {
  const template = messages[currentLocale]?.[key] || messages["zh-CN"][key] || key;
  return template.replace(/\{(\w+)\}/g, (_, name) => params[name] ?? "");
}

function setText(selector, key, params = {}) {
  const node = $(selector);
  if (node) node.textContent = t(key, params);
}

function setValueText(selector, text) {
  const node = $(selector);
  if (node) node.textContent = text;
}

function setButtonLabel(selector, key) {
  const node = $(selector);
  if (!node) return;
  const label = t(key);
  node.textContent = label;
  node.title = label;
  node.setAttribute("aria-label", label);
}

function setIconButtonLabel(selector, key, params = {}) {
  const node = $(selector);
  if (!node) return;
  const label = t(key, params);
  node.title = label;
  node.setAttribute("aria-label", label);
}

function setLeadingText(selector, key) {
  const node = $(selector);
  if (!node) return;
  const textNode = [...node.childNodes].find((child) => child.nodeType === Node.TEXT_NODE && child.textContent.trim());
  if (textNode) textNode.textContent = `\n                  ${t(key)}\n                  `;
}

function setTrailingText(selector, key) {
  let node = $(selector);
  if (!node) return;
  if (node.tagName === "INPUT") node = node.closest("label") || node;
  const textNode = [...node.childNodes].reverse().find((child) => child.nodeType === Node.TEXT_NODE && child.textContent.trim());
  if (textNode) textNode.textContent = `\n                    ${t(key)}\n                  `;
}

function applyLocale() {
  document.documentElement.lang = currentLocale;
  const languageToggle = $("#languageToggle");
  if (languageToggle) {
    const label = `${t("language.label")}：${localeCodes[currentLocale]}`;
    languageToggle.title = label;
    languageToggle.setAttribute("aria-label", label);
  }
  setValueText("#languageCode", localeCodes[currentLocale] || "中");

  setText('.nav-item[data-view="practice"] span', "nav.practice");
  setText('.nav-item[data-view="courses"] span', "nav.courses");
  setText('.nav-item[data-view="stats"] span', "nav.stats");
  setText('.nav-item[data-view="settings"] span', "nav.settings");
  setText(".quick-stats div:nth-child(1) .label", "summary.today");
  setText(".quick-stats div:nth-child(2) .label", "summary.speed");
  setText(".quick-stats div:nth-child(3) .label", "summary.accuracy");
  setText("#viewTitle", titles[$(".nav-item.active")?.dataset.view] || "");

  setIconButtonLabel("#readCurrentPractice", "button.read");
  setIconButtonLabel("#speechPractice", "button.speech");
  setIconButtonLabel("#togglePracticeOptions", "button.options");
  setIconButtonLabel("#togglePracticeStats", "button.stats");
  setIconButtonLabel("#restartPractice", "button.restart");
  setIconButtonLabel("#closePractice", "button.close");
  setIconButtonLabel("#finishPractice", "button.finish");
  setText("#practiceCompleteTitle", "practice.completeTitle");
  setText(".practice-complete-dialog .eyebrow", "practice.completeEyebrow");
  setText(".practice-complete-dialog .hint", "practice.completeHint");
  setButtonLabel("#practiceAgain", "button.practiceAgain");
  setButtonLabel("#completePracticeExit", "button.finish");
  setText(".speech-dialog .eyebrow", "speech.eyebrow");
  setText("#speechDialogTitle", "speech.title");
  setText("#speechDialogStatus", "speech.initial");
  $("#speechTranscript")?.setAttribute("placeholder", t("speech.placeholder"));
  setButtonLabel("#speechRetry", "speech.retry");
  setButtonLabel("#speechCancel", "speech.cancel");
  setButtonLabel("#speechApply", "speech.apply");

  setLeadingText(".options-popover label:nth-of-type(1)", "option.practiceMode");
  setText('#practiceMode option[value="normal"]', "option.normalPractice");
  setText('#practiceMode option[value="romaji"]', "option.romajiPractice");
  setLeadingText(".options-popover label:nth-of-type(2)", "option.annotationMode");
  setText('#annotationMode option[value="hiragana"]', "option.hiragana");
  setText('#annotationMode option[value="katakana"]', "option.katakana");
  setText('#annotationMode option[value="romaji"]', "option.romaji");
  setText(".translation-options > span", "option.translationLanguage");
  setTrailingText('.translation-options .toggle-row:nth-of-type(1)', "option.english");
  setTrailingText('.translation-options .toggle-row:nth-of-type(2)', "option.simplifiedChinese");
  setText(".hide-options > span", "option.visibility");
  setTrailingText("#hideOriginalToggle", "option.hideOriginal");
  setTrailingText("#hideReadingToggle", "option.hideReading");
  setTrailingText("#hideRomajiToggle", "option.hideRomaji");
  setTrailingText("#soundToggle", "option.keySound");
  setTrailingText("#autoReadToggle", "option.autoRead");
  setLeadingText(".options-popover label:nth-of-type(5)", "option.voice");
  setText('#readVoiceMode option[value="female"]', "option.female");
  setText('#readVoiceMode option[value="male"]', "option.male");
  setLeadingText(".options-popover label:nth-of-type(6)", "option.speed");
  setText(".stats-popover .metric-grid div:nth-child(1) span", "metric.speed");
  setText(".stats-popover .metric-grid div:nth-child(2) span", "metric.accuracy");
  setText(".stats-popover .metric-grid div:nth-child(3) span", "metric.progress");
  setText(".stats-popover .metric-grid div:nth-child(4) span", "metric.time");
  setIconButtonLabel("#prevLessonPractice", "button.prevLesson");
  setIconButtonLabel("#nextLessonPractice", "button.nextLesson");
  setIconButtonLabel("#prevSentencePractice", "button.prevSentence");
  setIconButtonLabel("#nextSentencePractice", "button.nextSentence");

  setLeadingText(".library-toolbar label:nth-child(1)", "course.search");
  $("#courseSearch")?.setAttribute("placeholder", t("course.searchPlaceholder"));
  setIconButtonLabel("#newLesson", "course.new");

  setText("#statsHeading", "stats.heading");
  setText("#clearStats", "stats.clear");
  setText("#settingsView .panel-header .eyebrow", "settings.eyebrow");
  setText("#settingsHeading", "settings.heading");
  setText("#openDataFile", "settings.open");
  setText("#saveDataFile", "settings.save");
  setText("#saveDataAs", "settings.saveAs");
  setText("#resetSeed", "settings.restore");
  setText("#exportData", "settings.exportData");
  setLeadingText('label.file-button:has(#importData)', "settings.importData");
  setText("#exportText", "settings.exportText");
  setLeadingText('label.file-button:has(#importText)', "settings.importText");
  setText("#settingsView .settings-panel > .hint:last-of-type", "settings.help");
  setText(".storage-details summary", "settings.details");

  setText(".editor-header .eyebrow", "editor.eyebrow");
  setButtonLabel("#practiceCurrentLesson", "editor.practiceCurrent");
  setButtonLabel("#closeLessonEditor", "editor.close");
  setButtonLabel("#saveAndCloseLesson", "editor.saveClose");
  setLeadingText(".url-import-box label", "editor.url");
  setText("#importUrl", "editor.fetch");
  setLeadingText(".editor-fields label:nth-child(1)", "editor.title");
  setLeadingText(".editor-fields label:nth-child(2)", "editor.tags");
  setLeadingText('#lessonForm > label[for], #lessonForm > label', "editor.text");
}

function loadState() {
  let raw = "";
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    raw = "";
  }
  if (!raw) return defaultState();

  try {
    return normalizeState(JSON.parse(raw), true);
  } catch {
    return defaultState();
  }
}

function migrateLesson(lesson) {
  if (seedLessonMap.has(lesson?.id)) return seedLessonMap.get(lesson.id);
  return normalizeLesson(lesson);
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state, null, 2));
  } catch {
    // The local server save below is the durable path for incognito/private windows.
  }
  renderAll();
  saveServerData();
  autosaveDataFile();
}

async function loadServerData() {
  try {
    const response = await fetch("/api/data", { cache: "no-store" });
    if (response.ok) {
      state = normalizeState(await response.json(), false);
      serverStorageAvailable = true;
      clearReadingCache();
      resetPractice(false);
      renderAll();
      return;
    }

    const created = await saveServerData();
    serverStorageAvailable = created;
    renderFileStatus();
  } catch {
    serverStorageAvailable = false;
    renderFileStatus();
  }
}

async function saveServerData() {
  if (isSavingServerData) return serverStorageAvailable;
  isSavingServerData = true;
  try {
    const response = await fetch("/api/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state, null, 2),
    });
    serverStorageAvailable = response.ok;
  } catch {
    serverStorageAvailable = false;
  } finally {
    isSavingServerData = false;
    renderFileStatus();
  }
  return serverStorageAvailable;
}

function setView(viewName) {
  document.body.classList.toggle("practice-active", viewName === "practice");
  $$(".nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === viewName);
  });
  Object.entries(views).forEach(([name, node]) => {
    node.classList.toggle("active", name === viewName);
  });
  $("#mainTopbar").hidden = viewName === "courses";
  $("#viewTitle").textContent = titles[viewName] ? t(titles[viewName]) : "";
  if (viewName === "settings") renderStoragePreview();
}

function selectedLesson() {
  return state.lessons.find((lesson) => lesson.id === state.selectedLessonId) || state.lessons[0];
}

function renderAll() {
  renderQuickStats();
  renderPractice();
  renderCourseBoard();
  renderStats();
  renderStoragePreview();
  renderFileStatus();
}

function renderQuickStats() {
  const today = new Date().toDateString();
  const todaySessions = state.sessions.filter((session) => new Date(session.finishedAt).toDateString() === today);
  const allSessions = state.sessions;
  const seconds = todaySessions.reduce((sum, session) => sum + session.elapsedSeconds, 0);
  const avgSpeed = average(allSessions.map((session) => session.cpm));
  const avgAccuracy = average(allSessions.map((session) => session.accuracy));

  $("#todayMinutes").textContent = `${Math.round(seconds / 60)} ${t("unit.minute")}`;
  $("#avgSpeed").textContent = `${Math.round(avgSpeed)} CPM`;
  $("#avgAccuracy").textContent = `${Math.round(avgAccuracy)}%`;
}

function renderPractice() {
  const lesson = selectedLesson();
  if (!lesson) {
    $("#selectedMeta").textContent = t("practice.noLessonMeta");
    $("#selectedTitle").textContent = t("practice.noLessonTitle");
    $("#textDisplay").innerHTML = "";
    setPracticeTranslations([]);
    updatePracticeLessonNav();
    updatePracticeSentenceNav(null);
    return;
  }

  const target = currentTargetText();
  const sentences = lessonSentences(lesson);
  $("#selectedMeta").textContent = t("practice.meta", {
    current: practice.sentenceIndex + 1,
    total: sentences.length,
  });
  $("#selectedTitle").textContent = lesson.title;
  $("#typingInput").placeholder =
    practiceMode() === "romaji" ? t("practice.placeholderRomaji") : t("practice.placeholderNormal");
  $("#practiceHint").textContent =
    practiceMode() === "romaji"
      ? t("practice.hintRomaji")
      : t("practice.hintNormal");
  renderTextDisplay();
  updatePracticeLessonNav();
  updatePracticeSentenceNav(sentences);
  updateLiveMetrics();
  queueIntroReadCurrentSentence(lesson);
}

function renderPracticeTranslations(lesson) {
  const translationPanel = $("#translationPanel");
  if (!translationPanel) return;

  const modes = selectedTranslationModes();
  const text = currentSentence(lesson).text;
  const requestKey = `${lesson.id}:${practice.sentenceIndex}:${modes.join(",")}:${text}`;
  translationPanel.dataset.translationKey = requestKey;
  translationPanel.hidden = modes.length === 0;

  if (!modes.length || !text) {
    setPracticeTranslations([]);
    return;
  }

  const cachedTranslations = modes
    .map((mode) => ({ to: mode, text: translationCache.get(`${mode}:${text}`)?.text || "" }))
    .filter((translation) => translation.text);
  setPracticeTranslations(
    modes.map((mode) => cachedTranslations.find((translation) => translation.to === mode) || { to: mode, text: t("translation.loading") }),
  );

  const missingModes = modes.filter((mode) => !translationCache.has(`${mode}:${text}`));
  if (!missingModes.length) return;

  const pendingKey = `${missingModes.join(",")}:${text}`;
  if (translationPending.has(pendingKey)) return;
  translationPending.add(pendingKey);

  fetch("/api/translate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, targets: missingModes }),
  })
    .then((response) => {
      if (!response.ok) throw new Error("Translation failed");
      return response.json();
    })
    .then((translation) => {
      const translations = Array.isArray(translation.translations) ? translation.translations : [translation];
      translations.forEach((item) => {
        if (item?.to && item?.text) translationCache.set(`${item.to}:${text}`, { text: item.text });
      });
      if ($("#translationPanel")?.dataset.translationKey !== requestKey) return;
      setPracticeTranslations(
        modes.map((mode) => ({
          to: mode,
          text: translationCache.get(`${mode}:${text}`)?.text || t("translation.unavailable"),
        })),
      );
    })
    .catch(() => {
      if ($("#translationPanel")?.dataset.translationKey !== requestKey) return;
      setPracticeTranslations(modes.map((mode) => ({ to: mode, text: t("translation.unavailable") })));
    })
    .finally(() => translationPending.delete(pendingKey));
}

function setPracticeTranslations(translations) {
  const container = $("#translationItems");
  if (!container) return;
  container.innerHTML = translations
    .filter((translation) => translation.text)
    .map((translation) => `<p>${escapeHtml(translation.text)}</p>`)
    .join("");
}

function renderLessonList() {
  const container = $("#lessonList");
  if (!container) return;
  const lessons = state.lessons;
  container.innerHTML = "";

  if (!lessons.length) {
    container.innerHTML = `<div class="empty">${t("course.emptyAll")}</div>`;
    return;
  }

  lessons.forEach((lesson) => {
    const button = document.createElement("button");
    button.className = `lesson-card ${lesson.id === state.selectedLessonId ? "active" : ""}`;
    button.type = "button";
    button.innerHTML = `
      <h4>${escapeHtml(lesson.title)}</h4>
      <p>${escapeHtml(lesson.text.slice(0, 62))}${lesson.text.length > 62 ? "..." : ""}</p>
      <div class="badge-row">
        ${lesson.tags.map((tag) => `<span class="badge">${escapeHtml(tag)}</span>`).join("")}
      </div>
    `;
    button.addEventListener("click", () => selectLesson(lesson.id));
    container.append(button);
  });
}

function renderTextDisplay() {
  const lesson = selectedLesson();
  const sentence = currentSentence(lesson);
  const annotationUnits = currentAnnotationUnits(lesson);
  const inputChars = [...$("#typingInput").value];
  const normalMode = practiceMode() === "normal";
  const romajiFollowedIndexes = normalMode ? new Set() : romajiFollowedOriginalIndexes(sentence, $("#typingInput").value);
  const currentIndex = isComposingText
    ? inputChars.length
    : normalMode
      ? currentPracticeIndex(sentence.text, $("#typingInput").value, annotationUnits)
      : currentOriginalIndexForRomaji(sentence, $("#typingInput").value);
  const chars = [...sentence.text]
    .map((char, index) => {
      const typed = normalMode ? inputChars[index] : undefined;
      const reading = annotationForMode(annotationUnits[index]?.reading || "");
      let className = "char";
      if (char === " ") className += " space-char";
      if (typed !== undefined) className += typed === char ? " correct" : " wrong";
      if (!normalMode && romajiFollowedIndexes.has(index)) className += " correct";
      if (index === currentIndex) className += " current";
      const content = char === " " ? "&nbsp;" : escapeHtml(char);
      const unitClass = `char-unit${isWordStart(annotationUnits, index) ? " word-start" : ""}`;
      return `<span class="${unitClass}"><span class="char-reading">${escapeHtml(reading)}</span><span class="${className}">${content}</span></span>`;
    })
    .join("");
  $("#textDisplay").innerHTML = `${chars}${translationPanelHtml()}`;
  renderRomajiGuide();
  applyPracticeVisibilityOptions();
  renderPracticeTranslations(lesson);
}

function translationPanelHtml() {
  return `
    <div class="translation-panel" id="translationPanel" aria-label="原文翻译" hidden>
      <div id="translationItems"></div>
    </div>
  `;
}

function renderRomajiGuide() {
  const guide = $("#romajiGuide");
  if (!guide) return;
  if (practiceMode() !== "romaji") {
    guide.hidden = true;
    guide.innerHTML = "";
    return;
  }

  const target = currentTargetText();
  const inputChars = [...$("#typingInput").value];
  guide.hidden = false;
  if (!target) {
    guide.textContent = t("practice.generatingRomaji");
    return;
  }

  guide.innerHTML = [...target]
    .map((char, index) => {
      const typed = inputChars[index];
      let className = "romaji-char";
      if (char === " ") className += " romaji-space";
      if (typed !== undefined) className += typed === char ? " correct" : " wrong";
      if (index === inputChars.length) className += " current";
      return `<span class="${className}">${char === " " ? "&nbsp;" : escapeHtml(char)}</span>`;
    })
    .join("");
  applyPracticeVisibilityOptions();
}

function applyPracticeVisibilityOptions() {
  const textDisplay = $("#textDisplay");
  const romajiGuide = $("#romajiGuide");
  textDisplay.classList.toggle("hide-original", $("#hideOriginalToggle")?.checked);
  textDisplay.classList.toggle("hide-reading", $("#hideReadingToggle")?.checked);
  romajiGuide.classList.toggle("hide-romaji", $("#hideRomajiToggle")?.checked);
}

function isWordStart(units, index) {
  const current = units?.[index];
  if (!current || current.char === " " || current.wordIndex === null || current.wordIndex === undefined) return false;
  const previous = units[index - 1];
  return index > 0 && previous?.wordIndex !== current.wordIndex;
}

function renderCourseBoard() {
  const board = $("#courseBoard");
  const count = $("#courseCount");
  const query = ($("#courseSearch")?.value || "").trim().toLowerCase();
  const lessons = state.lessons.filter((lesson) => {
    const haystack = [lesson.title, lesson.text, ...lesson.tags].join(" ").toLowerCase();
    return !query || haystack.includes(query);
  });

  board.innerHTML = "";
  if (count) count.textContent = `${lessons.length} / ${state.lessons.length} ${t("unit.article")}`;

  if (!state.lessons.length) {
    board.innerHTML = `<div class="empty">${t("course.emptyAll")}</div>`;
    return;
  }

  if (!lessons.length) {
    board.innerHTML = `<div class="empty">${t("course.emptySearch")}</div>`;
    return;
  }

  lessons.forEach((lesson) => {
    const item = document.createElement("div");
    item.className = `course-row ${lesson.id === $("#lessonId").value ? "active" : ""}`;
    const tags = lesson.tags.slice(0, 3).map(escapeHtml).join(" / ") || t("course.noTags");
    const deleteLabel = escapeHtml(t("course.deleteArticle"));
    item.innerHTML = `
      <button class="course-row-delete" type="button" data-delete-id="${escapeHtml(lesson.id)}" title="${deleteLabel}" aria-label="${deleteLabel}">
        <svg class="practice-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18 6L6 18"></path>
          <path d="M6 6l12 12"></path>
        </svg>
      </button>
      <div class="course-row-main">
        <strong>${escapeHtml(lesson.title)}</strong>
        <p>${escapeHtml(lesson.text.slice(0, 86))}${lesson.text.length > 86 ? "..." : ""}</p>
      </div>
      <span class="course-row-count">${lesson.text.length} ${t("unit.char")}</span>
      <span class="course-row-tags">${tags}</span>
      <div class="course-row-actions">
        <button class="primary-button compact-button" type="button" data-practice-id="${escapeHtml(lesson.id)}">${t("course.practice")}</button>
      </div>
    `;
    item.addEventListener("click", (event) => {
      if (event.target.closest("[data-delete-id]")) {
        deleteLessonById(lesson.id);
        return;
      }
      if (event.target.closest("[data-practice-id]")) {
        startLessonPractice(lesson.id);
        return;
      }
      editLesson(lesson.id);
    });
    board.append(item);
  });
}

function renderStats() {
  const sessions = [...state.sessions].sort((a, b) => new Date(b.finishedAt) - new Date(a.finishedAt));
  const totalSeconds = sessions.reduce((sum, session) => sum + session.elapsedSeconds, 0);
  const totalChars = sessions.reduce((sum, session) => sum + session.totalChars, 0);
  const bestCpm = sessions.reduce((max, session) => Math.max(max, session.cpm), 0);
  const avgAccuracy = average(sessions.map((session) => session.accuracy));

  $("#statsCards").innerHTML = [
    [t("stats.practiceCount"), `${sessions.length}`],
    [t("stats.totalInput"), `${totalChars} ${t("unit.char")}`],
    [t("stats.totalTime"), formatDuration(totalSeconds)],
    [t("stats.bestSpeed"), `${Math.round(bestCpm)} CPM`],
    [t("stats.avgAccuracy"), `${Math.round(avgAccuracy)}%`],
  ]
    .map(([label, value]) => `<article><span>${label}</span><strong>${value}</strong></article>`)
    .join("");

  if (!sessions.length) {
    $("#historyTable").innerHTML = `<div class="empty">${t("stats.emptyHistory")}</div>`;
    return;
  }

  $("#historyTable").innerHTML = `
    <table>
      <thead>
        <tr>
          <th>${t("stats.time")}</th>
          <th>${t("stats.article")}</th>
          <th>${t("stats.speed")}</th>
          <th>${t("stats.accuracy")}</th>
          <th>${t("stats.duration")}</th>
          <th>${t("stats.chars")}</th>
        </tr>
      </thead>
      <tbody>
        ${sessions
          .map(
            (session) => `
              <tr>
                <td>${formatDate(session.finishedAt)}</td>
                <td>${escapeHtml(session.lessonTitle)}</td>
                <td>${Math.round(session.cpm)} CPM</td>
                <td>${Math.round(session.accuracy)}%</td>
                <td>${formatDuration(session.elapsedSeconds)}</td>
                <td>${session.totalChars}</td>
              </tr>
            `,
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function renderStoragePreview() {
  const preview = $("#storagePreview");
  if (preview) preview.textContent = JSON.stringify(state, null, 2);
}

function renderFileStatus() {
  const status = $("#fileStatus");
  if (!status) return;

  if (serverStorageAvailable) {
    status.textContent = t("settings.serverStatus");
    return;
  }

  if (dataFileHandle) {
    status.textContent = t("settings.fileStatus", { name: dataFileName || t("settings.fileSelected") });
    return;
  }

  if (supportsFileSystemAccess()) {
    status.textContent = t("settings.localStatus");
    return;
  }

  status.textContent = t("settings.unsupportedStatus");
}

function selectLesson(id) {
  state.selectedLessonId = id;
  resetPractice(false);
  saveState();
}

function clearReadingCache() {
  readingCache.clear();
  readingPending.clear();
}

function startLessonPractice(id) {
  state.selectedLessonId = id;
  resetPractice(false);
  practice.sentenceIndex = 0;
  practice.totals = emptyPracticeTotals();
  saveState();
  setView("practice");
  renderPractice();
  $("#typingInput").focus();
}

function currentPracticeLessonIndex() {
  const lesson = selectedLesson();
  return lesson ? state.lessons.findIndex((item) => item.id === lesson.id) : -1;
}

function updatePracticeLessonNav() {
  const previousButton = $("#prevLessonPractice");
  const nextButton = $("#nextLessonPractice");
  if (!previousButton || !nextButton) return;

  const index = currentPracticeLessonIndex();
  const previousLesson = index > 0 ? state.lessons[index - 1] : null;
  const nextLesson = index >= 0 && index < state.lessons.length - 1 ? state.lessons[index + 1] : null;

  previousButton.disabled = !previousLesson;
  nextButton.disabled = !nextLesson;
  previousButton.title = previousLesson ? t("button.prevLessonNamed", { title: previousLesson.title }) : t("button.prevLesson");
  nextButton.title = nextLesson ? t("button.nextLessonNamed", { title: nextLesson.title }) : t("button.nextLesson");
  previousButton.setAttribute("aria-label", previousButton.title);
  nextButton.setAttribute("aria-label", nextButton.title);
}

function switchPracticeLesson(offset) {
  const index = currentPracticeLessonIndex();
  const lesson = state.lessons[index + offset];
  if (!lesson) return;
  startLessonPractice(lesson.id);
}

function updatePracticeSentenceNav(sentences = null) {
  const previousButton = $("#prevSentencePractice");
  const nextButton = $("#nextSentencePractice");
  if (!previousButton || !nextButton) return;

  const lesson = selectedLesson();
  const sentenceList = sentences || (lesson ? lessonSentences(lesson) : []);
  const previousSentence = practice.sentenceIndex > 0 ? sentenceList[practice.sentenceIndex - 1] : null;
  const nextSentence = practice.sentenceIndex < sentenceList.length - 1 ? sentenceList[practice.sentenceIndex + 1] : null;

  previousButton.disabled = !previousSentence;
  nextButton.disabled = !nextSentence;
  previousButton.title = previousSentence ? t("button.prevSentenceNumber", { number: practice.sentenceIndex }) : t("button.prevSentence");
  nextButton.title = nextSentence ? t("button.nextSentenceNumber", { number: practice.sentenceIndex + 2 }) : t("button.nextSentence");
  previousButton.setAttribute("aria-label", previousButton.title);
  nextButton.setAttribute("aria-label", nextButton.title);
}

function switchPracticeSentence(offset) {
  const lesson = selectedLesson();
  if (!lesson) return;

  const sentences = lessonSentences(lesson);
  const nextIndex = practice.sentenceIndex + offset;
  if (nextIndex < 0 || nextIndex >= sentences.length) return;

  resetPractice(false);
  practice.sentenceIndex = nextIndex;
  renderPractice();
  $("#typingInput").focus();
}

function closePractice() {
  resetPractice(false);
  renderPractice();
  setView("courses");
}

function togglePracticePanel(id) {
  const panel = $(`#${id}`);
  const other = id === "practiceOptionsPanel" ? $("#practiceStatsPanel") : $("#practiceOptionsPanel");
  if (!panel) return;
  const shouldOpen = panel.hidden;
  panel.hidden = !shouldOpen;
  if (other && shouldOpen) other.hidden = true;
}

function closePracticePanel(id) {
  const panel = $(`#${id}`);
  if (panel) panel.hidden = true;
}

function closePracticeOptionsOnOutsideClick(event) {
  const panel = $("#practiceOptionsPanel");
  const trigger = $("#togglePracticeOptions");
  if (!panel || !trigger) return;
  if (panel.hidden) return;
  if (panel.contains(event.target) || trigger.contains(event.target)) return;
  panel.hidden = true;
}

function readCurrentPractice() {
  if (isAdvancingPractice) return;
  const lesson = selectedLesson();
  if (!lesson) return;
  speakSentenceIfNeeded(currentSentence(lesson).text, true);
  $("#typingInput").focus();
}

function startSpeechPractice() {
  if (isAdvancingPractice) return;
  const lesson = selectedLesson();
  if (!lesson) return;
  openSpeechDialog();
  runSpeechRecognitionIntoDialog();
}

function openSpeechDialog() {
  const overlay = $("#speechDialogOverlay");
  if (!overlay) return;
  overlay.hidden = false;
  clampSpeechDialogPosition();
  setSpeechDialogStatus("practice.speechListening");
  setTimeout(() => $("#speechTranscript")?.focus(), 0);
}

function closeSpeechDialog() {
  const overlay = $("#speechDialogOverlay");
  if (!overlay) return;
  overlay.hidden = true;
  speechDialogDrag = null;
  $("#typingInput").focus();
}

function setSpeechDialogPosition(x, y) {
  const dialog = $(".speech-dialog");
  speechDialogPosition = { x, y };
  if (!dialog) return;
  dialog.style.setProperty("--speech-dialog-x", `${Math.round(x)}px`);
  dialog.style.setProperty("--speech-dialog-y", `${Math.round(y)}px`);
}

function clampSpeechDialogPosition(x = speechDialogPosition.x, y = speechDialogPosition.y) {
  const dialog = $(".speech-dialog");
  if (!dialog) return;
  const rect = dialog.getBoundingClientRect();
  const deltaX = x - speechDialogPosition.x;
  const deltaY = y - speechDialogPosition.y;
  const margin = 8;
  let nextX = x;
  let nextY = y;
  const left = rect.left + deltaX;
  const right = rect.right + deltaX;
  const top = rect.top + deltaY;
  const bottom = rect.bottom + deltaY;

  if (left < margin) nextX += margin - left;
  if (right > window.innerWidth - margin) nextX -= right - (window.innerWidth - margin);
  if (top < margin) nextY += margin - top;
  if (bottom > window.innerHeight - margin) nextY -= bottom - (window.innerHeight - margin);
  setSpeechDialogPosition(nextX, nextY);
}

function startSpeechDialogDrag(event) {
  if (event.button !== undefined && event.button !== 0) return;
  const dialog = $(".speech-dialog");
  if (!dialog) return;
  speechDialogDrag = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    originX: speechDialogPosition.x,
    originY: speechDialogPosition.y,
  };
  dialog.setPointerCapture?.(event.pointerId);
  event.preventDefault();
}

function dragSpeechDialog(event) {
  if (!speechDialogDrag || event.pointerId !== speechDialogDrag.pointerId) return;
  clampSpeechDialogPosition(
    speechDialogDrag.originX + event.clientX - speechDialogDrag.startX,
    speechDialogDrag.originY + event.clientY - speechDialogDrag.startY,
  );
}

function stopSpeechDialogDrag(event) {
  if (!speechDialogDrag || event.pointerId !== speechDialogDrag.pointerId) return;
  $(".speech-dialog")?.releasePointerCapture?.(event.pointerId);
  speechDialogDrag = null;
}

function setupSpeechDialogDrag() {
  const handle = $(".speech-dialog .panel-header");
  if (!handle) return;
  handle.addEventListener("pointerdown", startSpeechDialogDrag);
  window.addEventListener("pointermove", dragSpeechDialog);
  window.addEventListener("pointerup", stopSpeechDialogDrag);
  window.addEventListener("pointercancel", stopSpeechDialogDrag);
  window.addEventListener("resize", () => clampSpeechDialogPosition());
}

function setSpeechDialogStatus(key) {
  const status = $("#speechDialogStatus");
  if (status) status.textContent = t(key);
}

function setSpeechTranscript(text) {
  const transcript = $("#speechTranscript");
  if (transcript) transcript.value = text || "";
}

async function runSpeechRecognitionIntoDialog() {
  if (isSpeechRecognizing) return;
  isSpeechRecognizing = true;
  $("#speechPractice")?.classList.add("active");
  try {
    let text = "";
    if (navigator.onLine !== false) {
      try {
        text = await recognizeWithWebSpeech();
      } catch {
        text = "";
      }
    }
    if (!text) text = await recognizeWithVosk();
    setSpeechTranscript(text);
    setSpeechDialogStatus(text ? "practice.speechComplete" : "practice.speechEmpty");
  } catch {
    setSpeechDialogStatus("practice.speechUnavailable");
  } finally {
    isSpeechRecognizing = false;
    $("#speechPractice")?.classList.remove("active");
    $("#speechTranscript")?.focus();
  }
}

function applySpeechDialogTranscript() {
  const text = $("#speechTranscript").value;
  if (!sanitizePracticeText(text)) {
    setSpeechDialogStatus("practice.speechEmpty");
    $("#speechTranscript")?.focus();
    return;
  }
  applySpeechPracticeText(text);
  closeSpeechDialog();
}

function recognizeWithWebSpeech() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return Promise.reject(new Error("Web Speech API is unavailable"));
  setSpeechDialogStatus("practice.speechListening");
  return new Promise((resolve, reject) => {
    const recognition = new SpeechRecognition();
    let transcript = "";
    recognition.lang = "ja-JP";
    recognition.interimResults = false;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      transcript = [...event.results]
        .map((result) => result?.[0]?.transcript || "")
        .join("")
        .trim();
    };
    recognition.onerror = () => reject(new Error("Web Speech recognition failed"));
    recognition.onend = () => (transcript ? resolve(transcript) : reject(new Error("No speech recognized")));
    recognition.start();
  });
}

async function recognizeWithVosk() {
  setSpeechDialogStatus("practice.speechOffline");
  const audio = await recordSpeechWav();
  const response = await fetch("/api/speech-recognition", {
    method: "POST",
    headers: { "Content-Type": "audio/wav" },
    body: audio,
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Vosk recognition failed");
  return result.text || "";
}

async function recordSpeechWav(durationMs = 4200) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error("Microphone capture is unavailable");
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  const audioContext = new AudioContext();
  const source = audioContext.createMediaStreamSource(stream);
  const processor = audioContext.createScriptProcessor(4096, 1, 1);
  const chunks = [];
  processor.onaudioprocess = (event) => {
    chunks.push(new Float32Array(event.inputBuffer.getChannelData(0)));
  };
  source.connect(processor);
  processor.connect(audioContext.destination);

  await wait(durationMs);
  processor.disconnect();
  source.disconnect();
  stream.getTracks().forEach((track) => track.stop());
  const sampleRate = audioContext.sampleRate;
  await audioContext.close();
  return encodeWav(resampleAudio(mergeAudioChunks(chunks), sampleRate, 16000), 16000);
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function mergeAudioChunks(chunks) {
  const length = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
  const merged = new Float32Array(length);
  let offset = 0;
  chunks.forEach((chunk) => {
    merged.set(chunk, offset);
    offset += chunk.length;
  });
  return merged;
}

function resampleAudio(samples, fromRate, toRate) {
  if (fromRate === toRate) return samples;
  const ratio = fromRate / toRate;
  const length = Math.max(1, Math.round(samples.length / ratio));
  const output = new Float32Array(length);
  for (let index = 0; index < length; index += 1) {
    const sourceIndex = index * ratio;
    const left = Math.floor(sourceIndex);
    const right = Math.min(samples.length - 1, left + 1);
    const amount = sourceIndex - left;
    output[index] = samples[left] * (1 - amount) + samples[right] * amount;
  }
  return output;
}

function encodeWav(samples, sampleRate) {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  writeAscii(view, 0, "RIFF");
  view.setUint32(4, 36 + samples.length * 2, true);
  writeAscii(view, 8, "WAVE");
  writeAscii(view, 12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeAscii(view, 36, "data");
  view.setUint32(40, samples.length * 2, true);
  samples.forEach((sample, index) => {
    const clamped = Math.max(-1, Math.min(1, sample));
    view.setInt16(44 + index * 2, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
  });
  return new Blob([view], { type: "audio/wav" });
}

function writeAscii(view, offset, value) {
  [...value].forEach((char, index) => view.setUint8(offset + index, char.charCodeAt(0)));
}

function applySpeechPracticeText(text) {
  const normalized = speechTextForCurrentTarget(text);
  if (!normalized) {
    $("#practiceHint").textContent = t("practice.speechEmpty");
    return;
  }
  $("#typingInput").value = normalized;
  handleTypingInput(false);
}

function speechTextForCurrentTarget(text) {
  const value = sanitizePracticeText(text);
  if (!value) return "";
  const matched = speechMatchedInputPrefix(value);
  if (matched) return matched;
  const lesson = selectedLesson();
  const sentence = lesson ? currentSentence(lesson) : null;
  if (speechOriginalSegments(sentence).length) return "";
  if (practiceMode() !== "romaji") return value;
  return cleanRomaji(window.JPReading?.toRomaji ? window.JPReading.toRomaji(toHiragana(value)) : toRomaji(toHiragana(value)));
}

function speechMatchedInputPrefix(text) {
  const lesson = selectedLesson();
  const sentence = lesson ? currentSentence(lesson) : null;
  const segments = speechOriginalSegments(sentence);
  if (!segments.length) return "";
  const originalEnd = speechBestSegmentPrefix(text, segments);
  if (!originalEnd) return "";
  if (practiceMode() === "romaji") return romajiPrefixForOriginalEnd(sentence, originalEnd);
  return [...sentence.text].slice(0, originalEnd).join("");
}

function speechOriginalSegments(sentence) {
  const chars = [...String(sentence?.text || "")];
  if (!chars.length) return [];
  const units = sentence?.readingData?.units || [];
  const segments = [];
  let index = 0;

  while (index < chars.length) {
    const unit = units[index] || { char: chars[index], reading: "" };
    const char = unit.char || chars[index];
    if (!normalizeJapaneseSpeechText(char) && !normalizeJapaneseSpeechReading(unit.reading || char)) {
      if (segments.length) {
        segments[segments.length - 1].text += char;
        segments[segments.length - 1].end = index + 1;
      }
      index += 1;
      continue;
    }

    const start = index;
    const wordIndex = unit.wordIndex;
    let text = "";
    let reading = "";
    while (
      index < chars.length &&
      (wordIndex === null || wordIndex === undefined || units[index]?.wordIndex === wordIndex)
    ) {
      const currentUnit = units[index] || { char: chars[index], reading: "" };
      const currentChar = currentUnit.char || chars[index];
      if (
        index > start &&
        wordIndex !== null &&
        wordIndex !== undefined &&
        (currentUnit.wordIndex === null || currentUnit.wordIndex === undefined)
      ) {
        break;
      }
      text += currentChar;
      reading += kanaReadingForRomaji(currentUnit) || currentUnit.reading || currentChar;
      index += 1;
      if (wordIndex === null || wordIndex === undefined) break;
    }

    segments.push({ start, end: index, text, reading });
  }

  return segments;
}

function speechBestSegmentPrefix(speechText, segments) {
  const candidateSurface = normalizeJapaneseSpeechText(speechText);
  const candidateReading = normalizeJapaneseSpeechReading(speechText);
  let surface = "";
  let reading = "";
  let bestEnd = 0;

  for (const segment of segments) {
    surface += normalizeJapaneseSpeechText(segment.text);
    reading += normalizeJapaneseSpeechReading(segment.reading || segment.text);
    const surfaceMatches = surface && candidateSurface.startsWith(surface);
    const readingMatches = reading && candidateReading.startsWith(reading);
    if (!surfaceMatches && !readingMatches) break;
    bestEnd = segment.end;
  }

  return bestEnd;
}

function romajiPrefixForOriginalEnd(sentence, originalEnd) {
  const pieces = sentenceRomajiDisplayPieces(sentence);
  const included = [];
  pieces.forEach((piece, index) => {
    if (piece.romaji === " ") {
      const next = pieces.slice(index + 1).find((item) => item.romaji !== " ");
      if (included.length && next && next.end <= originalEnd) included.push(piece.romaji);
      return;
    }
    if (piece.end <= originalEnd) included.push(piece.romaji);
  });
  return included.join("").replace(/\s+/g, " ").trim();
}

function normalizeJapaneseSpeechText(text) {
  return String(text || "")
    .replace(/[、。，．！？!?「」『』（）()\s　]/g, "")
    .trim();
}

function normalizeJapaneseSpeechReading(text) {
  return normalizeJapaneseSpeechText(sanitizeReading(text));
}

function queueIntroReadCurrentSentence(lesson) {
  if (!views.practice.classList.contains("active") || isAdvancingPractice || !$("#autoReadToggle")?.checked) return;
  const sentence = currentSentence(lesson);
  if (!sentence.text) return;
  const key = `${lesson.id}:${practice.sentenceIndex}:${sentence.text}`;
  if (key === lastIntroReadKey) return;
  lastIntroReadKey = key;
  setTimeout(() => {
    if (!views.practice.classList.contains("active") || isAdvancingPractice) return;
    speakSentenceIfNeeded(sentence.text);
  }, 180);
}

function startPracticeTimer() {
  if (practice.startedAt) return;
  practice.startedAt = Date.now();
  practice.timer = setInterval(() => {
    practice.elapsedSeconds = Math.max(1, Math.floor((Date.now() - practice.startedAt) / 1000));
    updateLiveMetrics();
  }, 500);
}

function resetPractice(shouldRender = true) {
  clearInterval(practice.timer);
  stopCurrentTtsAudio();
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  isAdvancingPractice = false;
  lastIntroReadKey = "";
  practice = { startedAt: null, timer: null, elapsedSeconds: 0, sentenceIndex: 0, totals: null };
  $("#typingInput").value = "";
  $("#typingInput").disabled = false;
  closePracticeCompletePrompt();
  closeSpeechDialog();
  if (shouldRender) renderPractice();
}

async function finishPractice() {
  if (isAdvancingPractice) return;
  const lesson = selectedLesson();
  if (!lesson) return;

  const target = currentTargetText();
  const input = alignInputWithTargetSpaces($("#typingInput").value, target);
  if (input !== $("#typingInput").value) $("#typingInput").value = input;
  if (!target && practiceMode() === "romaji") {
    $("#practiceHint").textContent = t("practice.generatingRomajiWait");
    return;
  }
  if (!input.length) return;

  if (input !== target) {
    renderTextDisplay();
    updateLiveMetrics();
    $("#practiceHint").textContent = t("practice.incomplete");
    return;
  }

  isAdvancingPractice = true;
  $("#typingInput").disabled = true;
  await speakSentenceIfNeeded(currentSentence(lesson).text);

  practice.totals ||= emptyPracticeTotals();
  practice.totals.inputChars += [...input].length;
  practice.totals.targetChars += [...target].length;
  practice.totals.correctChars += countCorrectChars(target, input);

  const sentences = lessonSentences(lesson);
  if (practice.sentenceIndex < sentences.length - 1) {
    practice.sentenceIndex += 1;
    $("#typingInput").value = "";
    $("#typingInput").disabled = false;
    isAdvancingPractice = false;
    renderPractice();
    $("#typingInput").focus();
    return;
  }

  const elapsed = practice.elapsedSeconds || 1;
  const totalAccuracy = practice.totals.inputChars
    ? (practice.totals.correctChars / practice.totals.inputChars) * 100
    : 100;
  const totalCpm = practice.totals.inputChars ? (practice.totals.inputChars / elapsed) * 60 : 0;
  state.sessions.push({
    id: crypto.randomUUID(),
    lessonId: lesson.id,
    lessonTitle: lesson.title,
    finishedAt: new Date().toISOString(),
    elapsedSeconds: elapsed,
    totalChars: practice.totals.inputChars,
    targetChars: practice.totals.targetChars,
    cpm: totalCpm,
    accuracy: totalAccuracy,
    completed: true,
    inputMode: "japanese",
  });
  practice.totals = null;
  $("#typingInput").disabled = false;
  isAdvancingPractice = false;
  saveState();
  showPracticeCompletePrompt();
}

function showPracticeCompletePrompt() {
  const overlay = $("#practiceCompleteOverlay");
  if (!overlay) return;
  overlay.hidden = false;
  $("#practiceAgain")?.focus();
}

function closePracticeCompletePrompt() {
  const overlay = $("#practiceCompleteOverlay");
  if (overlay) overlay.hidden = true;
}

function practiceAgain() {
  closePracticeCompletePrompt();
  practice.sentenceIndex = 0;
  resetPractice(false);
  renderPractice();
  $("#typingInput").focus();
}

function completePracticeAndExit() {
  closePracticeCompletePrompt();
  resetPractice(false);
  renderPractice();
  setView("courses");
}

function updateLiveMetrics() {
  const lesson = selectedLesson();
  if (!lesson) return;

  const input = $("#typingInput").value;
  const target = currentTargetText();
  const base = practice.totals || emptyPracticeTotals();
  const currentCorrect = countCorrectChars(target, input);
  const inputChars = base.inputChars + [...input].length;
  const targetChars = totalInputTargetChars(selectedLesson());
  const accuracy = inputChars ? ((base.correctChars + currentCorrect) / inputChars) * 100 : 100;
  const progress = targetChars ? Math.min(((base.targetChars + [...input].length) / targetChars) * 100, 100) : 0;
  const cpm = inputChars ? (inputChars / Math.max(practice.elapsedSeconds || 1, 1)) * 60 : 0;
  $("#liveSpeed").textContent = `${Math.round(cpm)} CPM`;
  $("#liveAccuracy").textContent = `${Math.round(accuracy)}%`;
  $("#liveProgress").textContent = `${Math.round(progress)}%`;
  $("#liveTime").textContent = formatClock(practice.elapsedSeconds);
}

function currentTargetText() {
  return currentInputTarget().text;
}

function currentInputTarget() {
  const lesson = selectedLesson();
  if (!lesson) return { text: "", units: [], kind: "original" };
  const sentence = currentSentence(lesson);
  if (practiceMode() === "romaji") return { text: sentenceRomajiTarget(sentence), units: [], kind: "romaji" };
  return { text: sentence.text, units: currentAnnotationUnits(lesson), kind: "original" };
}

function practiceMode() {
  return $("#practiceMode")?.value || "romaji";
}

function selectedTranslationModes() {
  return $$(".translation-toggle:checked").map((input) => input.value);
}

function sentenceRomajiTarget(sentence) {
  return sentenceRomajiDisplayPieces(sentence)
    .map((piece) => piece.romaji)
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}

function sentenceRomajiDisplayPieces(sentence) {
  const pieces = sentenceRomajiPieces(sentence);
  const displayPieces = [];

  pieces.forEach((piece) => {
    const isSpace = !piece.romaji.trim();
    const last = displayPieces[displayPieces.length - 1];
    if (isSpace) {
      if (last && last.romaji !== " ") displayPieces.push({ ...piece, romaji: " " });
      return;
    }

    if (last && last.romaji !== " ") {
      displayPieces.push({ start: piece.start, end: piece.start, romaji: " " });
    }
    displayPieces.push(piece);
  });

  return displayPieces;
}

function sentenceRomajiPieces(sentence) {
  const units = sentence?.readingData?.units || [];
  if (!units.length || units.every((unit) => !unit.reading)) return [];

  const pieces = [];
  let index = 0;
  while (index < units.length) {
    if (units[index].char === " ") {
      pieces.push({ start: index, end: index + 1, romaji: " " });
      index += 1;
      continue;
    }

    const start = index;
    const wordIndex = units[index].wordIndex;
    const readings = [];
    while (
      index < units.length &&
      units[index].char !== " " &&
      (wordIndex === null || wordIndex === undefined || units[index].wordIndex === wordIndex)
    ) {
      const kana = kanaReadingForRomaji(units[index]);
      if (kana) readings.push(kana);
      index += 1;
    }

    const reading = readings.join("");
    if (!reading) continue;
    pieces.push({
      start,
      end: index,
      romaji: cleanRomaji(window.JPReading?.toRomaji ? window.JPReading.toRomaji(reading) : toRomaji(reading)),
    });
  }

  return pieces;
}

function kanaReadingForRomaji(unit) {
  const reading = sanitizeReading(unit?.reading || "");
  if (reading && !/[一-龯々〆〤]/.test(reading)) return reading;
  const char = String(unit?.char || "");
  if (/^[ぁ-んァ-ンー]$/.test(char)) return toHiragana(char);
  return "";
}

function currentOriginalIndexForRomaji(sentence, input) {
  const target = sentenceRomajiTarget(sentence);
  const inputLength = [...alignInputWithTargetSpaces(input, target)].length;
  let consumed = 0;
  for (const piece of sentenceRomajiDisplayPieces(sentence)) {
    const next = consumed + [...piece.romaji].length;
    if (inputLength < next) {
      return originalIndexForRomajiPieceProgress(piece, inputLength - consumed);
    }
    consumed = next;
  }
  const units = sentence?.readingData?.units || [];
  return Math.max(0, units.length - 1);
}

function romajiFollowedOriginalIndexes(sentence, input) {
  const target = sentenceRomajiTarget(sentence);
  const aligned = alignInputWithTargetSpaces(input, target);
  const inputLength = [...aligned].length;
  const mismatch = firstMismatchIndex(target, aligned);
  const correctUntil = mismatch === null ? inputLength : mismatch;
  const followed = new Set();
  let consumed = 0;

  for (const piece of sentenceRomajiDisplayPieces(sentence)) {
    const next = consumed + [...piece.romaji].length;
    if (piece.romaji.trim() && correctUntil > consumed) {
      const completed = completedOriginalCharsForRomajiPiece(piece, Math.min(correctUntil - consumed, [...piece.romaji].length));
      for (let index = piece.start; index < piece.end; index += 1) {
        if (index >= piece.start + completed) break;
        followed.add(index);
      }
    }
    consumed = next;
  }

  return followed;
}

function originalIndexForRomajiPieceProgress(piece, typedLength) {
  if (!piece.romaji.trim() || piece.end <= piece.start) return piece.start;
  return Math.min(piece.end - 1, piece.start + completedOriginalCharsForRomajiPiece(piece, typedLength));
}

function completedOriginalCharsForRomajiPiece(piece, typedLength) {
  const originalLength = Math.max(0, piece.end - piece.start);
  const romajiLength = [...piece.romaji].length;
  if (!originalLength || !romajiLength) return 0;
  if (typedLength >= romajiLength) return originalLength;
  return Math.floor((Math.max(0, typedLength) / romajiLength) * originalLength);
}

function cleanRomaji(value) {
  return String(value || "").replaceAll("'", "");
}

function lessonSentences(lesson) {
  const textLines = splitLines(lesson?.text);
  return textLines.map((text, index) => ({
    text,
    readingData: cachedReadingData(text),
  }));
}

function currentSentence(lesson) {
  const sentences = lessonSentences(lesson);
  if (!sentences.length) return { text: "", readingData: emptyReadingData("") };
  const index = Math.min(practice.sentenceIndex || 0, sentences.length - 1);
  return sentences[index];
}

function currentAnnotationUnits(lesson) {
  return currentSentence(lesson).readingData.units;
}

function annotationForMode(reading) {
  if (!reading) return "";
  const mode = $("#annotationMode").value;
  if (mode === "katakana") return window.JPReading?.toKatakana ? window.JPReading.toKatakana(reading) : toKatakana(reading);
  if (mode === "romaji") return cleanRomaji(window.JPReading?.toRomaji ? window.JPReading.toRomaji(reading) : toRomaji(reading));
  return reading;
}

function splitLines(text) {
  return String(text || "")
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function emptyPracticeTotals() {
  return { inputChars: 0, targetChars: 0, correctChars: 0 };
}

function totalTargetChars(lesson) {
  return lessonSentences(lesson).reduce((sum, sentence) => {
    return sum + [...sentence.text].length;
  }, 0);
}

function totalInputTargetChars(lesson) {
  return lessonSentences(lesson).reduce((sum, sentence) => {
    if (practiceMode() === "romaji") return sum + [...sentenceRomajiTarget(sentence)].length;
    return sum + [...sentence.text].length;
  }, 0);
}

function countCorrectChars(target, input) {
  const targetChars = [...target];
  return [...input].filter((char, index) => char === targetChars[index]).length;
}

function firstMismatchIndex(target, input) {
  const targetChars = [...String(target || "")];
  const inputChars = [...String(input || "")];
  const length = Math.min(targetChars.length, inputChars.length);
  for (let index = 0; index < length; index += 1) {
    if (inputChars[index] !== targetChars[index]) return index;
  }
  return null;
}

function currentPracticeIndex(target, input, units) {
  const mismatch = firstMismatchIndex(target, input);
  if (mismatch === null) return [...String(input || "")].length;
  return wordRangeAt(target, units, mismatch).start;
}

function lockInputAtCurrentWord(target, units) {
  const input = alignInputWithTargetSpaces($("#typingInput").value, target);
  if (input !== $("#typingInput").value) $("#typingInput").value = input;
  const targetChars = [...target];
  const inputChars = [...input];
  const mismatch = firstMismatchIndex(target, input);
  const maxLength = mismatch === null ? targetChars.length : wordRangeAt(target, units, mismatch).end;
  const locked = inputChars.slice(0, maxLength).join("");
  if (locked !== input) {
    $("#typingInput").value = locked;
  }
  return { input: $("#typingInput").value, mismatch };
}

function lockInputAtCurrentRomajiWord(target) {
  const input = alignInputWithTargetSpaces($("#typingInput").value.toLowerCase(), target);
  if (input !== $("#typingInput").value) $("#typingInput").value = input;
  const targetChars = [...target];
  const inputChars = [...input];
  const mismatch = firstMismatchIndex(target, input);
  const maxLength = mismatch === null ? targetChars.length : wordRangeAt(target, [], mismatch).end;
  let locked = inputChars.slice(0, maxLength).join("");
  if (mismatch === null) {
    locked = advanceOverTargetSpaces(locked, target);
  }
  if (locked !== input) {
    $("#typingInput").value = locked;
  }
  return { input: $("#typingInput").value, mismatch };
}

function advanceOverTargetSpaces(input, target) {
  let output = String(input || "");
  const targetChars = [...String(target || "")];
  while (targetChars[[...output].length] === " ") {
    output += " ";
  }
  return output;
}

function alignInputWithTargetSpaces(input, target) {
  const inputChars = [...String(input || "").replaceAll("　", " ")];
  const targetChars = [...String(target || "")];
  const aligned = [];
  let targetIndex = 0;

  for (let inputIndex = 0; inputIndex < inputChars.length && targetIndex < targetChars.length; inputIndex += 1) {
    const inputChar = inputChars[inputIndex];
    while (targetChars[targetIndex] === " " && inputChar !== " ") {
      aligned.push(" ");
      targetIndex += 1;
    }

    if (targetIndex >= targetChars.length) break;

    if (targetChars[targetIndex] === " " && inputChar === " ") {
      aligned.push(" ");
      targetIndex += 1;
      continue;
    }

    aligned.push(inputChar);
    targetIndex += 1;
  }

  return aligned.join("");
}

function wordRangeAt(target, units, index) {
  const targetChars = [...String(target || "")];
  const wordIndex = units?.[index]?.wordIndex;
  if (wordIndex !== null && wordIndex !== undefined) {
    let start = index;
    let end = index + 1;
    while (start > 0 && units[start - 1]?.wordIndex === wordIndex) start -= 1;
    while (end < targetChars.length && units[end]?.wordIndex === wordIndex) end += 1;
    return { start, end };
  }

  let start = index;
  let end = index + 1;
  while (start > 0 && targetChars[start - 1] !== " ") start -= 1;
  while (end < targetChars.length && targetChars[end] !== " ") end += 1;
  return { start, end };
}

function calculateMetrics(target, input, elapsedSeconds) {
  const targetChars = [...target];
  const inputChars = [...input];
  const correct = inputChars.filter((char, index) => char === targetChars[index]).length;
  const accuracy = inputChars.length ? (correct / inputChars.length) * 100 : 100;
  const progress = targetChars.length ? Math.min((inputChars.length / targetChars.length) * 100, 100) : 0;
  const cpm = inputChars.length ? (inputChars.length / Math.max(elapsedSeconds, 1)) * 60 : 0;
  return { accuracy, progress, cpm, elapsedSeconds: Math.max(elapsedSeconds, 1) };
}

function toRomaji(text) {
  const normalized = String(text).replace(/[ァ-ン]/g, (char) =>
    String.fromCharCode(char.charCodeAt(0) - 0x60),
  );
  let result = "";

  for (let index = 0; index < normalized.length; index += 1) {
    const char = normalized[index];
    const next = normalized[index + 1];
    const pair = char + next;

    if (char === "っ") {
      const afterPair = normalized.slice(index + 1, index + 3);
      const nextRomaji = romajiMap[afterPair] || romajiMap[next] || "";
      result += nextRomaji[0] || "";
      continue;
    }

    if (next && romajiMap[pair]) {
      result += romajiMap[pair];
      index += 1;
      continue;
    }

    if (char === "ー") {
      result += "-";
      continue;
    }

    result += romajiMap[char] ?? char;
  }

  return result;
}

const romajiMap = {
  あ: "a",
  い: "i",
  う: "u",
  え: "e",
  お: "o",
  か: "ka",
  き: "ki",
  く: "ku",
  け: "ke",
  こ: "ko",
  さ: "sa",
  し: "shi",
  す: "su",
  せ: "se",
  そ: "so",
  た: "ta",
  ち: "chi",
  つ: "tsu",
  て: "te",
  と: "to",
  な: "na",
  に: "ni",
  ぬ: "nu",
  ね: "ne",
  の: "no",
  は: "ha",
  ひ: "hi",
  ふ: "fu",
  へ: "he",
  ほ: "ho",
  ま: "ma",
  み: "mi",
  む: "mu",
  め: "me",
  も: "mo",
  や: "ya",
  ゆ: "yu",
  よ: "yo",
  ら: "ra",
  り: "ri",
  る: "ru",
  れ: "re",
  ろ: "ro",
  わ: "wa",
  を: "wo",
  ん: "n",
  が: "ga",
  ぎ: "gi",
  ぐ: "gu",
  げ: "ge",
  ご: "go",
  ざ: "za",
  じ: "ji",
  ず: "zu",
  ぜ: "ze",
  ぞ: "zo",
  だ: "da",
  ぢ: "ji",
  づ: "zu",
  で: "de",
  ど: "do",
  ば: "ba",
  び: "bi",
  ぶ: "bu",
  べ: "be",
  ぼ: "bo",
  ぱ: "pa",
  ぴ: "pi",
  ぷ: "pu",
  ぺ: "pe",
  ぽ: "po",
  ぁ: "a",
  ぃ: "i",
  ぅ: "u",
  ぇ: "e",
  ぉ: "o",
  ゃ: "ya",
  ゅ: "yu",
  ょ: "yo",
  ゎ: "wa",
  きゃ: "kya",
  きゅ: "kyu",
  きょ: "kyo",
  しゃ: "sha",
  しゅ: "shu",
  しょ: "sho",
  ちゃ: "cha",
  ちゅ: "chu",
  ちょ: "cho",
  にゃ: "nya",
  にゅ: "nyu",
  にょ: "nyo",
  ひゃ: "hya",
  ひゅ: "hyu",
  ひょ: "hyo",
  みゃ: "mya",
  みゅ: "myu",
  みょ: "myo",
  りゃ: "rya",
  りゅ: "ryu",
  りょ: "ryo",
  ぎゃ: "gya",
  ぎゅ: "gyu",
  ぎょ: "gyo",
  じゃ: "ja",
  じゅ: "ju",
  じょ: "jo",
  びゃ: "bya",
  びゅ: "byu",
  びょ: "byo",
  ぴゃ: "pya",
  ぴゅ: "pyu",
  ぴょ: "pyo",
  "、": " ",
  "。": " ",
  "！": " ",
  "？": " ",
  "　": " ",
};

const readingDictionary = {
  今日: "きょう",
  天気: "てんき",
  駅: "えき",
  店員: "てんいん",
  弁当: "べんとう",
  温めます: "あたためます",
  客: "きゃく",
  袋: "ふくろ",
  一枚: "いちまい",
  来週: "らいしゅう",
  会議: "かいぎ",
  新しい: "あたらしい",
  企画: "きかく",
  説明: "せつめい",
  予定: "よてい",
  資料: "しりょう",
  確認: "かくにん",
  質問: "しつもん",
  地域: "ちいき",
  図書館: "としょかん",
  外国語: "がいこくご",
  学ぶ: "まなぶ",
  人: "ひと",
  交流: "こうりゅう",
  開催: "かいさい",
  参加者: "さんかしゃ",
  互い: "たがい",
  学習: "がくしゅう",
  方法: "ほうほう",
  紹介: "しょうかい",
  継続: "けいぞく",
  大切: "たいせつ",
  語った: "かたった",
  語学: "ごがく",
  上達: "じょうたつ",
  短期間: "たんきかん",
  努力: "どりょく",
  測れる: "はかれる",
  毎日: "まいにち",
  小さな: "ちいさな",
  反復: "はんぷく",
  自然: "しぜん",
  理解: "りかい",
  表現: "ひょうげん",
};

const readingDictionaryEntries = Object.entries(readingDictionary).sort((a, b) => b[0].length - a[0].length);

function kanaReadingFallback(text) {
  return sanitizePracticeText(String(text).replace(/[一-龯々〆〤]/g, ""));
}

function generateReading(text) {
  const source = String(text || "");
  let result = "";
  let index = 0;

  while (index < source.length) {
    const matched = readingDictionaryEntries.find(([word]) => source.startsWith(word, index));
    if (matched) {
      result += matched[1];
      index += matched[0].length;
      continue;
    }

    const char = source[index];
    result += toHiragana(char);
    index += 1;
  }

  return sanitizePracticeText(result);
}

function emptyReadingData(text) {
  return { reading: "", units: [...String(text || "")].map((char) => ({ char, reading: "" })) };
}

function cachedReadingData(text) {
  const key = String(text || "");
  if (!key) return emptyReadingData("");
  if (readingCache.has(key)) return readingCache.get(key);
  requestReading(key);
  return emptyReadingData(key);
}

function requestReading(text) {
  if (readingPending.has(text)) return;
  readingPending.add(text);
  const fallback = generateReading(text);
  const engine = window.JPReading;
  const task = engine?.toTokenReadings
    ? withTimeout(engine.toTokenReadings(text), 4500, null)
    : engine?.toReading
      ? withTimeout(engine.toReading(text), 3500, fallback)
      : Promise.resolve(fallback);

  task
    .then((result) => {
      const readingData = Array.isArray(result)
        ? buildReadingDataFromTokens(text, result, fallback)
        : buildReadingDataFromReading(text, result || fallback);
      readingCache.set(text, readingData);
      readingPending.delete(text);
      if (views.practice.classList.contains("active")) {
        renderPractice();
      }
    })
    .catch(() => {
      readingCache.set(text, buildReadingDataFromReading(text, fallback));
      readingPending.delete(text);
      if (views.practice.classList.contains("active")) {
        renderPractice();
      }
    });
}

function buildReadingDataFromTokens(text, tokens, fallbackReading) {
  const chars = [...String(text || "")];
  const units = [];
  let cursor = 0;
  let wordIndex = 0;
  let previousSurface = "";
  let previousWordIndex = null;

  tokens.forEach((token) => {
    const surface = String(token.surface || "");
    if (!surface) return;
    const shouldMerge = surface.trim() && previousWordIndex !== null && shouldMergeWithPreviousWord(surface, previousSurface);
    const tokenWordIndex = surface.trim() ? (shouldMerge ? previousWordIndex : wordIndex) : null;
    if (surface.trim() && !shouldMerge) wordIndex += 1;
    const found = String(text).indexOf(surface, cursor);
    const start = found >= cursor ? found : cursor;

    while (cursor < start) {
      const char = chars[cursor];
      units.push({ char, reading: char === " " ? "" : toHiragana(char), wordIndex: null });
      cursor += 1;
    }

    const surfaceChars = [...surface];
    const reading = sanitizeReading(token.reading || surface);
    const readings = distributeTokenReading(surface, reading);
    surfaceChars.forEach((char, index) => {
      units.push({ char, reading: char === " " ? "" : readings[index] || toHiragana(char), wordIndex: tokenWordIndex });
    });
    if (surface.trim()) {
      previousSurface = surface;
      previousWordIndex = tokenWordIndex;
    }
    cursor = start + surfaceChars.length;
  });

  while (cursor < chars.length) {
    const char = chars[cursor];
    units.push({ char, reading: char === " " ? "" : toHiragana(char), wordIndex: null });
    cursor += 1;
  }

  if (units.length !== chars.length) return buildReadingDataFromReading(text, fallbackReading);
  return {
    reading: units.map((unit) => unit.reading || unit.char).join(""),
    units,
  };
}

function shouldMergeWithPreviousWord(surface, previousSurface) {
  const text = String(surface || "");
  const previous = String(previousSurface || "");
  if (!/^[ぁ-んァ-ンー]+$/.test(text)) return false;
  if (/^(ます|ました|ません|ましょう|ましょ|たい|たがる|ながら|そう|れる|られる|せる|させる)$/.test(text)) return true;
  if (/^(た|だ|て|で|ない|ぬ|ん|れる|られる|せる|させる)$/.test(text) && /[ぁ-んァ-ン一-龯々]$/.test(previous)) return true;
  if (text === "う" && /ましょ$/.test(previous)) return true;
  if (/^(いる|います|いた|いました|いない|おく|おきます|しまう|しまいます)$/.test(text) && /[てで]$/.test(previous)) return true;
  return false;
}

function buildReadingDataFromReading(text, reading) {
  const chars = [...String(text || "")];
  const readings = distributeReading(sanitizeReading(reading), chars.length);
  return {
    reading: sanitizeReading(reading),
    units: chars.map((char, index) => ({
      char,
      reading: char === " " ? "" : readings[index] || toHiragana(char),
      wordIndex: fallbackWordIndexForPosition(chars, index),
    })),
  };
}

function fallbackWordIndexForPosition(chars, position) {
  let wordIndex = -1;
  let inWord = false;
  for (let index = 0; index <= position; index += 1) {
    if (chars[index] === " ") {
      inWord = false;
      continue;
    }
    if (!inWord) {
      wordIndex += 1;
      inWord = true;
    }
  }
  return chars[position] === " " ? null : wordIndex;
}

function sanitizeReading(reading) {
  return toHiragana(String(reading || ""))
    .replace(/[。．！？!?、，・：:；;「」『』（）()\[\]【】〈〉《》“”"‘’'…—\-~〜／/\\|,.]/g, "")
    .replace(/\s+/g, "");
}

function distributeReading(reading, charCount) {
  if (!charCount) return [];
  if (!reading) return Array(charCount).fill("");
  const units = splitKanaUnits(reading);
  if (!units.length) return Array(charCount).fill("");
  if (charCount === 1) return [units.join("")];

  return Array.from({ length: charCount }, (_, index) => {
    let start = Math.round((index * units.length) / charCount);
    let end = Math.round(((index + 1) * units.length) / charCount);
    if (end <= start) end = Math.min(start + 1, units.length);
    return units.slice(start, end).join("");
  });
}

function distributeTokenReading(surface, reading) {
  const chars = [...String(surface || "")];
  const readings = Array(chars.length).fill("");
  let remaining = sanitizeReading(reading);
  let left = 0;
  let right = chars.length - 1;

  while (left <= right && isKanaChar(chars[left])) {
    const kana = toHiragana(chars[left]);
    if (!remaining.startsWith(kana)) break;
    readings[left] = kana;
    remaining = remaining.slice(kana.length);
    left += 1;
  }

  while (right >= left && isKanaChar(chars[right])) {
    const kana = toHiragana(chars[right]);
    if (!remaining.endsWith(kana)) break;
    readings[right] = kana;
    remaining = remaining.slice(0, -kana.length);
    right -= 1;
  }

  if (left <= right) {
    distributeReading(remaining, right - left + 1).forEach((value, index) => {
      readings[left + index] = value;
    });
  }

  return readings;
}

function isKanaChar(char) {
  return /^[ぁ-んァ-ンー]$/.test(char);
}

function splitKanaUnits(reading) {
  const smallKana = new Set(["ゃ", "ゅ", "ょ", "ぁ", "ぃ", "ぅ", "ぇ", "ぉ", "ゎ", "ャ", "ュ", "ョ", "ァ", "ィ", "ゥ", "ェ", "ォ", "ヮ"]);
  const units = [];
  [...String(reading || "")].forEach((char) => {
    if (smallKana.has(char) && units.length) {
      units[units.length - 1] += char;
      return;
    }
    units.push(char);
  });
  return units;
}

function withTimeout(promise, timeoutMs, fallback) {
  return Promise.race([
    promise,
    new Promise((resolve) => {
      setTimeout(() => resolve(fallback), timeoutMs);
    }),
  ]);
}

function toKatakana(text) {
  return String(text).replace(/[ぁ-ん]/g, (char) => String.fromCharCode(char.charCodeAt(0) + 0x60));
}

function toHiragana(text) {
  return String(text).replace(/[ァ-ン]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60));
}

function sanitizePracticeText(text) {
  return String(text || "")
    .replace(/[。．！？!?]+/g, "\n")
    .replace(/[、，・：:；;「」『』（）()\[\]【】〈〉《》“”"‘’'…—\-~〜／/\\|,.]/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n+ */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function playKeySound() {
  if (!$("#soundToggle")?.checked) return;
  audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
  const now = audioContext.currentTime;
  const volume = audioContext.createGain();
  volume.gain.setValueAtTime(0.9, now);
  volume.connect(audioContext.destination);

  const thock = audioContext.createOscillator();
  const thockGain = audioContext.createGain();
  thock.type = "triangle";
  thock.frequency.setValueAtTime(220 + Math.random() * 45, now);
  thock.frequency.exponentialRampToValueAtTime(135, now + 0.024);
  thockGain.gain.setValueAtTime(0.045, now);
  thockGain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);
  thock.connect(thockGain);
  thockGain.connect(volume);
  thock.start(now);
  thock.stop(now + 0.032);

  const click = audioContext.createOscillator();
  const clickGain = audioContext.createGain();
  click.type = "square";
  click.frequency.setValueAtTime(3200 + Math.random() * 900, now);
  click.frequency.exponentialRampToValueAtTime(2100, now + 0.012);
  clickGain.gain.setValueAtTime(0.075, now);
  clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.014);
  click.connect(clickGain);
  clickGain.connect(volume);
  click.start(now);
  click.stop(now + 0.016);

  const snap = audioContext.createOscillator();
  const snapGain = audioContext.createGain();
  snap.type = "sawtooth";
  snap.frequency.setValueAtTime(5200 + Math.random() * 1200, now + 0.004);
  snapGain.gain.setValueAtTime(0.028, now + 0.004);
  snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.017);
  snap.connect(snapGain);
  snapGain.connect(volume);
  snap.start(now + 0.004);
  snap.stop(now + 0.019);

  const noiseBuffer = audioContext.createBuffer(1, Math.floor(audioContext.sampleRate * 0.012), audioContext.sampleRate);
  const noiseData = noiseBuffer.getChannelData(0);
  for (let index = 0; index < noiseData.length; index += 1) {
    noiseData[index] = (Math.random() * 2 - 1) * (1 - index / noiseData.length);
  }
  const noise = audioContext.createBufferSource();
  const noiseFilter = audioContext.createBiquadFilter();
  const noiseGain = audioContext.createGain();
  noise.buffer = noiseBuffer;
  noiseFilter.type = "highpass";
  noiseFilter.frequency.value = 2600 + Math.random() * 500;
  noiseFilter.Q.value = 0.7;
  noiseGain.gain.setValueAtTime(0.12, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.012);
  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(volume);
  noise.start(now);
  noise.stop(now + 0.014);
}

async function speakSentenceIfNeeded(text, forceRead = false) {
  if (!forceRead && !$("#autoReadToggle")?.checked) {
    return Promise.resolve();
  }

  $("#practiceHint").textContent = t("practice.reading");
  stopCurrentTtsAudio();
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();

  const playedEdgeAudio = await playEdgeTtsAudio(text);
  if (playedEdgeAudio) return Promise.resolve();

  if (!("speechSynthesis" in window)) return Promise.resolve();

  const voices = await loadSpeechVoices();
  return new Promise((resolve) => {
    const speechText = prepareJapaneseSpeechText(text);
    const utterance = new SpeechSynthesisUtterance(speechText);
    const readSpeed = Number($("#readSpeed")?.value || 1);
    utterance.lang = "ja-JP";
    utterance.voice = selectJapaneseVoice(voices, $("#readVoiceMode")?.value || "female");
    if (utterance.voice) {
      console.table(listJapaneseVoiceInfo(voices));
      console.info("JPTyping speech voice:", {
        name: utterance.voice.name,
        lang: utterance.voice.lang,
        localService: utterance.voice.localService,
        voiceURI: utterance.voice.voiceURI,
      });
    }
    utterance.rate = readSpeed;
    utterance.pitch = ($("#readVoiceMode")?.value || "female") === "male" ? 0.86 : 1;
    utterance.volume = 1;

    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      resolve();
    };

    utterance.onend = done;
    utterance.onerror = done;
    window.speechSynthesis.speak(utterance);
    setTimeout(done, Math.max(1000, ([...speechText].length * 250) / Math.max(readSpeed, 0.5)));
  });
}

async function playEdgeTtsAudio(text) {
  const speechText = prepareJapaneseSpeechText(text);
  if (!speechText) return false;

  try {
    const response = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: speechText,
        voiceMode: $("#readVoiceMode")?.value || "female",
        speed: Number($("#readSpeed")?.value || 1),
      }),
    });
    if (!response.ok) throw new Error(`Edge TTS failed: ${response.status}`);

    const blob = await response.blob();
    if (!blob.size) throw new Error("Edge TTS returned empty audio");

    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    currentTtsAudio = audio;

    await new Promise((resolve, reject) => {
      let settled = false;
      const cleanup = () => {
        if (currentTtsAudio === audio) currentTtsAudio = null;
        URL.revokeObjectURL(url);
      };
      const done = () => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve();
      };
      const fail = () => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error("Audio playback failed"));
      };
      audio.addEventListener("ended", done, { once: true });
      audio.addEventListener("error", fail, { once: true });
      audio.play().catch(fail);
    });
    return true;
  } catch (error) {
    console.warn("Edge TTS unavailable, falling back to browser speech:", error);
    return false;
  }
}

function stopCurrentTtsAudio() {
  if (!currentTtsAudio) return;
  currentTtsAudio.pause();
  currentTtsAudio.currentTime = 0;
  currentTtsAudio = null;
}

function prepareJapaneseSpeechText(text) {
  return String(text || "")
    .replace(/[ \t　]+/g, "、")
    .replace(/、{2,}/g, "、")
    .replace(/、$/g, "")
    .trim();
}

function loadSpeechVoices() {
  const existing = window.speechSynthesis.getVoices();
  if (existing.length) return Promise.resolve(existing);

  return new Promise((resolve) => {
    const finish = () => resolve(window.speechSynthesis.getVoices());
    window.speechSynthesis.addEventListener("voiceschanged", finish, { once: true });
    setTimeout(finish, 800);
  });
}

function selectJapaneseVoice(voices, mode) {
  const japaneseVoices = voices.filter((voice) => {
    const lang = String(voice.lang || "").toLowerCase();
    const haystack = `${voice.name || ""} ${voice.voiceURI || ""}`;
    return lang.startsWith("ja") || /japan|japanese|日本|kyoko|otoya|haruka|ichiro|nanami|sayaka|siri/i.test(haystack);
  });

  const preferred =
    mode === "male"
      ? [/otoya/i, /ichiro/i, /keita/i, /male/i, /男性|男声/]
      : [/kyoko/i, /haruka/i, /nanami/i, /sayaka/i, /siri.*female/i, /female/i, /女性|女声/];
  const siriVoices = japaneseVoices.filter((voice) => /siri/i.test(`${voice.name || ""} ${voice.voiceURI || ""}`));
  const siriVoice2 = siriVoices.find((voice) => {
    const haystack = `${voice.name || ""} ${voice.voiceURI || ""}`;
    const lang = String(voice.lang || "").toLowerCase();
    return lang.startsWith("ja") && voice.localService && /(?:voice\s*2|声音\s*2|聲音\s*2|siri.*\b2\b|\b2\b.*siri)/i.test(haystack);
  });
  const localJapaneseSiri = siriVoices.filter((voice) => {
    const lang = String(voice.lang || "").toLowerCase();
    return voice.localService && lang.startsWith("ja");
  });
  const preferredLocalSiri = localJapaneseSiri.find((voice) =>
    preferred.some((pattern) => pattern.test(`${voice.name} ${voice.voiceURI}`)),
  );
  const preferredSiri = siriVoices.find((voice) => preferred.some((pattern) => pattern.test(`${voice.name} ${voice.voiceURI}`)));

  return (
    siriVoice2 ||
    preferredLocalSiri ||
    localJapaneseSiri[0] ||
    preferredSiri ||
    siriVoices.find((voice) => String(voice.lang || "").toLowerCase().startsWith("ja")) ||
    siriVoices[0] ||
    japaneseVoices.find((voice) => preferred.some((pattern) => pattern.test(`${voice.name} ${voice.voiceURI}`))) ||
    japaneseVoices.find((voice) => String(voice.lang || "").toLowerCase() === "ja-jp" && voice.localService) ||
    japaneseVoices.find((voice) => String(voice.lang || "").toLowerCase() === "ja-jp") ||
    japaneseVoices[0] ||
    null
  );
}

function listJapaneseVoiceInfo(voices) {
  return voices
    .filter((voice) => {
      const lang = String(voice.lang || "").toLowerCase();
      const haystack = `${voice.name || ""} ${voice.voiceURI || ""}`;
      return lang.startsWith("ja") || /japan|japanese|日本|kyoko|otoya|siri/i.test(haystack);
    })
    .map((voice) => ({
      name: voice.name,
      lang: voice.lang,
      localService: voice.localService,
      voiceURI: voice.voiceURI,
    }));
}

function editLesson(id) {
  const lesson = state.lessons.find((item) => item.id === id);
  if (!lesson) return;

  $("#editorTitle").textContent = t("editor.editTitle");
  $("#lessonId").value = lesson.id;
  $("#lessonTitle").value = lesson.title;
  $("#lessonTags").value = lesson.tags.join(", ");
  $("#lessonText").value = lesson.text;
  $("#practiceCurrentLesson").hidden = false;
  openLessonEditor();
  renderCourseBoard();
}

function clearEditor() {
  $("#editorTitle").textContent = t("editor.addTitle");
  $("#lessonForm").reset();
  $("#lessonId").value = "";
  $("#practiceCurrentLesson").hidden = true;
  $("#importUrlStatus").textContent = t("editor.urlHint");
  renderCourseBoard();
}

function openLessonEditor() {
  const overlay = $("#lessonEditorOverlay");
  if (!overlay) return;
  overlay.hidden = false;
  document.body.classList.add("editor-open");
  setTimeout(() => {
    ($("#lessonTitle").value ? $("#lessonText") : $("#lessonTitle")).focus();
  }, 0);
}

function closeLessonEditor() {
  const overlay = $("#lessonEditorOverlay");
  if (!overlay) return;
  overlay.hidden = true;
  document.body.classList.remove("editor-open");
  renderCourseBoard();
}

async function importLessonFromUrl() {
  const url = $("#lessonSourceUrl").value.trim();
  const status = $("#importUrlStatus");
  if (!url) {
    status.textContent = t("editor.urlRequired");
    return;
  }

  const button = $("#importUrl");
  button.disabled = true;
  status.textContent = t("editor.fetching");
  try {
    const response = await fetch("/api/import-url", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Fetch failed");

    $("#lessonTitle").value = result.title || $("#lessonTitle").value || t("stats.article");
    $("#lessonText").value = result.text || "";
    if (!$("#lessonTags").value.trim()) $("#lessonTags").value = "网页";
    $("#editorTitle").textContent = t("editor.fromUrlTitle");
    status.textContent = t("editor.fetched", { url: result.sourceUrl || url });
  } catch (error) {
    status.textContent = t("editor.fetchFailed", { message: error.message });
  } finally {
    button.disabled = false;
  }
}

function saveLesson(event) {
  event.preventDefault();
  const id = $("#lessonId").value;
  const lesson = {
    id: id || crypto.randomUUID(),
    title: $("#lessonTitle").value.trim(),
    tags: $("#lessonTags").value
      .split(/[,，]/)
      .map((tag) => tag.trim())
      .filter(Boolean),
    text: sanitizePracticeText($("#lessonText").value),
    createdAt: id
      ? state.lessons.find((item) => item.id === id)?.createdAt || new Date().toISOString()
      : new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  if (!lesson.text) {
    alert(t("alert.emptyLesson"));
    return;
  }

  if (id) {
    state.lessons = state.lessons.map((item) => (item.id === id ? lesson : item));
  } else {
    state.lessons.unshift(lesson);
  }

  state.selectedLessonId = lesson.id;
  clearReadingCache();
  clearEditor();
  closeLessonEditor();
  resetPractice(false);
  saveState();
}

function deleteLessonById(id) {
  if (!id) return;
  const lesson = state.lessons.find((item) => item.id === id);
  if (!lesson) return;
  const ok = confirm(t("confirm.deleteLesson", { title: lesson.title }));
  if (!ok) return;

  state.lessons = state.lessons.filter((item) => item.id !== id);
  if (state.selectedLessonId === id) state.selectedLessonId = state.lessons[0]?.id || "";
  clearReadingCache();
  if ($("#lessonId").value === id) closeLessonEditor();
  clearEditor();
  resetPractice(false);
  saveState();
}

function exportData() {
  downloadText(JSON.stringify(state, null, 2), `jptyping-backup-${todayStamp()}.json`, "application/json");
}

async function openDataFile() {
  if (!supportsFileSystemAccess()) {
    alert(t("alert.fileUnsupported"));
    return;
  }

  const [handle] = await window.showOpenFilePicker({
    types: [
      {
        description: "JPTyping 数据文件",
        accept: { "application/json": [".json", ".jptype"] },
      },
    ],
    excludeAcceptAllOption: false,
    multiple: false,
  });

  const file = await handle.getFile();
  const data = parseStateFile(await file.text());
  dataFileHandle = handle;
  dataFileName = file.name;
  state = data;
  clearReadingCache();
  resetPractice(false);
  saveState();
}

async function saveDataFile() {
  if (!supportsFileSystemAccess()) {
    exportData();
    return;
  }

  if (!dataFileHandle) {
    await saveDataAs();
    return;
  }

  await writeDataFile(dataFileHandle);
  renderFileStatus();
}

async function saveDataAs() {
  if (!supportsFileSystemAccess()) {
    exportData();
    return;
  }

  const handle = await window.showSaveFilePicker({
    suggestedName: `jptyping-data-${todayStamp()}.jptype`,
    types: [
      {
        description: "JPTyping 数据文件",
        accept: { "application/json": [".jptype", ".json"] },
      },
    ],
  });

  dataFileHandle = handle;
  dataFileName = handle.name || "";
  await writeDataFile(handle);
  renderFileStatus();
}

async function autosaveDataFile() {
  if (!dataFileHandle || isSavingFile) return;
  try {
    await writeDataFile(dataFileHandle);
  } catch {
    dataFileHandle = null;
    dataFileName = "";
    renderFileStatus();
  }
}

async function writeDataFile(handle) {
  isSavingFile = true;
  try {
    const writable = await handle.createWritable();
    await writable.write(JSON.stringify(state, null, 2));
    await writable.close();
  } finally {
    isSavingFile = false;
  }
}

function downloadText(text, filename, type = "text/plain") {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function importData(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    try {
      state = parseStateFile(reader.result);
      dataFileHandle = null;
      dataFileName = "";
      clearReadingCache();
      resetPractice(false);
      saveState();
    } catch {
      alert(t("alert.importJsonFailed"));
    }
  });
  reader.readAsText(file);
  event.target.value = "";
}

function parseStateFile(text) {
  return normalizeState(JSON.parse(text), false);
}

function normalizeState(data, migrateSeeds) {
  if (!Array.isArray(data.lessons) || !Array.isArray(data.sessions)) {
    throw new Error("Invalid data");
  }

  const lessons = data.lessons.map(migrateSeeds ? migrateLesson : normalizeLesson).filter(Boolean);

  return {
    ...defaultState(),
    ...data,
    lessons,
    sessions: data.sessions,
    selectedLessonId: lessons.some((lesson) => lesson.id === data.selectedLessonId)
      ? data.selectedLessonId
      : lessons[0]?.id || "",
  };
}

function exportLessonsText() {
  const text = state.lessons
    .map(
      (lesson) => `标题: ${lesson.title}
标签: ${lesson.tags.join(", ")}
正文:
${lesson.text}
---`,
    )
    .join("\n\n");
  downloadText(text, `jptyping-lessons-${todayStamp()}.txt`);
}

function importLessonsText(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    const lessons = parseLessonsText(reader.result);
    if (!lessons.length) {
      alert(t("alert.importTextEmpty"));
      return;
    }

    state.lessons = [...lessons, ...state.lessons];
    state.selectedLessonId = lessons[0].id;
    clearReadingCache();
    resetPractice(false);
    saveState();
    setView("courses");
  });
  reader.readAsText(file);
  event.target.value = "";
}

function parseLessonsText(text) {
  return String(text)
    .split(/\n---+\n?|\r?\n---+\r?\n?/g)
    .map((block) => parseLessonBlock(block.trim()))
    .filter(Boolean);
}

function parseLessonBlock(block) {
  if (!block) return null;
  const bodyMatch = block.match(/(?:^|\n)正文:\s*\n([\s\S]*)$/);
  if (!bodyMatch) return null;

  const header = block.slice(0, bodyMatch.index).trim();
  const text = bodyMatch[1].trim();
  if (!text) return null;

  const title = readField(header, "标题") || text.slice(0, 18);
  const tags = (readField(header, "标签") || "")
    .split(/[,，]/)
    .map((tag) => tag.trim())
    .filter(Boolean);

  return normalizeLesson({
    id: crypto.randomUUID(),
    title,
    tags,
    text,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
}

function readField(text, field) {
  const match = text.match(new RegExp(`^${field}:\\s*(.+)$`, "m"));
  return match?.[1]?.trim() || "";
}

function normalizeLesson(lesson) {
  if (!lesson?.title || !lesson?.text) return null;
  const cleanedText = sanitizePracticeText(lesson.text);
  if (!cleanedText) return null;
  return {
    id: lesson.id || crypto.randomUUID(),
    title: String(lesson.title).trim(),
    tags: Array.isArray(lesson.tags) ? lesson.tags.map(String) : [],
    text: cleanedText,
    createdAt: lesson.createdAt || new Date().toISOString(),
    updatedAt: lesson.updatedAt || lesson.createdAt || new Date().toISOString(),
  };
}

function supportsFileSystemAccess() {
  return "showOpenFilePicker" in window && "showSaveFilePicker" in window;
}

function todayStamp() {
  return new Date().toISOString().slice(0, 10);
}

function average(values) {
  const valid = values.filter((value) => Number.isFinite(value));
  if (!valid.length) return 0;
  return valid.reduce((sum, value) => sum + value, 0) / valid.length;
}

function formatClock(seconds) {
  const safe = Math.max(0, seconds);
  const minutes = Math.floor(safe / 60);
  const rest = safe % 60;
  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

function formatDuration(seconds) {
  if (seconds < 60) return `${seconds} ${t("unit.second")}`;
  return `${Math.floor(seconds / 60)} ${t("unit.minute")} ${seconds % 60} ${t("unit.second")}`;
}

function formatDate(value) {
  return new Intl.DateTimeFormat(currentLocale, {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;")
    .replaceAll("\n", "<br>");
}

function handleTypingInput(shouldLock = true) {
  if (isAdvancingPractice) return;
  startPracticeTimer();
  const inputTarget = currentInputTarget();
  const target = inputTarget.text;
  let input = $("#typingInput").value;
  let mismatch = null;

  if (shouldLock && !isComposingText) {
    const result =
      inputTarget.kind === "romaji"
        ? lockInputAtCurrentRomajiWord(target)
        : lockInputAtCurrentWord(target, inputTarget.units);
    input = result.input;
    mismatch = result.mismatch;
  }

  renderTextDisplay();
  updateLiveMetrics();

  if (!target && practiceMode() === "romaji") {
    $("#practiceHint").textContent = t("practice.generatingRomajiWait");
    return;
  }

  if (target && input === target) {
    finishPractice();
  } else if (mismatch !== null) {
    $("#practiceHint").textContent =
      practiceMode() === "romaji" ? t("practice.romajiMismatch") : t("practice.wordMismatch");
  } else {
    $("#practiceHint").textContent =
      practiceMode() === "romaji"
        ? t("practice.hintRomaji")
        : t("practice.hintNormal");
  }
}

function shouldPlayKeySound(event) {
  if (event.metaKey || event.ctrlKey || event.altKey) return false;
  if (event.key?.startsWith("Arrow")) return false;
  return event.key.length === 1 || ["Backspace", "Delete", "Enter", "Tab", " "].includes(event.key);
}

function bindEvents() {
  $$(".nav-item").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });
  $("#languageToggle")?.addEventListener("click", () => {
    const currentIndex = SUPPORTED_LOCALES.indexOf(currentLocale);
    const locale = SUPPORTED_LOCALES[(currentIndex + 1) % SUPPORTED_LOCALES.length];
    currentLocale = locale;
    saveLocale(locale);
    applyLocale();
    renderAll();
    setView($(".nav-item.active")?.dataset.view || "courses");
  });

  $("#annotationMode").addEventListener("change", () => {
    renderTextDisplay();
  });
  $$(".translation-toggle").forEach((input) => {
    input.addEventListener("change", () => {
      renderTextDisplay();
      $("#typingInput").focus();
    });
  });
  ["hideOriginalToggle", "hideReadingToggle", "hideRomajiToggle"].forEach((id) => {
    $(`#${id}`)?.addEventListener("change", () => {
      applyPracticeVisibilityOptions();
      $("#typingInput").focus();
    });
  });
  $("#practiceMode").addEventListener("change", () => {
    $("#typingInput").value = "";
    renderPractice();
    $("#typingInput").focus();
  });
  $("#typingInput").addEventListener("compositionstart", () => {
    isComposingText = true;
  });
  $("#typingInput").addEventListener("compositionend", () => {
    isComposingText = false;
    setTimeout(() => handleTypingInput(true), 0);
  });
  $("#typingInput").addEventListener("keydown", (event) => {
    if (isAdvancingPractice || event.repeat || !shouldPlayKeySound(event)) return;
    playKeySound();
  });
  $("#typingInput").addEventListener("input", (event) => {
    handleTypingInput(!event.isComposing && !isComposingText);
  });
  ["textDisplay", "romajiGuide"].forEach((id) => {
    $(`#${id}`)?.addEventListener("click", () => $("#typingInput").focus());
  });

  $("#restartPractice").addEventListener("click", () => resetPractice());
  $("#closePractice").addEventListener("click", closePractice);
  $("#finishPractice").addEventListener("click", finishPractice);
  $("#readCurrentPractice").addEventListener("click", readCurrentPractice);
  $("#speechPractice").addEventListener("click", startSpeechPractice);
  $("#speechRetry").addEventListener("click", () => {
    setSpeechTranscript("");
    runSpeechRecognitionIntoDialog();
  });
  $("#speechCancel").addEventListener("click", closeSpeechDialog);
  $("#speechApply").addEventListener("click", applySpeechDialogTranscript);
  setupSpeechDialogDrag();
  $("#prevLessonPractice").addEventListener("click", () => switchPracticeLesson(-1));
  $("#nextLessonPractice").addEventListener("click", () => switchPracticeLesson(1));
  $("#prevSentencePractice").addEventListener("click", () => switchPracticeSentence(-1));
  $("#nextSentencePractice").addEventListener("click", () => switchPracticeSentence(1));
  $("#practiceAgain").addEventListener("click", practiceAgain);
  $("#completePracticeExit").addEventListener("click", completePracticeAndExit);
  $("#togglePracticeOptions").addEventListener("click", () => togglePracticePanel("practiceOptionsPanel"));
  $("#togglePracticeStats").addEventListener("click", () => togglePracticePanel("practiceStatsPanel"));
  document.addEventListener("pointerdown", closePracticeOptionsOnOutsideClick);
  $("#practiceStatsPanel").addEventListener("mouseleave", () => closePracticePanel("practiceStatsPanel"));
  $("#newLesson").addEventListener("click", () => {
    clearEditor();
    openLessonEditor();
  });
  $("#closeLessonEditor").addEventListener("click", closeLessonEditor);
  $("#practiceCurrentLesson").addEventListener("click", () => {
    const id = $("#lessonId").value;
    if (id) startLessonPractice(id);
  });
  $("#courseSearch").addEventListener("input", renderCourseBoard);
  $("#lessonForm").addEventListener("submit", saveLesson);
  $("#importUrl").addEventListener("click", importLessonFromUrl);
  $("#clearStats").addEventListener("click", () => {
    if (!confirm(t("confirm.clearStats"))) return;
    state.sessions = [];
    saveState();
  });
  $("#openDataFile").addEventListener("click", () => openDataFile().catch(() => {}));
  $("#saveDataFile").addEventListener("click", () => saveDataFile().catch(() => alert(t("alert.saveFailed"))));
  $("#saveDataAs").addEventListener("click", () => saveDataAs().catch(() => {}));
  $("#exportData").addEventListener("click", exportData);
  $("#importData").addEventListener("change", importData);
  $("#exportText").addEventListener("click", exportLessonsText);
  $("#importText").addEventListener("change", importLessonsText);
  $("#resetSeed").addEventListener("click", () => {
    if (!confirm(t("confirm.restoreSeed"))) return;
    state = defaultState();
    clearReadingCache();
    resetPractice(false);
    saveState();
  });
}

bindEvents();
applyLocale();
renderAll();
loadServerData();
