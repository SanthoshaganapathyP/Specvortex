const budgetInput = document.getElementById("budgetInput");
const budgetSlider = document.getElementById("budgetSlider");
const buildBtn = document.getElementById("buildBtn");
const resultsEl = document.getElementById("results");
const affiliateNotice = document.getElementById("affiliateNotice");

let currentUse = "gaming";

const PART_LABELS = [
  ["cpu", "Processor", "#ff2e4c"],
  ["gpu", "Graphics Card", "#ff6b2b"],
  ["mobo", "Motherboard", "#4f9d69"],
  ["ram", "RAM", "#6fb7d6"],
  ["ssd", "SSD", "#b388eb"],
  ["psu", "Power Supply", "#f28482"],
  ["cooler", "Cooler", "#84a59d"],
  ["cabinet", "Cabinet", "#a8b2d1"]
];

function formatINR(num) {
  return "₹" + num.toLocaleString("en-IN");
}

function getBuyLinks(part) {
  const query = encodeURIComponent(part.name);
  let amazonUrl = part.amazonUrl ? part.amazonUrl.trim() : `https://www.amazon.in/s?k=${query}`;
  let flipkartUrl = part.flipkartUrl ? part.flipkartUrl.trim() : `https://www.flipkart.com/search?q=${query}`;

  if (typeof RIGFIT_CONFIG !== "undefined") {
    if (RIGFIT_CONFIG.amazonTag && !part.amazonUrl) {
      amazonUrl += `&tag=${encodeURIComponent(RIGFIT_CONFIG.amazonTag)}`;
    }
    if (RIGFIT_CONFIG.flipkartAffid && !part.flipkartUrl) {
      flipkartUrl += `&affid=${encodeURIComponent(RIGFIT_CONFIG.flipkartAffid)}`;
    }
  }
  return { amazonUrl, flipkartUrl };
}

function handleUnavailableClick(outStore, altStore, altUrl, altAvailable, partName) {
  if (altAvailable && altUrl) {
    const goToAlt = confirm(
      `Stock is currently unavailable on ${outStore} for ${partName}.\n\nClick OK to view it on ${altStore} instead.`
    );
    if (goToAlt) {
      window.open(altUrl, "_blank");
    }
  } else {
    alert(`Stock is currently unavailable on both Amazon and Flipkart for ${partName}.`);
  }
}

