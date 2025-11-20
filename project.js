// =============================
// LocalStorage 保存データ構造
// =============================
let projectData = JSON.parse(localStorage.getItem("projectData")) || {
    files: {},
    folders: {}
};

// DOM
const list = document.getElementById("project-list");
const fileInput = document.getElementById("file-input");

// =============================
// 保存処理
// =============================
function saveProject() {
    localStorage.setItem("projectData", JSON.stringify(projectData));
}

// =============================
// プロジェクト一覧表示
// =============================
function renderProject() {
    list.innerHTML = "";

    // フォルダ表示
    Object.keys(projectData.folders).forEach(folderName => {
        const f = document.createElement("div");
        f.className = "folder";
        f.textContent = folderName;

        const content = document.createElement("div");
        content.className = "folder-content";

        projectData.folders[folderName].forEach(id => {
            const item = createFileItem(id);
            content.appendChild(item);
        });

        f.appendChild(content);
        list.appendChild(f);
    });

    // フォルダ外のファイル
    Object.keys(projectData.files).forEach(id => {
        if (!isInFolder(id)) {
            list.appendChild(createFileItem(id));
        }
    });
}

// ファイルがフォルダに属しているか
function isInFolder(id) {
    return Object.values(projectData.folders).some(arr => arr.includes(id));
}

// 個別ファイルの DOM 生成
function createFileItem(id) {
    const info = projectData.files[id];
    const div = document.createElement("div");
    div.className = "file-item";
    div.textContent = info.name;
    div.onclick = () => loadFileToViewer(info);
    return div;
}

// =============================
// ファイル読み込み
// =============================
fileInput.onchange = async e => {
    for (const file of e.target.files) {
        const id = Date.now() + "-" + Math.random();

        const reader = new FileReader();
        reader.onload = () => {
            projectData.files[id] = {
                id,
                name: file.name,
                type: file.type,
                data: reader.result
            };
            saveProject();
            renderProject();
        };

        if (file.type.includes("image") || file.name.endsWith(".fbx")) {
            reader.readAsDataURL(file);
        }
    }
};

// =============================
// フォルダ作成
// =============================
document.getElementById("create-folder").onclick = () => {
    const name = prompt("フォルダ名");
    if (!name) return;

    projectData.folders[name] = [];
    saveProject();
    renderProject();
};

// =============================
// 読み込む（Viewer 側の関数呼び出し）
// =============================
function loadFileToViewer(file) {
    window.loadFileToViewer(file);
}

// 初期化
renderProject();
