let scene, camera, renderer;
let currentModel = null;

// =============================
// Three.js 初期化
// =============================
function initViewer() {

    const canvas = document.getElementById("three-canvas");

    renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setSize(window.innerWidth - 480, window.innerHeight);

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x222222);

    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 5000);
    camera.position.set(0, 1, 3);

    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(2, 3, 5);
    scene.add(light);

    animate();
}

function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}

// =============================
// ファイルの読み込み処理
// =============================
window.loadFileToViewer = async function (file) {

    // 過去モデル削除
    if (currentModel) {
        scene.remove(currentModel);
        currentModel = null;
    }

    // 画像
    if (file.type.includes("image")) {
        const tex = new THREE.TextureLoader().load(file.data);
        const geo = new THREE.PlaneGeometry(2, 2);
        const mat = new THREE.MeshStandardMaterial({ map: tex });
        const mesh = new THREE.Mesh(geo, mat);
        currentModel = mesh;
        scene.add(mesh);
        return;
    }

    // FBX
    if (file.name.endsWith(".fbx")) {
        const loader = new THREE.FBXLoader();
        loader.load(file.data, obj => {
            currentModel = obj;
            scene.add(obj);
        });
    }
}

// =============================
// マテリアル変更 UI
// =============================
document.getElementById("mat-color").oninput = e => {
    if (!currentModel) return;
    currentModel.traverse(n => {
        if (n.material) n.material.color.set(e.target.value);
    });
};

document.getElementById("mat-metal").oninput = e => {
    if (!currentModel) return;
    currentModel.traverse(n => {
        if (n.material) n.material.metalness = Number(e.target.value);
    });
};

document.getElementById("mat-rough").oninput = e => {
    if (!currentModel) return;
    currentModel.traverse(n => {
        if (n.material) n.material.roughness = Number(e.target.value);
    });
};

// =============================
// スマホ UI
// =============================
window.togglePanel = id => {
    const el = document.getElementById(id);
    el.style.display = (el.style.display === "block") ? "none" : "block";
};

// 起動
initViewer();