function init3DPreview(idx, build) {
  const container = document.getElementById(`pc3d-${idx}`);
  if (!container || typeof THREE === "undefined") return;

  const width = container.clientWidth || 320;
  const height = container.clientHeight || 240;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
  camera.position.set(3.6, 2.0, 4.7);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  let controls = null;
  if (typeof THREE.OrbitControls !== "undefined") {
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enableZoom = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.6;
  }

  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.25);
  keyLight.position.set(5, 7, 5);
  scene.add(keyLight);

  const isLancool = build.parts.cabinet.id === "cab-lancool";
  const accentColor = isLancool ? 0x00e5ff : 0xff2e4c;

  const glowLight = new THREE.PointLight(accentColor, 2.0, 7);
  glowLight.position.set(0.4, 0.2, 0.8);
  scene.add(glowLight);

  const pc = new THREE.Group();

  const W = isLancool ? 1.72 : 1.46;
  const H = isLancool ? 2.75 : 2.42;
  const D = isLancool ? 2.55 : 2.22;

  const darkMetal = new THREE.MeshStandardMaterial({
    color: isLancool ? 0x161820 : 0x111217,
    roughness: isLancool ? 0.35 : 0.5,
    metalness: 0.72
  });

  const backPanel = new THREE.Mesh(new THREE.BoxGeometry(0.08, H, D), darkMetal);
  backPanel.position.set(-W / 2 + 0.04, 0, 0);
  pc.add(backPanel);

  const topPanel = new THREE.Mesh(new THREE.BoxGeometry(W, 0.08, D), darkMetal);
  topPanel.position.set(0, H / 2 - 0.04, 0);
  pc.add(topPanel);

  const bottomPanel = new THREE.Mesh(new THREE.BoxGeometry(W, 0.08, D), darkMetal);
  bottomPanel.position.set(0, -H / 2 + 0.04, 0);
  pc.add(bottomPanel);

  const frontPanel = new THREE.Mesh(
    new THREE.BoxGeometry(W, H, 0.07),
    new THREE.MeshStandardMaterial({ color: 0x0d0e13, transparent: true, opacity: 0.55, roughness: 0.6 })
  );
  frontPanel.position.set(0, 0, D / 2 - 0.035);
  pc.add(frontPanel);

  const meshLines = isLancool ? 18 : 10;
  for (let i = 0; i < meshLines; i++) {
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(W - 0.14, 0.02, 0.02),
      new THREE.MeshStandardMaterial({ color: 0x2a2d36, metalness: 0.8 })
    );
    bar.position.set(0, -H / 2 + 0.22 + i * ((H - 0.44) / meshLines), D / 2 + 0.01);
    pc.add(bar);
  }

  const shroud = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.1, 0.54, D - 0.15),
    new THREE.MeshStandardMaterial({ color: 0x1a1c24, roughness: 0.5 })
  );
  shroud.position.set(0, -H / 2 + 0.31, -0.02);
  pc.add(shroud);

  const glass = new THREE.Mesh(
    new THREE.BoxGeometry(0.03, H - 0.1, D - 0.1),
    new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.1, roughness: 0.05 })
  );
  glass.position.set(W / 2 - 0.015, 0, 0);
  pc.add(glass);

  const frameGeo = new THREE.BoxGeometry(W, H, D);
  pc.add(new THREE.LineSegments(new THREE.EdgesGeometry(frameGeo), new THREE.LineBasicMaterial({ color: accentColor })));

  const footGeo = new THREE.CylinderGeometry(isLancool ? 0.14 : 0.11, isLancool ? 0.16 : 0.12, 0.14, 16);
  const footMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0d });
  [[-W * 0.36, D * 0.36], [W * 0.36, D * 0.36], [-W * 0.36, -D * 0.36], [W * 0.36, -D * 0.36]].forEach(([x, z]) => {
    const foot = new THREE.Mesh(footGeo, footMat);
    foot.position.set(x, -H / 2 - 0.07, z);
    pc.add(foot);
  });

  const mobo = new THREE.Mesh(
    new THREE.BoxGeometry(0.07, 1.55, 1.35),
    new THREE.MeshStandardMaterial({ color: 0x1f222a, roughness: 0.6 })
  );
  mobo.position.set(-W / 2 + 0.16, 0.18, -0.22);
  pc.add(mobo);

  const ramMat = new THREE.MeshStandardMaterial({ color: accentColor, emissive: accentColor, emissiveIntensity: 0.9 });
  const ramCount = build.parts.ram.gb >= 32 ? 4 : 2;
  for (let i = 0; i < ramCount; i++) {
    const stick = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.62, 0.045), ramMat);
    stick.position.set(-W / 2 + 0.3, 0.52, -0.05 + i * 0.085);
    pc.add(stick);
  }

  const fans = [];
  function createFan(x, y, z, rotX = 0, rotY = 0, radius = 0.28) {
    const fanGroup = new THREE.Group();
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.028, 12, 24),
      new THREE.MeshStandardMaterial({ color: accentColor, emissive: accentColor, emissiveIntensity: 0.85 })
    );
    fanGroup.add(ring);

    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.22, radius * 0.22, 0.05, 12),
      new THREE.MeshStandardMaterial({ color: 0x22252e })
    );
    hub.rotation.x = Math.PI / 2;
    fanGroup.add(hub);

    const blades = new THREE.Group();
    for (let i = 0; i < 6; i++) {
      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(radius * 0.85, radius * 0.18, 0.02),
        new THREE.MeshStandardMaterial({ color: 0x2c303a })
      );
      const angle = (i / 6) * Math.PI * 2;
      blade.position.set(Math.cos(angle) * (radius * 0.42), Math.sin(angle) * (radius * 0.42), 0);
      blade.rotation.z = angle + 0.35;
      blades.add(blade);
    }
    fanGroup.add(blades);
    fanGroup.position.set(x, y, z);
    fanGroup.rotation.x = rotX;
    fanGroup.rotation.y = rotY;
    pc.add(fanGroup);
    fans.push(blades);
  }

  if (isLancool) {
    createFan(0, 0.56, D / 2 - 0.12, 0, 0, 0.46);
    createFan(0, -0.44, D / 2 - 0.12, 0, 0, 0.46);
    createFan(-0.1, H / 2 - 0.12, 0.35, Math.PI / 2, 0, 0.28);
    createFan(-0.1, H / 2 - 0.12, -0.35, Math.PI / 2, 0, 0.28);
  } else {
    createFan(0, 0.7, D / 2 - 0.1, 0, 0, 0.28);
    createFan(0, 0.05, D / 2 - 0.1, 0, 0, 0.28);
    createFan(0, -0.6, D / 2 - 0.1, 0, 0, 0.28);
  }

  createFan(-0.1, 0.58, -D / 2 + 0.08, 0, 0, 0.25);
  createFan(-W / 2 + 0.46, 0.52, -0.35, 0, Math.PI / 2, 0.24);

  if (build.parts.gpu.id !== "igpu") {
    const gpuBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.2, isLancool ? 1.55 : 1.32),
      new THREE.MeshStandardMaterial({ color: 0x20222b, metalness: 0.65, roughness: 0.35 })
    );
    gpuBody.position.set(-W / 2 + 0.52, -0.22, -0.1);
    pc.add(gpuBody);

    const gpuStrip = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, 0.04, isLancool ? 1.3 : 1.1),
      new THREE.MeshStandardMaterial({ color: isLancool ? 0x00e5ff : 0xff6b2b, emissive: isLancool ? 0x00b8d4 : 0xff4500, emissiveIntensity: 1.0 })
    );
    gpuStrip.position.set(-W / 2 + 0.84, -0.22, -0.1);
    pc.add(gpuStrip);
  }

  scene.add(pc);

  function animate() {
    requestAnimationFrame(animate);
    fans.forEach((b) => (b.rotation.z -= 0.14));
    if (controls) {
      controls.update();
    } else {
      pc.rotation.y += 0.008;
    }
    renderer.render(scene, camera);
  }
  animate();
}

