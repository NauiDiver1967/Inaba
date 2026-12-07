/**
 * 3D Cube Minesweeper (立体マインスイーパー)
 * Three.js を用いた3次元マインスイーパーの完全実装
 */

// --- 音声管理 (Web Audio API を用いたプロシージャルサウンド) ---
class SoundManager {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // ブロック開封音 (軽快なクリックスピード感)
  playDig(pitchOffset = 0) {
    if (!this.enabled) return;
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(400 + pitchOffset * 50, now);
    osc.frequency.exponentialRampToValueAtTime(150, now + 0.12);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.12);
  }

  // 旗（フラグ）設置・解除音
  playFlag(isFlagging) {
    if (!this.enabled) return;
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    const startFreq = isFlagging ? 520 : 780;
    const endFreq = isFlagging ? 780 : 520;

    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.15);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.15);
  }

  // 爆発音 (ゲームオーバー)
  playExplode() {
    if (!this.enabled) return;
    this.init();
    const now = this.ctx.currentTime;
    
    // ホワイトノイズ生成
    const bufferSize = this.ctx.sampleRate * 0.8;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    // ローパスフィルターで低音爆破
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, now);
    filter.frequency.exponentialRampToValueAtTime(60, now + 0.7);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.6, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.75);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start(now);
    noise.stop(now + 0.8);
  }

  // 勝利ファンファーレ
  playWin() {
    if (!this.enabled) return;
    this.init();
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C, E, G, High-C
    notes.forEach((freq, idx) => {
      const now = this.ctx.currentTime + idx * 0.12;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.45);
    });
  }

  // ヒント表示音
  playHint(type) {
    if (!this.enabled) return;
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    const baseFreq = type === 'danger' || type === 'warning' ? 330 : (type === 'safe' ? 660 : 520);
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.25, now + 0.14);

    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.18);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.18);
  }
}

// 数字カラーマップ (通常のマインスイーパー + 3D用に拡張)
const NUMBER_COLORS = [
  '#000000', // 0: 非表示
  '#38bdf8', // 1: ライトブルー
  '#4ade80', // 2: グリーン
  '#f87171', // 3: レッド
  '#a855f7', // 4: パープル
  '#fb923c', // 5: オレンジ
  '#2dd4bf', // 6: シアン
  '#f43f5e', // 7: ディープピンク
  '#e2e8f0', // 8: ホワイト
  '#fbbf24', // 9: アンバー
  '#c084fc', // 10+: バイオレット
];

// --- ゲーム本体クラス ---
class CubeMinesweeper {
  constructor() {
    this.sound = new SoundManager();
    this.gridSize = { x: 4, y: 4, z: 4 }; // デフォルト 4×4×4（初級2）
    this.totalMines = 6;
    this.blocks = []; // 3次元配列 [x][y][z]
    this.allBlocksList = [];
    
    this.gameStarted = false;
    this.gameOver = false;
    this.gameWon = false;
    this.minesGenerated = false; // 地雷配置が確定済みか
    this.savedMineCoords = [];   // 同じ地雷配置で再開するための座標リスト
    
    this.flagCount = 0;
    this.revealedCount = 0;
    this.timerInterval = null;
    this.secondsElapsed = 0;

    // 現在の操作モード ('dig' または 'flag')
    this.currentMode = 'dig';
    this.blockOpacity = 0.95;

    // スライサー上限値 (デフォルトは全表示)
    this.sliceLimit = { x: 4, y: 4, z: 4 };

    // マウスドラッグとクリックの判定用
    this.mouseDownPos = { x: 0, y: 0 };
    this.dragThreshold = 6; // 6px以上動いたらドラッグ（カメラ回転）と判定

    // 右長押しヒント判定用
    this.longPressTimer = null;
    this.longPressAnimFrame = null;
    this.longPressTriggered = false;
    this.longPressTarget = null;
    this.longPressStartTime = 0;
    this.longPressDuration = 480; // ms

    // アニメーション用キューブ一覧
    this.animatingBlocks = [];

    this.initThree();
    this.setupUI();
    this.initGame();
  }

  // Three.js シーンとカメラのセットアップ
  initThree() {
    this.container = document.getElementById('canvas-container');
    
    // シーン
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0c0e14);

    // カメラ
    this.camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.resetCameraPosition();

    // レンダラー
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.container.appendChild(this.renderer.domElement);

    // OrbitControls (カメラの360度自由回転)
    this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.rotateSpeed = 0.8;
    this.controls.zoomSpeed = 1.0;
    this.controls.minDistance = 3;
    this.controls.maxDistance = 35;

