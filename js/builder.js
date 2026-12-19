function pickPsu(totalTdp) {
  const peakLoad = totalTdp + 75;
  const requiredWatts = Math.ceil(peakLoad * 1.35);
  return PARTS.psus.find((p) => p.watts >= requiredWatts) || null;
}

function pickCooler(cpuTdp) {
  return PARTS.coolers.find((c) => c.maxTdp >= cpuTdp) || null;
}

function pickCabinet(budget) {
  return budget >= 140000 ? PARTS.cabinets[1] : PARTS.cabinets[0];
}

function scoreBuild(build, useCase) {
  const { cpu, gpu, ram, ssd } = build.parts;
  let score = 0;

  if (useCase === "gaming") {
    const balancePenalty = gpu.gameScore > cpu.gameScore + 25 ? 12 : 0;
    score = gpu.gameScore * 0.65 + cpu.gameScore * 0.35 - balancePenalty;
    if (ram.gb >= 32) score += 6;
    if (ssd.gb >= 1000) score += 4;
  } else if (useCase === "editing") {
    score = cpu.editScore * 0.5 + gpu.editScore * 0.35;
    if (ram.gb >= 32) score += 12;
    if (ram.gb >= 64) score += 8;
    if (ssd.gb >= 1000) score += 5;
  } else {
    score = cpu.officeScore * 0.6 + gpu.officeScore * 0.15;
    if (ssd.gb >= 500) score += 8;
    if (ram.gb >= 16) score += 6;
  }

  return Math.round(score * 10) / 10;
}

function findBuilds(budget, useCase) {
  const valid = [];
  const need32Gb =
    (useCase === "gaming" && budget >= 150000) ||
    (useCase === "editing" && budget >= 90000);

  for (const cpu of PARTS.cpus) {
    for (const mobo of PARTS.mobos) {
      if (cpu.socket !== mobo.socket) continue;
      if (mobo.vrm < cpu.minVrm) continue;

      for (const ram of PARTS.rams) {
        if (ram.ddr !== mobo.ddr) continue;
        if (need32Gb && ram.gb < 32) continue;

        for (const gpu of PARTS.gpus) {
          if (useCase === "gaming" && gpu.id === "igpu" && budget >= 50000) continue;

          for (const ssd of PARTS.ssds) {
            const psu = pickPsu(cpu.tdp + gpu.tdp);
            const cooler = pickCooler(cpu.tdp);
            const cabinet = pickCabinet(budget);
            if (!psu || !cooler || !cabinet) continue;

            const total =
              cpu.price + mobo.price + ram.price + gpu.price +
              ssd.price + psu.price + cooler.price + cabinet.price;

            if (total <= budget) {
              const build = {
                total,
                brand: cpu.brand,
                parts: { cpu, mobo, ram, gpu, ssd, psu, cooler, cabinet }
              };
              build.score = scoreBuild(build, useCase);
              valid.push(build);
            }
          }
        }
      }
    }
  }

  if (valid.length === 0) return [];

  valid.sort((a, b) => b.score - a.score || a.total - b.total);

  const picks = [];
  const best = valid[0];
  picks.push({ label: "Best Overall", ...best });

  const otherBrand = valid.find((b) => b.brand !== best.brand);
  if (otherBrand) {
    picks.push({ label: `Best ${otherBrand.brand} Alternative`, ...otherBrand });
  }

  const valuePick = valid.find(
    (b) => b.total <= best.total * 0.88 && b.score >= best.score * 0.82
  );
  if (valuePick) {
    picks.push({ label: "Cheaper Value Pick", ...valuePick });
  }

  return picks;
}