function renderBuilds() {
  const budget = Math.max(35000, Number(budgetInput.value) || 67000);
  const builds = findBuilds(budget, currentUse);

  if (builds.length === 0) {
    resultsEl.innerHTML = `
      <div class="empty-state">
        <h3>No compatible build found under ${formatINR(budget)}</h3>
        <p>Try increasing the budget slightly or switching Primary Use to <strong>Office / Study</strong>.</p>
      </div>`;
    return;
  }

  resultsEl.innerHTML = builds.map((build, idx) => {
    const barHtml = PART_LABELS.map(([key, label, color]) => {
      const pct = Math.max(2, Math.round((build.parts[key].price / build.total) * 100));
      return `<span class="alloc-seg" title="${label}: ${pct}%" style="width:${pct}%;background:${color}"></span>`;
    }).join("");

    const partsHtml = PART_LABELS.map(([key, label]) => {
      const part = build.parts[key];
      const { amazonUrl, flipkartUrl } = getBuyLinks(part);
      const estMark = part.est ? " *" : "";
      const perfScore = key === "gpu" ? part.gameScore : key === "cpu" ? part.editScore : null;

      const isAmazonAvailable = part.amazonStock !== false;
      const isFlipkartAvailable = part.flipkartStock !== false;
      const safeName = part.name.replace(/'/g, "\\'");

      const amazonBtnHtml = isAmazonAvailable
        ? `<a class="buy-btn buy-amazon" href="${amazonUrl}" target="_blank" rel="noopener">Buy on Amazon</a>`
        : `<button type="button" class="buy-btn unavailable" onclick="handleUnavailableClick('Amazon', 'Flipkart', '${flipkartUrl}', ${isFlipkartAvailable}, '${safeName}')">Amazon: Unavailable</button>`;

      const flipkartBtnHtml = isFlipkartAvailable
        ? `<a class="buy-btn buy-flipkart" href="${flipkartUrl}" target="_blank">Buy on Flipkart</a>`
        : `<button type="button" class="buy-btn unavailable" onclick="handleUnavailableClick('Flipkart', 'Amazon', '${amazonUrl}', ${isAmazonAvailable}, '${safeName}')">Flipkart: Unavailable</button>`;

      return `
        <div class="part-item">
          <div class="part-top">
            <div class="part-main">
              ${part.img ? `<img class="part-thumb" src="${part.img}" alt="${part.name}" />` : ""}
              <div>
                <div class="part-type">${label}</div>
                <div>${part.name}</div>
                ${part.specs ? `<div class="part-specs">${part.specs}</div>` : ""}
              </div>
            </div>
            <div class="part-price">${part.price === 0 ? "Included" : formatINR(part.price) + estMark}</div>
          </div>
          ${perfScore !== null ? `
            <div class="perf-bar-wrap" title="Relative Performance: ${perfScore}/100">
              <div class="perf-bar-fill" style="width: ${perfScore}%"></div>
            </div>` : ""}
          ${part.price > 0 ? `
          <div class="buy-links">
            ${amazonBtnHtml}
            ${flipkartBtnHtml}
          </div>` : ""}
        </div>`;
    }).join("");

    return `
      <article class="build-card">
        <div class="build-header">
          <div>
            <div class="build-badge">${build.label}</div>
            <h2 class="build-title">${build.brand} Build</h2>
          </div>
          <div class="build-price">${formatINR(build.total)}</div>
        </div>
        <div class="build-meta">
          Score: <strong>${build.score}</strong> &bull;
          Remaining: <strong>${formatINR(budget - build.total)}</strong>
        </div>
        <div class="pc3d-box" id="pc3d-${idx}"><span class="pc3d-label">Drag to rotate 3D PC (${build.parts.cabinet.name})</span></div>
        <div class="alloc-bar">${barHtml}</div>
        <div class="part-list">${partsHtml}</div>
      </article>`;
  }).join("");

  builds.forEach((b, i) => init3DPreview(i, b));
}

budgetSlider.addEventListener("input", () => {
  budgetInput.value = budgetSlider.value;
});

budgetInput.addEventListener("input", () => {
  budgetSlider.value = Math.min(400000, Math.max(35000, Number(budgetInput.value) || 35000));
});

budgetInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    renderBuilds();
  }
});

buildBtn.addEventListener("click", () => {
  renderBuilds();
});

document.querySelectorAll(".chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    budgetInput.value = btn.dataset.budget;
    budgetSlider.value = btn.dataset.budget;
    renderBuilds();
  });
});

document.querySelectorAll(".use-btn:not(#buildBtn)").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".use-btn:not(#buildBtn)").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentUse = btn.dataset.use;
  });
});

if (typeof RIGFIT_CONFIG !== "undefined" && (RIGFIT_CONFIG.amazonTag || RIGFIT_CONFIG.flipkartAffid)) {
  affiliateNotice.textContent = "Note: Some buy links may be affiliate links.";
}

resultsEl.innerHTML = `
  <div class="empty-state">
    <h3>Ready to build your PC?</h3>
    <p>Enter your budget above and press <strong>Enter</strong> (or click <strong>Find Compatible Builds</strong>) to see components.</p>
  </div>`;
