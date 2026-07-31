const storageKey = "breakoutConnectionTable";

const rows = [
  { item: "ページ全体", id: "なし", className: "", cssName: "", jsName: "なし" },
  { item: "タイトル部分", id: "なし", className: "", cssName: "", jsName: "なし" },
  { item: "ゲーム情報", id: "なし", className: "", cssName: "", jsName: "なし" },
  { item: "スコアの数字", id: "", className: "なし", cssName: "なし", jsName: "" },
  { item: "のこりの数字", id: "", className: "なし", cssName: "なし", jsName: "" },
  { item: "ブロックの数字", id: "", className: "なし", cssName: "なし", jsName: "" },
  { item: "ゲームパネル", id: "なし", className: "", cssName: "", jsName: "なし" },
  { item: "ゲーム画面", id: "", className: "", cssName: "", jsName: "" },
  { item: "ブロックを置く場所", id: "", className: "", cssName: "", jsName: "" },
  { item: "ボール", id: "", className: "", cssName: "", jsName: "" },
  { item: "バー", id: "", className: "", cssName: "", jsName: "" },
  { item: "メッセージ全体", id: "", className: "", cssName: "", jsName: "" },
  { item: "メッセージのタイトル", id: "", className: "なし", cssName: "なし", jsName: "" },
  { item: "メッセージの説明", id: "", className: "なし", cssName: "なし", jsName: "" },
  { item: "操作ボタンの場所", id: "なし", className: "", cssName: "", jsName: "なし" },
  { item: "左ボタン", id: "", className: "なし", cssName: "button", jsName: "" },
  { item: "スタートボタン", id: "", className: "なし", cssName: "", jsName: "" },
  { item: "右ボタン", id: "", className: "なし", cssName: "button", jsName: "" },
];

const columns = ["id", "className", "cssName", "jsName"];
const columnLabels = {
  id: "HTMLのid",
  className: "HTMLのclass",
  cssName: "CSSで使う名前",
  jsName: "JavaScriptの変数",
};

const tableBody = document.getElementById("tableBody");
const markdownPreview = document.getElementById("markdownPreview");
const downloadDataButton = document.getElementById("downloadDataButton");
const loadDataButton = document.getElementById("loadDataButton");
const copyMarkdownButton = document.getElementById("copyMarkdownButton");
const downloadMarkdownButton = document.getElementById("downloadMarkdownButton");
const fileInput = document.getElementById("fileInput");
const statusMessage = document.getElementById("statusMessage");

let answers = loadAnswers();

function getCellKey(rowIndex, column) {
  return rowIndex + "-" + column;
}

function isFixed(value) {
  return value === "なし" || value === "button";
}

function loadAnswers() {
  const savedText = localStorage.getItem(storageKey);

  if (!savedText) {
    return {};
  }

  try {
    const savedData = JSON.parse(savedText);
    return savedData.answers || {};
  } catch {
    return {};
  }
}

function saveAnswers() {
  localStorage.setItem(
    storageKey,
    JSON.stringify({
      savedAt: new Date().toISOString(),
      answers,
    })
  );
}

function showStatus(message) {
  statusMessage.textContent = message;
}

function renderTable() {
  tableBody.innerHTML = "";

  rows.forEach((row, rowIndex) => {
    const tr = document.createElement("tr");
    const itemCell = document.createElement("td");
    itemCell.textContent = row.item;
    tr.append(itemCell);

    columns.forEach((column) => {
      const td = document.createElement("td");
      const baseValue = row[column];

      if (isFixed(baseValue)) {
        const fixedCell = document.createElement("span");
        fixedCell.className = "fixed-cell";
        fixedCell.textContent = baseValue;
        td.append(fixedCell);
      } else {
        const input = document.createElement("input");
        input.value = answers[getCellKey(rowIndex, column)] || "";
        input.setAttribute("aria-label", row.item + "の" + columnLabels[column]);

        input.addEventListener("input", () => {
          answers[getCellKey(rowIndex, column)] = input.value;
          saveAnswers();
          updatePreview();
          showStatus("入力した内容を自動保存しました。");
        });

        td.append(input);
      }

      tr.append(td);
    });

    tableBody.append(tr);
  });

  updatePreview();
}

function getCellValue(row, rowIndex, column) {
  if (isFixed(row[column])) {
    return row[column];
  }

  return answers[getCellKey(rowIndex, column)] || "";
}

function createMarkdown() {
  const lines = [
    "# ブロック崩し 接続表",
    "",
    "| 画面のもの | HTMLのid | HTMLのclass | CSSで使う名前 | JavaScriptの変数 |",
    "|---|---|---|---|---|",
  ];

  rows.forEach((row, rowIndex) => {
    const values = columns.map((column) => getCellValue(row, rowIndex, column));
    lines.push("| " + [row.item, ...values].join(" | ") + " |");
  });

  return lines.join("\n") + "\n";
}

function updatePreview() {
  markdownPreview.value = createMarkdown();
}

function downloadFile(fileName, text, type) {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

function downloadData() {
  const data = JSON.stringify(
    {
      version: 1,
      savedAt: new Date().toISOString(),
      answers,
    },
    null,
    2
  );

  downloadFile("connection-table-data.json", data, "application/json");
  showStatus("保存データをダウンロードしました。");
}

function loadDataFile(file) {
  const reader = new FileReader();

  reader.addEventListener("load", () => {
    try {
      const data = JSON.parse(String(reader.result));

      if (
        data.version !== 1 ||
        !data.answers ||
        typeof data.answers !== "object" ||
        Array.isArray(data.answers)
      ) {
        throw new Error("保存データの形が違います。");
      }

      answers = data.answers || {};
      saveAnswers();
      renderTable();
      showStatus("保存データを読み込みました。");
    } catch {
      showStatus("保存データを読み込めませんでした。");
      alert("保存データを読み込めませんでした。");
    } finally {
      fileInput.value = "";
    }
  });

  reader.readAsText(file);
}

async function copyMarkdown() {
  const text = createMarkdown();

  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // 下の方法でコピーを試します。
    }
  }

  markdownPreview.focus();
  markdownPreview.select();
  document.execCommand("copy");
}

downloadDataButton.addEventListener("click", downloadData);

loadDataButton.addEventListener("click", () => {
  fileInput.click();
});

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];

  if (file) {
    loadDataFile(file);
  }
});

copyMarkdownButton.addEventListener("click", () => {
  copyMarkdown()
    .then(() => {
      showStatus("Markdownをコピーしました。");
    })
    .catch(() => {
      showStatus("Markdownをコピーできませんでした。");
      alert("コピーできませんでした。Markdown確認からコピーしてください。");
    });
});

downloadMarkdownButton.addEventListener("click", () => {
  downloadFile("connection-table.md", createMarkdown(), "text/markdown");
  showStatus("Markdownをダウンロードしました。");
});

renderTable();