    // 光源
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    this.scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x38bdf8, 0.9);
    dirLight1.position.set(20, 30, 20);
    this.scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xf43f5e, 0.5);
    dirLight2.position.set(-20, -15, -20);
    this.scene.add(dirLight2);

    // Raycaster (クリック判定用)
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();

    // グループ
    this.cubeGroup = new THREE.Group();
    this.scene.add(this.cubeGroup);

    // ヒント強調表示用グループ
    this.hintGroup = new THREE.Group();
    this.scene.add(this.hintGroup);

    // イベントリスナー
    window.addEventListener('resize', () => this.onWindowResize());
    window.addEventListener('blur', () => this.cancelLongPress());
    this.renderer.domElement.addEventListener('pointerdown', (e) => this.onPointerDown(e));
    this.renderer.domElement.addEventListener('pointermove', (e) => this.onPointerMove(e));
    this.renderer.domElement.addEventListener('pointerup', (e) => this.onPointerUp(e));
    this.renderer.domElement.addEventListener('pointercancel', () => this.cancelLongPress());
    this.renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());

    // レンダーループ開始
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  // カメラ位置の初期化
  resetCameraPosition() {
    const maxSize = Math.max(this.gridSize.x, this.gridSize.y, this.gridSize.z);
    const dist = maxSize * 2.8;
    this.camera.position.set(dist, dist * 0.9, dist * 1.3);
    this.camera.lookAt(0, 0, 0);
    if (this.controls) {
      this.controls.maxDistance = Math.max(35, maxSize * 7);
      this.controls.target.set(0, 0, 0);
      this.controls.update();
    }
  }

  // 画面リサイズ対応
  onWindowResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  // UIイベントのセットアップ
  setupUI() {
    // リセットボタン（顔アイコン：地雷もリセット）
    document.getElementById('reset-face-btn').addEventListener('click', () => {
      this.initGame(false);
    });

    // 同じ地雷の場所で最初からスタートボタン
    document.getElementById('retry-same-btn').addEventListener('click', () => {
      this.restartWithSameMines();
    });

    // 地雷の場所もリセットしてスタートボタン
    document.getElementById('reset-mines-btn').addEventListener('click', () => {
      this.initGame(false);
    });

    // モード切替（Dig / Flag / Hint）
    const modeButtons = [
      { id: 'mode-dig-btn', mode: 'dig' },
      { id: 'mode-flag-btn', mode: 'flag' },
      { id: 'mode-hint-btn', mode: 'hint' }
    ];
    modeButtons.forEach(({ id, mode }) => {
      document.getElementById(id).addEventListener('click', () => {
        this.currentMode = mode;
        modeButtons.forEach(item => {
          document.getElementById(item.id).classList.toggle('active', item.mode === mode);
        });
      });
    });

    // ヒントバナー閉じるボタン
    document.getElementById('close-hint-btn').addEventListener('click', () => {
      this.clearHint();
    });

    // 設定パネルの開閉
    const togglePanelBtn = document.getElementById('toggle-panel-btn');
    const sidePanel = document.getElementById('side-panel');
    const closePanelBtn = document.getElementById('close-panel-btn');

    togglePanelBtn.addEventListener('click', () => sidePanel.classList.toggle('open'));
    closePanelBtn.addEventListener('click', () => sidePanel.classList.remove('open'));

    // 難易度ボタン & カスタム設定パネル
    const diffButtons = document.querySelectorAll('.diff-btn');
    const customBtn = document.getElementById('custom-diff-btn');
    const customPanel = document.getElementById('custom-settings-panel');
    const customXInput = document.getElementById('custom-x');
    const customYInput = document.getElementById('custom-y');
    const customZInput = document.getElementById('custom-z');
    const customMinesInput = document.getElementById('custom-mines');
    const customInfo = document.getElementById('custom-info');

    const clampInt = (val, min, max, fallback) => {
      const parsed = parseInt(val, 10);
      if (Number.isNaN(parsed)) return fallback;
      return Math.max(min, Math.min(max, parsed));
    };

    // 入力値の整合性と最大地雷数を同期
    const syncCustomLimits = () => {
      const x = clampInt(customXInput.value, 2, 10, this.gridSize.x);
      const y = clampInt(customYInput.value, 2, 10, this.gridSize.y);
      const z = clampInt(customZInput.value, 2, 10, this.gridSize.z);
      const totalBlocks = x * y * z;
      const maxMines = Math.max(1, totalBlocks - 1);
      const mines = clampInt(customMinesInput.value, 1, maxMines, Math.min(this.totalMines, maxMines));

      customXInput.value = x;
      customYInput.value = y;
      customZInput.value = z;
      customMinesInput.max = maxMines;
      customMinesInput.value = mines;
      customInfo.textContent = `計 ${totalBlocks} ブロック (地雷上限: ${maxMines})`;

      return { x, y, z, mines };
    };

    diffButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.custom === 'true') {
          customPanel.classList.toggle('hidden');
          return;
        }
        diffButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        customPanel.classList.add('hidden');

        const x = parseInt(btn.dataset.x, 10);
        const y = parseInt(btn.dataset.y, 10);
        const z = parseInt(btn.dataset.z, 10);
        const mines = parseInt(btn.dataset.mines, 10);

        this.gridSize = { x, y, z };
        this.totalMines = mines;

        customXInput.value = x;
        customYInput.value = y;
        customZInput.value = z;
        customMinesInput.value = mines;
        syncCustomLimits();

        this.initGame();
      });
    });

    // カスタム設定の +/- ボタン
    document.querySelectorAll('.step-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.dataset.target);
        const delta = parseInt(btn.dataset.delta, 10);
        const min = parseInt(input.min, 10);
        const max = parseInt(input.max, 10);
        const current = parseInt(input.value, 10) || min;
        input.value = Math.max(min, Math.min(max, current + delta));
        syncCustomLimits();
      });
    });

    // 数値直接入力時のクランプ
    [customXInput, customYInput, customZInput, customMinesInput].forEach(input => {
      input.addEventListener('change', syncCustomLimits);
    });

    // カスタム設定で開始ボタン
    document.getElementById('apply-custom-btn').addEventListener('click', () => {
      const { x, y, z, mines } = syncCustomLimits();
      this.gridSize = { x, y, z };
      this.totalMines = mines;

      diffButtons.forEach(b => b.classList.remove('active'));
      customBtn.classList.add('active');
      customBtn.textContent = `🛠️ カスタム (${x}×${y}×${z} / 地雷${mines})`;

      this.initGame();
    });

    syncCustomLimits();

    // レイヤースライサー
    const axes = ['x', 'y', 'z'];
    const updateSlice = () => {
      axes.forEach(axis => {
        this.sliceLimit[axis] = parseInt(document.getElementById(`slice-${axis}`).value, 10);
        document.getElementById(`slice-${axis}-val`).textContent = `${this.sliceLimit[axis]}/${this.gridSize[axis]}`;
      });
      this.applyVisibilityFilters();
    };

    axes.forEach(axis => {
      document.getElementById(`slice-${axis}`).addEventListener('input', updateSlice);
    });

    // スライスリセット
    document.getElementById('reset-slice-btn').addEventListener('click', () => {
      axes.forEach(axis => {
        document.getElementById(`slice-${axis}`).value = this.gridSize[axis];
      });
      updateSlice();
    });

    // 透明度スライダー
    const opacitySlider = document.getElementById('cube-opacity');
    opacitySlider.addEventListener('input', (e) => {
      this.blockOpacity = parseFloat(e.target.value);
      document.getElementById('cube-opacity-val').textContent = `${Math.round(this.blockOpacity * 100)}%`;
      this.updateBlockOpacity();
    });

    // カメラ位置リセット
    document.getElementById('reset-camera-btn').addEventListener('click', () => {
      this.resetCameraPosition();
    });

    // サウンド切替
    const soundBtn = document.getElementById('sound-toggle-btn');
    soundBtn.addEventListener('click', () => {
      this.sound.enabled = !this.sound.enabled;
      soundBtn.textContent = `🔊 効果音: ${this.sound.enabled ? 'ON' : 'OFF'}`;
      if (this.sound.enabled) this.sound.init();
    });

    // モーダル：同じ地雷の場所でやり直すボタン
    document.getElementById('modal-retry-same-btn').addEventListener('click', () => {
      document.getElementById('game-modal').classList.add('hidden');
      this.restartWithSameMines();
    });

    // モーダル：地雷をリセットして開始ボタン
    document.getElementById('modal-restart-btn').addEventListener('click', () => {
      document.getElementById('game-modal').classList.add('hidden');
      this.initGame(false);
    });
  }

  // スライダーの最大値を難易度に合わせて更新
  updateSliderBounds() {
    ['x', 'y', 'z'].forEach(axis => {
      const maxVal = this.gridSize[axis];
      const slider = document.getElementById(`slice-${axis}`);
      slider.max = maxVal;
      slider.value = maxVal;
      this.sliceLimit[axis] = maxVal;
      document.getElementById(`slice-${axis}-val`).textContent = `${maxVal}/${maxVal}`;
    });
  }

  // 同じ地雷の場所で最初からスタート
  restartWithSameMines() {
    if (!this.minesGenerated || this.savedMineCoords.length === 0) return;
    this.initGame(true);
  }

  // リスタートボタン（同じ地雷配置用）の有効・無効状態を更新
  updateRestartButtonsState() {
    const canRetrySame = this.minesGenerated && this.savedMineCoords.length > 0;
    const headerRetryBtn = document.getElementById('retry-same-btn');
    const modalRetryBtn = document.getElementById('modal-retry-same-btn');
    if (headerRetryBtn) headerRetryBtn.disabled = !canRetrySame;
    if (modalRetryBtn) modalRetryBtn.disabled = !canRetrySame;
  }

  // 保存された地雷配置をキューブグリッドへ復元
  applySavedMines() {
    for (const coord of this.savedMineCoords) {
      if (this.isValid(coord.x, coord.y, coord.z)) {
        this.blocks[coord.x][coord.y][coord.z].isMine = true;
      }
    }
    this.updateAllNeighborMineCounts();
  }

  // 全ブロックの周囲地雷数を再計算 (26近傍)
  updateAllNeighborMineCounts() {
    for (let x = 0; x < this.gridSize.x; x++) {
      for (let y = 0; y < this.gridSize.y; y++) {
        for (let z = 0; z < this.gridSize.z; z++) {
          const b = this.blocks[x][y][z];
          b.neighborMines = b.isMine ? 0 : this.countNeighborMines(x, y, z);
        }
      }
    }
  }

  // ゲームの初期化 (preserveMines=true の場合は同じ地雷配置を保持して開始)
  initGame(preserveMines = false) {
    // タイマークリア
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.secondsElapsed = 0;
    this.updateTimerDisplay();

    this.gameStarted = false;
    this.gameOver = false;
    this.gameWon = false;
    this.flagCount = 0;
    this.revealedCount = 0;
    this.animatingBlocks = [];
    this.cancelLongPress();
    this.clearHint();

    // UI更新
    document.getElementById('face-icon').textContent = '😊';
    document.getElementById('mine-count').textContent = String(this.totalMines).padStart(3, '0');
    document.getElementById('game-modal').classList.add('hidden');
    document.getElementById('game-modal').classList.remove('win');

    this.updateSliderBounds();
    this.buildCubeGrid();

    if (preserveMines && this.savedMineCoords.length > 0) {
      this.minesGenerated = true;
      this.applySavedMines();
    } else {
      this.minesGenerated = false;
      this.savedMineCoords = [];
    }

    this.updateRestartButtonsState();
    this.resetCameraPosition();
  }

  // 3Dキューブグリッドの構築
  buildCubeGrid() {
    // 既存のメッシュを破棄
    while (this.cubeGroup.children.length > 0) {
      const obj = this.cubeGroup.children[0];
      this.cubeGroup.remove(obj);
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
        else obj.material.dispose();
      }
    }

    this.blocks = [];
    this.allBlocksList = [];

    const spacing = 1.15; // 各ブロック間の隙間（立体的に中を見やすくする）
    const offsetX = ((this.gridSize.x - 1) * spacing) / 2;
    const offsetY = ((this.gridSize.y - 1) * spacing) / 2;
    const offsetZ = ((this.gridSize.z - 1) * spacing) / 2;

    // ジオメトリとマテリアル（再利用）
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    const edgesGeo = new THREE.EdgesGeometry(boxGeo);
    const edgeMat = new THREE.LineBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.7 });

    for (let x = 0; x < this.gridSize.x; x++) {
      this.blocks[x] = [];
      for (let y = 0; y < this.gridSize.y; y++) {
        this.blocks[x][y] = [];
        for (let z = 0; z < this.gridSize.z; z++) {
          // ブロック本体のマテリアル（半透明で近未来感のあるメタリック調）
          const mat = new THREE.MeshStandardMaterial({
            color: 0x3b82f6,
            roughness: 0.25,
            metalness: 0.6,
            transparent: true,
            opacity: this.blockOpacity,
          });

          const mesh = new THREE.Mesh(boxGeo, mat);
          mesh.position.set(
            x * spacing - offsetX,
            y * spacing - offsetY,
            z * spacing - offsetZ
          );

          // エッジワイヤーフレーム（境界をくっきり見せる）
          const edgeLine = new THREE.LineSegments(edgesGeo, edgeMat);
          mesh.add(edgeLine);

          // 旗（フラグ）用メッシュ（初期状態は非表示）
          const flagMesh = this.createFlagMesh();
          flagMesh.visible = false;
          mesh.add(flagMesh);

          // ブロックデータオブジェクト
          const blockData = {
            x, y, z,
            mesh,
            material: mat,
            edgeLine,
            flagMesh,
            isMine: false,
            isOpen: false,
            isFlagged: false,
            neighborMines: 0,
            numberSprite: null,
            visibleBySlice: true,
          };

          mesh.userData = blockData;
          this.cubeGroup.add(mesh);
          this.blocks[x][y][z] = blockData;
          this.allBlocksList.push(blockData);
        }
      }
    }
  }

  // 旗（フラグ）の3Dモデル作成
  createFlagMesh() {
    const flagGroup = new THREE.Group();

    // ポール（棒）
    const poleGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.7, 8);
    const poleMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.8 });
    const pole = new THREE.Mesh(poleGeo, poleMat);
    pole.position.y = 0.35;
    flagGroup.add(pole);

    // 三角旗
    const flagShape = new THREE.Shape();
    flagShape.moveTo(0, 0);
    flagShape.lineTo(0.35, 0.15);
    flagShape.lineTo(0, 0.3);
    flagShape.closePath();

    const flagGeo = new THREE.ShapeGeometry(flagShape);
    const flagMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      side: THREE.DoubleSide,
      emissive: 0x991b1b,
      emissiveIntensity: 0.6
    });
    const flagBanner = new THREE.Mesh(flagGeo, flagMat);
    flagBanner.position.set(0.02, 0.4, 0);
    flagGroup.add(flagBanner);

    return flagGroup;
  }

  // 地雷の生成（初手安全：初回クリック位置とその近傍26マスには原則置かない）
  generateMines(safeX, safeY, safeZ) {
    const safeCoords = new Set();
    // 安全圏: クリック地点および周囲26近傍
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dz = -1; dz <= 1; dz++) {
          const nx = safeX + dx;
          const ny = safeY + dy;
          const nz = safeZ + dz;
          if (this.isValid(nx, ny, nz)) {
            safeCoords.add(`${nx},${ny},${nz}`);
          }
        }
      }
    }

    // 地雷を置ける候補リスト（26近傍外を優先し、足りない場合はクリック地点以外を補充）
    const outerCandidates = [];
    const innerSafeCandidates = [];
    for (let x = 0; x < this.gridSize.x; x++) {
      for (let y = 0; y < this.gridSize.y; y++) {
        for (let z = 0; z < this.gridSize.z; z++) {
          if (x === safeX && y === safeY && z === safeZ) continue;
          if (!safeCoords.has(`${x},${y},${z}`)) {
            outerCandidates.push(this.blocks[x][y][z]);
          } else {
            innerSafeCandidates.push(this.blocks[x][y][z]);
          }
        }
      }
    }

    const shuffle = (arr) => {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    };

    shuffle(outerCandidates);
    shuffle(innerSafeCandidates);

    const allCandidates = outerCandidates.concat(innerSafeCandidates);
    const mineCount = Math.min(this.totalMines, allCandidates.length);
    this.savedMineCoords = [];
    for (let i = 0; i < mineCount; i++) {
      const target = allCandidates[i];
      target.isMine = true;
      this.savedMineCoords.push({ x: target.x, y: target.y, z: target.z });
    }

    // 各ブロックの周囲地雷数を計算 (26近傍)
    this.updateAllNeighborMineCounts();
  }

  // 周囲26近傍の地雷カウント
  countNeighborMines(x, y, z) {
    let count = 0;
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dz = -1; dz <= 1; dz++) {
          if (dx === 0 && dy === 0 && dz === 0) continue;
          const nx = x + dx;
          const ny = y + dy;
          const nz = z + dz;
          if (this.isValid(nx, ny, nz) && this.blocks[nx][ny][nz].isMine) {
            count++;
          }
        }
      }
    }
    return count;
  }

  // 座標が範囲内か判定
  isValid(x, y, z) {
    return (
      x >= 0 && x < this.gridSize.x &&
      y >= 0 && y < this.gridSize.y &&
      z >= 0 && z < this.gridSize.z
    );
  }

  // スクリーン座標からクリック可能なブロックをレイキャスト取得
  raycastBlock(clientX, clientY) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.mouse, this.camera);

    const clickableMeshes = this.allBlocksList
      .filter(b => !b.isOpen && b.visibleBySlice)
      .map(b => b.mesh);

    const intersects = this.raycaster.intersectObjects(clickableMeshes, false);
    return intersects.length > 0 ? intersects[0].object.userData : null;
  }

  // マウスダウン時の座標記録＆右長押しヒント判定開始
  onPointerDown(e) {
    this.mouseDownPos = { x: e.clientX, y: e.clientY };
    this.longPressTriggered = false;
    this.cancelLongPress();

    if (e.button === 2 && !this.gameOver && !this.gameWon) {
      const hitBlock = this.raycastBlock(e.clientX, e.clientY);
      if (hitBlock) {
        this.startLongPress(e.clientX, e.clientY, hitBlock);
      }
    }
  }

  // ポインター移動で大きく動いたら長押しをキャンセル（パン操作に譲る）
  onPointerMove(e) {
    if (!this.longPressTarget) return;
    const dist = Math.hypot(e.clientX - this.mouseDownPos.x, e.clientY - this.mouseDownPos.y);
    if (dist > this.dragThreshold) {
      this.cancelLongPress();
    }
  }

  // マウスアップ時の判定（長押し・ドラッグ・クリックの分離）
  onPointerUp(e) {
    const wasLongPress = this.longPressTriggered;
    this.cancelLongPress();

    // 長押しでヒントが発動した直後の離上では旗操作を行わない
    if (wasLongPress) {
      this.longPressTriggered = false;
      return;
    }

    const dist = Math.hypot(e.clientX - this.mouseDownPos.x, e.clientY - this.mouseDownPos.y);
    if (dist > this.dragThreshold) {
      // 閾値を超えて動いていた場合はカメラ回転操作として無視
      return;
    }

    const hitBlock = this.raycastBlock(e.clientX, e.clientY);
    if (hitBlock) {
      if (e.button === 2 || (e.button === 0 && this.currentMode === 'flag')) {
        this.toggleFlag(hitBlock);
      } else if (e.button === 0) {
        if (this.currentMode === 'hint') {
          this.showHintForBlock(hitBlock);
        } else {
          this.digBlock(hitBlock);
        }
      }
    }
  }

  // 右ボタン長押しタイマー＆チャージリング制御
  startLongPress(clientX, clientY, targetBlock) {
    this.longPressTarget = targetBlock;
    this.longPressStartTime = performance.now();

    const indicator = document.getElementById('long-press-indicator');
    const progressCircle = document.getElementById('lp-progress');
    const circumference = 94.25;
    const delayBeforeShow = 140; // 通常の右クリックでちらつかないための猶予

    indicator.style.left = `${clientX}px`;
    indicator.style.top = `${clientY}px`;

    const updateCharge = (now) => {
      if (!this.longPressTarget) return;
      const elapsed = now - this.longPressStartTime;

      if (elapsed >= delayBeforeShow) {
        indicator.classList.remove('hidden');
        const ratio = Math.min(1, (elapsed - delayBeforeShow) / (this.longPressDuration - delayBeforeShow));
        progressCircle.style.strokeDashoffset = String(circumference * (1 - ratio));
      }

      if (elapsed < this.longPressDuration) {
        this.longPressAnimFrame = requestAnimationFrame(updateCharge);
      }
    };

    this.longPressAnimFrame = requestAnimationFrame(updateCharge);
    this.longPressTimer = setTimeout(() => {
      const target = this.longPressTarget;
      this.cancelLongPress();
      if (target) {
        this.longPressTriggered = true;
        this.showHintForBlock(target);
      }
    }, this.longPressDuration);
  }

  // 長押し状態のキャンセルとインジケーター非表示
  cancelLongPress() {
    if (this.longPressTimer) {
      clearTimeout(this.longPressTimer);
      this.longPressTimer = null;
    }
    if (this.longPressAnimFrame) {
      cancelAnimationFrame(this.longPressAnimFrame);
      this.longPressAnimFrame = null;
    }
    this.longPressTarget = null;

    const indicator = document.getElementById('long-press-indicator');
    const progressCircle = document.getElementById('lp-progress');
    if (indicator) indicator.classList.add('hidden');
    if (progressCircle) progressCircle.style.strokeDashoffset = '94.25';
  }

  // 周囲26近傍ブロック一覧の取得
  getNeighbors(block) {
    const list = [];
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dz = -1; dz <= 1; dz++) {
          if (dx === 0 && dy === 0 && dz === 0) continue;
          const nx = block.x + dx;
          const ny = block.y + dy;
          const nz = block.z + dz;
          if (this.isValid(nx, ny, nz)) {
            list.push(this.blocks[nx][ny][nz]);
          }
        }
      }
    }
    return list;
  }

  // 開かれた数字ブロックの周囲状況を解析
  analyzeNumberBlock(numBlock) {
    const neighbors = this.getNeighbors(numBlock);
    let flaggedCount = 0;
    const unknowns = [];

    for (const n of neighbors) {
      if (n.isFlagged) flaggedCount++;
      else if (!n.isOpen) unknowns.push(n);
    }

    return {
      block: numBlock,
      num: numBlock.neighborMines,
      flaggedCount,
      unknowns,
      unknownSet: new Set(unknowns),
      remaining: numBlock.neighborMines - flaggedCount
    };
  }

  // 対象ブロックに対する論理ヒント推論（見えている数字と旗のみから計算）
  analyzeHintForBlock(target) {
    if (target.isFlagged) {
      return {
        type: 'info',
        title: '🚩 旗が立っています',
        message: 'このブロックには現在旗が立っています。周囲の数字から危険度を確認したい場合は、一度右クリックで旗を解除してください。',
        evidence: []
      };
    }

    if (!this.minesGenerated) {
      return {
        type: 'info',
        title: '💡 まずは1つ掘ってみよう',
        message: '最初の1手目は絶対に地雷を踏まない安全設計になっています。好きなブロックを左クリックして掘ってみてください！',
        evidence: []
      };
    }

    if (!this.gameStarted) {
      return {
        type: 'info',
        title: '🔁 同じ地雷配置でスタート中',
        message: '前回の地雷配置がそのまま引き継がれています。1手目でも地雷の位置は同じため、前回の記憶や手がかりを頼りに慎重に掘ってみてください！',
        evidence: []
      };
    }

    const adjNumbers = this.getNeighbors(target)
      .filter(b => b.isOpen && b.neighborMines > 0)
      .map(b => this.analyzeNumberBlock(b));

    if (adjNumbers.length === 0) {
      return {
        type: 'info',
        title: '💡 手がかりがありません',
        message: '周囲26マスにまだ開かれた数字がないため判定できません。数字が見えているブロックの周辺から推理を進めてみてください。',
        evidence: []
      };
    }

    // 1. 単一数字による矛盾チェック
    for (const info of adjNumbers) {
      if (info.remaining < 0 || info.remaining > info.unknowns.length) {
        return {
          type: 'warning',
          title: '⚠️ 周囲の旗に矛盾があります',
          message: `隣接する数字「${info.num}」と、現在立てられている旗の数が矛盾しています。近くの旗の位置を見直してみてください。`,
          evidence: [info.block]
        };
      }
    }

    // 2. 単一数字による確定（危険）
    const certainMines = adjNumbers.filter(i => i.remaining === i.unknowns.length && i.remaining > 0);
    if (certainMines.length > 0) {
      const evidence = certainMines.slice(0, 2).map(i => i.block);
      const message = certainMines.length >= 2
        ? `隣接する数字「${certainMines[0].num}」と数字「${certainMines[1].num}」は、いずれも周囲の未開ブロックすべてが地雷となるため、ここは確実に危険です！`
        : `隣接する数字「${certainMines[0].num}」（残り地雷${certainMines[0].remaining}）の周囲に残っている未開ブロックが${certainMines[0].unknowns.length}個だけのため、ここは確実に危険（地雷）です！`;
      return { type: 'danger', title: '⚠️ 危険確定（地雷）', message, evidence };
    }

    // 3. 単一数字による確定（安全）
    const certainSafes = adjNumbers.filter(i => i.remaining === 0);
    if (certainSafes.length > 0) {
      const evidence = certainSafes.slice(0, 2).map(i => i.block);
      const message = certainSafes.length >= 2
        ? `隣接する数字「${certainSafes[0].num}」と数字「${certainSafes[1].num}」の周囲にはすでに必要な旗がすべて揃っているため、このブロックは安全です！`
        : `隣接する数字「${certainSafes[0].num}」の周囲にはすでに必要な${certainSafes[0].num}個の旗が立っているため、このブロックは安全です！`;
      return { type: 'safe', title: '✅ 安全確定', message, evidence };
    }

    // 4. 2つの数字の組み合わせによる連立推論
    const allOpenInfos = this.allBlocksList
      .filter(b => b.isOpen && b.neighborMines > 0)
      .map(b => this.analyzeNumberBlock(b))
      .filter(i => i.unknowns.length > 0 && i.remaining >= 0 && i.remaining <= i.unknowns.length);

    const adjSet = new Set(adjNumbers.map(i => i.block));
    let bestPairHint = null;

    for (const info2 of adjNumbers) {
      for (const info1 of allOpenInfos) {
        if (info1.block === info2.block) continue;

        const intersection = info2.unknowns.filter(u => info1.unknownSet.has(u));
        if (intersection.length === 0) continue;

        const d1Count = info1.unknowns.length - intersection.length;
        const d2Count = info2.unknowns.length - intersection.length;
        const r1 = info1.remaining;
        const r2 = info2.remaining;
        const iMin = Math.max(0, r1 - d1Count);
        const iMax = Math.min(r1, intersection.length);

        // 2数字間の矛盾検出
        if (r2 - iMax > d2Count || r2 - iMin < 0) {
          return {
            type: 'warning',
            title: '⚠️ 周囲の旗・数字に矛盾があります',
            message: `数字「${info1.num}」と数字「${info2.num}」の条件が矛盾しています。近くに誤った旗が立っている可能性があります。`,
            evidence: [info1.block, info2.block]
          };
        }

        // 両方が対象に隣接しているペアや包含関係(d1Count === 0)を優先スコア化
        const priorityScore = (adjSet.has(info1.block) ? 100 : 0) + (d1Count === 0 ? 50 : 0) - info1.unknowns.length;

        if (!info1.unknownSet.has(target)) {
          if (d2Count > 0 && r2 - iMax === d2Count) {
            const candidate = {
              score: priorityScore,
              type: 'danger',
              title: '⚠️ 危険確定（2つの数字から推理）',
              message: `数字「${info1.num}」（残り地雷${r1}）と数字「${info2.num}」（残り地雷${r2}）を比べると、重なり部分に最大${iMax}個しか地雷が入らないため、残りのマスであるここは確実に危険（地雷）です！`,
              evidence: [info1.block, info2.block]
            };
            if (!bestPairHint || candidate.score > bestPairHint.score) bestPairHint = candidate;
          } else if (d2Count > 0 && r2 - iMin === 0) {
            const candidate = {
              score: priorityScore,
              type: 'safe',
              title: '✅ 安全確定（2つの数字から推理）',
              message: `数字「${info1.num}」（残り地雷${r1}）と数字「${info2.num}」（残り地雷${r2}）を比べると、重なり部分に地雷が収まるため、ここには地雷が入らず安全です！`,
              evidence: [info1.block, info2.block]
            };
            if (!bestPairHint || candidate.score > bestPairHint.score) bestPairHint = candidate;
          }
        } else {
          const minInI = Math.max(iMin, r2 - d2Count);
          if (minInI === intersection.length && intersection.length > 0) {
            const candidate = {
              score: priorityScore,
              type: 'danger',
              title: '⚠️ 危険確定（2つの数字から推理）',
              message: `数字「${info1.num}」（残り地雷${r1}）と数字「${info2.num}」（残り地雷${r2}）の条件を重ねると、共通部分のここはすべて地雷になるため確実に危険です！`,
              evidence: [info1.block, info2.block]
            };
            if (!bestPairHint || candidate.score > bestPairHint.score) bestPairHint = candidate;
          }
        }
      }
    }

    if (bestPairHint) {
      return bestPairHint;
    }

    // 5. 確定できない場合は隣接数字から危険度目安を解説
    const ranked = adjNumbers
      .map(i => ({ ...i, prob: i.unknowns.length > 0 ? i.remaining / i.unknowns.length : 0 }))
      .sort((a, b) => b.prob - a.prob);

    const top1 = ranked[0];
    const pct = Math.round(top1.prob * 100);
    const evidence = ranked.slice(0, 2).map(i => i.block);
    const isHighRisk = pct >= 50;

    let message;
    if (ranked.length >= 2) {
      const top2 = ranked[1];
      message = `周囲の数字「${top1.num}」（残り${top1.remaining}/${top1.unknowns.length}）と数字「${top2.num}」（残り${top2.remaining}/${top2.unknowns.length}）などからは確定できませんが、推測危険度は最大約${pct}%です。` +
        (isHighRisk ? '危険度が高めのため要注意です！' : '別の数字の周囲も確認して慎重に判断しましょう。');
    } else {
      message = `隣接する数字「${top1.num}」（残り地雷${top1.remaining} / 未確定${top1.unknowns.length}マス）だけでは確定できません（推測危険度 約${pct}%）。別の面の数字も開いて手がかりを増やしましょう。`;
    }

    return {
      type: isHighRisk ? 'caution' : 'info',
      title: isHighRisk ? '🔍 推理ヒント（要注意）' : '🔍 推理ヒント（未確定）',
      message,
      evidence
    };
  }

  // ヒントバナーと3Dハイライトを表示
  showHintForBlock(block) {
    if (this.gameOver || this.gameWon || block.isOpen) return;

    const hint = this.analyzeHintForBlock(block);
    this.sound.playHint(hint.type);
    this.renderHintVisuals(block, hint);

    const banner = document.getElementById('hint-banner');
    const titleEl = document.getElementById('hint-title');
    const msgEl = document.getElementById('hint-message');

    banner.className = `hint-banner ${hint.type}`;
    titleEl.textContent = hint.title;
    msgEl.textContent = hint.message;
  }

  // 3D空間上の対象ブロック・根拠数字の強調枠と接続ラインを描画
  renderHintVisuals(targetBlock, hint) {
    this.clearHintVisuals();

    const colorMap = {
      danger: 0xf87171,
      safe: 0x4ade80,
      caution: 0xfbbf24,
      warning: 0xfb7185,
      info: 0x38bdf8
    };
    const targetColor = colorMap[hint.type] || 0x38bdf8;

    // 対象ブロックの強調枠
    const targetBoxGeo = new THREE.BoxGeometry(1.12, 1.12, 1.12);
    const targetEdges = new THREE.EdgesGeometry(targetBoxGeo);
    const targetFrame = new THREE.LineSegments(
      targetEdges,
      new THREE.LineBasicMaterial({ color: targetColor, transparent: true, opacity: 0.95 })
    );
    targetFrame.position.copy(targetBlock.mesh.position);
    targetFrame.userData.isPulseFrame = true;
    this.hintGroup.add(targetFrame);
    targetBoxGeo.dispose();

    // 根拠となった数字ブロックの強調枠と接続線
    const evBoxGeo = new THREE.BoxGeometry(0.92, 0.92, 0.92);
    const evEdges = new THREE.EdgesGeometry(evBoxGeo);
    const evFrameMat = new THREE.LineBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.9 });
    const lineMat = new THREE.LineBasicMaterial({ color: targetColor, transparent: true, opacity: 0.75 });

    hint.evidence.forEach(evBlock => {
      const evFrame = new THREE.LineSegments(evEdges, evFrameMat);
      evFrame.position.copy(evBlock.mesh.position);
      evFrame.userData.isPulseFrame = true;
      this.hintGroup.add(evFrame);

      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        targetBlock.mesh.position.clone(),
        evBlock.mesh.position.clone()
      ]);
      const line = new THREE.Line(lineGeo, lineMat);
      this.hintGroup.add(line);
    });

    evBoxGeo.dispose();
  }

  // 3Dヒントハイライトのみ破棄
  clearHintVisuals() {
    while (this.hintGroup && this.hintGroup.children.length > 0) {
      const obj = this.hintGroup.children[0];
      this.hintGroup.remove(obj);
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) obj.material.dispose();
    }
  }

  // ヒントバナーと3Dハイライトをすべて閉じる
  clearHint() {
    this.clearHintVisuals();
    const banner = document.getElementById('hint-banner');
    if (banner) banner.classList.add('hidden');
  }

  // ブロックを掘る (開く)
  digBlock(block) {
    if (this.gameOver || this.gameWon || block.isOpen || block.isFlagged) return;
    this.clearHint();

    // 初手クリックの処理（新規プレイ時は初手安全で地雷を生成、同一盤面リスタート時は既存配置を使用）
    if (!this.gameStarted) {
      this.gameStarted = true;
      this.startTimer();
      if (!this.minesGenerated) {
        this.generateMines(block.x, block.y, block.z);
        this.minesGenerated = true;
        this.updateRestartButtonsState();
      }
    }

    // 地雷を踏んだ場合
    if (block.isMine) {
      this.triggerGameOver(block);
      return;
    }

    // 安全なブロックを開く
    this.sound.playDig();
    this.revealBlock(block);

    // もし周囲地雷数が0なら、周囲26近傍を再帰的に開く (Flood Fill)
    if (block.neighborMines === 0) {
      this.floodFill(block);
    }

    // 勝利判定
    this.checkWinCondition();
  }

  // 単一ブロックの開封処理
  revealBlock(block) {
    if (block.isOpen) return;
    block.isOpen = true;
    this.revealedCount++;

    // 旗が立っていれば外す
    if (block.isFlagged) {
      this.toggleFlag(block);
    }

    // ブロックが消滅するアニメーション（キューブを縮小・フェードアウト）
    this.animateBlockRemoval(block);

    // 周囲に地雷がある場合は、その位置に数字スプライトを設置
    if (block.neighborMines > 0) {
      this.createNumberSprite(block);
    }
  }

  // ブロック消滅アニメーション
  animateBlockRemoval(block) {
    const mesh = block.mesh;
    this.animatingBlocks.push({
      mesh: mesh,
      blockData: block,
      scale: 1.0,
      opacity: this.blockOpacity,
      update: function(delta) {
        this.scale -= delta * 3.5;
        this.opacity -= delta * 3.5;
        if (this.scale <= 0.05) {
          mesh.visible = false;
          return true; // アニメーション終了
        }
        mesh.scale.set(this.scale, this.scale, this.scale);
        block.material.opacity = Math.max(0, this.opacity);
        return false;
      }
    });
  }

  // 周囲26近傍の自動開封 (Flood Fill / 連鎖消去)
  floodFill(startBlock) {
    const queue = [startBlock];
    const visited = new Set();
    visited.add(`${startBlock.x},${startBlock.y},${startBlock.z}`);

    let pitchStep = 0;

    while (queue.length > 0) {
      const current = queue.shift();

      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          for (let dz = -1; dz <= 1; dz++) {
            if (dx === 0 && dy === 0 && dz === 0) continue;
            const nx = current.x + dx;
            const ny = current.y + dy;
            const nz = current.z + dz;

            if (this.isValid(nx, ny, nz)) {
              const neighbor = this.blocks[nx][ny][nz];
              const key = `${nx},${ny},${nz}`;

              if (!neighbor.isOpen && !neighbor.isFlagged && !visited.has(key)) {
                visited.add(key);
                this.revealBlock(neighbor);
                pitchStep = (pitchStep + 1) % 12;
                this.sound.playDig(pitchStep * 0.5);

                if (neighbor.neighborMines === 0) {
                  queue.push(neighbor);
                }
              }
            }
          }
        }
      }
    }
  }

  // 3D数字スプライトの作成 (カメラを常に向くビルボード)
  createNumberSprite(block) {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');

    const num = block.neighborMines;
    const color = NUMBER_COLORS[Math.min(num, NUMBER_COLORS.length - 1)];

    // 円形背景グロー
    ctx.beginPath();
    ctx.arc(64, 64, 48, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = color;
    ctx.stroke();

    // 数字描画
    ctx.font = 'bold 72px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 12;
    ctx.fillText(num, 64, 66);

    const texture = new THREE.CanvasTexture(canvas);
    const spriteMat = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthTest: true
    });

    const sprite = new THREE.Sprite(spriteMat);
    sprite.scale.set(0.85, 0.85, 0.85);
    sprite.position.copy(block.mesh.position);
    this.cubeGroup.add(sprite);

    block.numberSprite = sprite;
  }

  // 旗（フラグ）の切り替え
  toggleFlag(block) {
    if (this.gameOver || this.gameWon || block.isOpen) return;
    this.clearHint();

    block.isFlagged = !block.isFlagged;
    block.flagMesh.visible = block.isFlagged;

    if (block.isFlagged) {
      this.flagCount++;
      // ブロック本体の色を警告オレンジに変更
      block.material.color.setHex(0xf59e0b);
      this.sound.playFlag(true);
    } else {
      this.flagCount--;
      // 元のブルーに戻す
      block.material.color.setHex(0x3b82f6);
      this.sound.playFlag(false);
    }

    // 残り地雷数表示更新
    const remaining = this.totalMines - this.flagCount;
    document.getElementById('mine-count').textContent = String(remaining).padStart(3, '0');
  }

  // サイズ表記の文字列化
  formatGridSize() {
    return `${this.gridSize.x}×${this.gridSize.y}×${this.gridSize.z}`;
  }

  // 勝利判定
  checkWinCondition() {
    const totalBlocks = this.gridSize.x * this.gridSize.y * this.gridSize.z;
    if (this.revealedCount === totalBlocks - this.totalMines) {
      this.gameWon = true;
      if (this.timerInterval) clearInterval(this.timerInterval);
      document.getElementById('face-icon').textContent = '😎';

      this.sound.playWin();

      // 残りの地雷に自動で旗を立てる
      this.allBlocksList.forEach(b => {
        if (b.isMine && !b.isFlagged) {
          b.isFlagged = true;
          b.flagMesh.visible = true;
          b.material.color.setHex(0x10b981);
        }
      });
      document.getElementById('mine-count').textContent = '000';

      // 紙吹雪エフェクト
      if (window.confetti) {
        window.confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 }
        });
      }

      // モーダル表示
      setTimeout(() => {
        const modal = document.getElementById('game-modal');
        modal.classList.add('win');
        document.getElementById('modal-title').textContent = 'クリア！おめでとうございます！🎉';
        document.getElementById('modal-message').textContent = 'すべての地雷を回避してキューブを制覇しました！';
        document.getElementById('modal-time').textContent = this.formatTime(this.secondsElapsed);
        document.getElementById('modal-size').textContent = this.formatGridSize();
        modal.classList.remove('hidden');
      }, 600);
    }
  }

  // ゲームオーバー処理
  triggerGameOver(hitBlock) {
    this.gameOver = true;
    if (this.timerInterval) clearInterval(this.timerInterval);
    document.getElementById('face-icon').textContent = '💥';

    this.sound.playExplode();

    // 踏んだ地雷を強調
    hitBlock.material.color.setHex(0xff0000);
    hitBlock.material.emissive.setHex(0xef4444);
    hitBlock.material.emissiveIntensity = 0.8;

    // すべての地雷を赤く露出
    this.allBlocksList.forEach(b => {
      if (b.isMine) {
        b.mesh.visible = true;
        b.mesh.scale.set(0.9, 0.9, 0.9);
        b.material.color.setHex(0xdc2626);
        b.material.opacity = 0.9;
        // 地雷マーク（赤い球体）を内部に追加
        const mineGeo = new THREE.SphereGeometry(0.35, 12, 12);
        const mineMat = new THREE.MeshStandardMaterial({
          color: 0x991b1b,
          emissive: 0xff0000,
          emissiveIntensity: 0.5
        });
        const mineMesh = new THREE.Mesh(mineGeo, mineMat);
        b.mesh.add(mineMesh);
      } else if (b.isFlagged && !b.isMine) {
        // お手付きの旗（間違い）
        b.material.color.setHex(0x64748b);
      }
    });

    // モーダル表示
    setTimeout(() => {
      const modal = document.getElementById('game-modal');
      modal.classList.remove('win');
      document.getElementById('modal-title').textContent = 'GAME OVER 💥';
      document.getElementById('modal-message').textContent = '地雷を踏んで爆発してしまいました！';
      document.getElementById('modal-time').textContent = this.formatTime(this.secondsElapsed);
      document.getElementById('modal-size').textContent = this.formatGridSize();
      modal.classList.remove('hidden');
    }, 800);
  }

  // レイヤースライサーのフィルター適用
  applyVisibilityFilters() {
    this.allBlocksList.forEach(b => {
      // スライス値以下のみ表示
      const inSlice = (
        b.x < this.sliceLimit.x &&
        b.y < this.sliceLimit.y &&
        b.z < this.sliceLimit.z
      );

      b.visibleBySlice = inSlice;

      // 未開封ブロックの表示切替
      if (!b.isOpen) {
        b.mesh.visible = inSlice;
      }

      // 開封済みの数字スプライトの表示切替
      if (b.numberSprite) {
        b.numberSprite.visible = inSlice;
      }
    });
  }

  // ブロック透明度の更新
  updateBlockOpacity() {
    this.allBlocksList.forEach(b => {
      if (!b.isOpen) {
        b.material.opacity = this.blockOpacity;
      }
    });
  }

  // タイマー開始
  startTimer() {
    this.secondsElapsed = 0;
    this.timerInterval = setInterval(() => {
      this.secondsElapsed++;
      this.updateTimerDisplay();
    }, 1000);
  }

  // タイマー表示更新
  updateTimerDisplay() {
    document.getElementById('timer').textContent = this.formatTime(this.secondsElapsed);
  }

  // 秒を MM:SS 形式にフォーマット
  formatTime(secs) {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  // メインアニメーションループ
  animate() {
    requestAnimationFrame(this.animate);

    // OrbitControls 更新
    this.controls.update();

    // 消滅アニメーション更新
    const delta = 0.016; // 約60fps
    for (let i = this.animatingBlocks.length - 1; i >= 0; i--) {
      const anim = this.animatingBlocks[i];
      if (anim.update(delta)) {
        this.animatingBlocks.splice(i, 1);
      }
    }

    // ヒント強調枠のパルスアニメーション
    if (this.hintGroup && this.hintGroup.children.length > 0) {
      const pulse = 1 + Math.sin(performance.now() * 0.006) * 0.05;
      this.hintGroup.children.forEach(obj => {
        if (obj.userData && obj.userData.isPulseFrame) {
          obj.scale.set(pulse, pulse, pulse);
        }
      });
    }

    this.renderer.render(this.scene, this.camera);
  }
}

// ゲーム起動
window.addEventListener('DOMContentLoaded', () => {
  window.minesweeper = new CubeMinesweeper();
});
