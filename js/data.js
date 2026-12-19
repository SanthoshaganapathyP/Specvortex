const PARTS = {
  cpus: [
    { id: "i3-12100f", name: "Intel Core i3-12100F", brand: "Intel", socket: "LGA1700", price: 8500, est: true, tdp: 65, minVrm: 1, gameScore: 52, editScore: 42, officeScore: 70, specs: "4 Cores / 8 Threads • up to 4.3 GHz • LGA1700", img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=i3-12100F" },
    { id: "r5-5500", name: "AMD Ryzen 5 5500", brand: "AMD", socket: "AM4", price: 9500, est: true, tdp: 65, minVrm: 1, gameScore: 58, editScore: 55, officeScore: 75, specs: "6 Cores / 12 Threads • up to 4.2 GHz • AM4", img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=Ryzen+5+5500" },
    { id: "r5-5600", name: "AMD Ryzen 5 5600", brand: "AMD", socket: "AM4", price: 12500, est: true, tdp: 65, minVrm: 1, gameScore: 68, editScore: 62, officeScore: 80, specs: "6 Cores / 12 Threads • up to 4.4 GHz • AM4", img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=Ryzen+5+5600" },
    { id: "i5-13400f", name: "Intel Core i5-13400F", brand: "Intel", socket: "LGA1700", price: 16500, est: true, tdp: 95, minVrm: 2, gameScore: 76, editScore: 78, officeScore: 88, specs: "10 Cores (6P+4E) / 16 Threads • up to 4.6 GHz", img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=i5-13400F" },
    { id: "r5-7600", name: "AMD Ryzen 5 7600", brand: "AMD", socket: "AM5", price: 19500, est: true, tdp: 88, minVrm: 2, gameScore: 84, editScore: 76, officeScore: 90, specs: "6 Cores / 12 Threads • up to 5.1 GHz • AM5", img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=Ryzen+5+7600" },
    { id: "r7-7700", name: "AMD Ryzen 7 7700", brand: "AMD", socket: "AM5", price: 29500, est: true, tdp: 105, minVrm: 3, gameScore: 90, editScore: 92, officeScore: 95, specs: "8 Cores / 16 Threads • up to 5.3 GHz • AM5", img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=Ryzen+7+7700" },
    { id: "i7-14700k", name: "Intel Core i7-14700K", brand: "Intel", socket: "LGA1700", price: 38000, est: true, tdp: 185, minVrm: 3, gameScore: 95, editScore: 98, officeScore: 98, specs: "20 Cores (8P+12E) / 28 Threads • up to 5.6 GHz", img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=i7-14700K" }
  ],

  gpus: [
    { id: "igpu", name: "Integrated Graphics (No GPU)", price: 0, tdp: 0, gameScore: 10, editScore: 25, officeScore: 65, specs: "Basic Display • Office & Study only", img: "https://via.placeholder.com/160x100/0f172a/94a3b8?text=Integrated" },
    { id: "rx6600", name: "AMD Radeon RX 6600 8GB", price: 21500, est: true, tdp: 132, gameScore: 52, editScore: 45, officeScore: 70, specs: "8GB GDDR6 • 1080p Medium/High Gaming", img: "https://via.placeholder.com/160x100/0f172a/ff6b6b?text=RX+6600" },
    { id: "rtx4060", name: "NVIDIA GeForce RTX 4060 8GB", price: 31000, est: true, tdp: 115, gameScore: 64, editScore: 65, officeScore: 75, specs: "8GB GDDR6 • 1080p High + DLSS 3", img: "https://via.placeholder.com/160x100/0f172a/76b900?text=RTX+4060" },
    { id: "rtx5060", name: "NVIDIA GeForce RTX 5060 8GB", price: 57000, tdp: 145, gameScore: 78, editScore: 78, officeScore: 80, specs: "8GB GDDR7 • 1080p Ultra / 1440p Gaming", img: "https://via.placeholder.com/160x100/0f172a/76b900?text=RTX+5060" },
    { id: "rtx5070", name: "NVIDIA GeForce RTX 5070 12GB", price: 99000, tdp: 250, gameScore: 90, editScore: 88, officeScore: 85, specs: "12GB GDDR7 • 1440p Ultra Gaming", img: "https://via.placeholder.com/160x100/0f172a/76b900?text=RTX+5070" },
    { id: "rx9070xt", name: "AMD Radeon RX 9070 XT 16GB", price: 105000, tdp: 304, gameScore: 94, editScore: 86, officeScore: 85, specs: "16GB GDDR6 • 1440p / 4K Gaming", img: "https://via.placeholder.com/160x100/0f172a/ff6b6b?text=RX+9070+XT" },
    { id: "rtx5070ti", name: "NVIDIA GeForce RTX 5070 Ti 16GB", price: 148000, tdp: 300, gameScore: 97, editScore: 96, officeScore: 90, specs: "16GB GDDR7 • 4K Gaming & Heavy Editing", img: "https://via.placeholder.com/160x100/0f172a/76b900?text=RTX+5070+Ti" },
    { id: "rtx5080", name: "NVIDIA GeForce RTX 5080 16GB", price: 210000, tdp: 360, gameScore: 100, editScore: 100, officeScore: 92, specs: "16GB GDDR7 • Extreme 4K & AI/3D Work", img: "https://via.placeholder.com/160x100/0f172a/76b900?text=RTX+5080" }
  ],

  mobos: [
    { id: "h610m", name: "H610M DDR4 Motherboard", socket: "LGA1700", ddr: "DDR4", vrm: 1, price: 6500, est: true, specs: "LGA1700 • DDR4 • Micro-ATX" },
    { id: "b760m-d4", name: "B760M DDR4 Motherboard", socket: "LGA1700", ddr: "DDR4", vrm: 2, price: 10500, est: true, specs: "LGA1700 • DDR4 • Better VRM" },
    { id: "b760m-d5", name: "B760M DDR5 Motherboard", socket: "LGA1700", ddr: "DDR5", vrm: 3, price: 15500, est: true, specs: "LGA1700 • DDR5 • High-end VRM" },
    { id: "b450m", name: "B450M DDR4 Motherboard", socket: "AM4", ddr: "DDR4", vrm: 1, price: 5800, est: true, specs: "AM4 • DDR4 • Budget Friendly" },
    { id: "b550m", name: "B550M DDR4 Motherboard", socket: "AM4", ddr: "DDR4", vrm: 2, price: 9500, est: true, specs: "AM4 • DDR4 • PCIe Gen4" },
    { id: "a620m", name: "A620M DDR5 Motherboard", socket: "AM5", ddr: "DDR5", vrm: 2, price: 9800, est: true, specs: "AM5 • DDR5 • Entry Board" },
    { id: "b650m", name: "B650M DDR5 Motherboard", socket: "AM5", ddr: "DDR5", vrm: 3, price: 15500, est: true, specs: "AM5 • DDR5 • PCIe Gen5 Ready" }
  ],

  rams: [
    { id: "d4-16", name: "16GB (2x8GB) DDR4 3200MHz", ddr: "DDR4", gb: 16, price: 10500, specs: "Dual Channel • 3200MHz" },
    { id: "d4-32", name: "32GB (2x16GB) DDR4 3200MHz", ddr: "DDR4", gb: 32, price: 21000, est: true, specs: "Dual Channel • Editing Ready" },
    { id: "d5-16", name: "16GB DDR5 5600MHz", ddr: "DDR5", gb: 16, price: 24500, est: true, specs: "DDR5 High Speed" },
    { id: "d5-32", name: "32GB (2x16GB) DDR5 6000MHz", ddr: "DDR5", gb: 32, price: 48500, specs: "Dual Channel • 6000MHz" },
    { id: "d5-64", name: "64GB (2x32GB) DDR5 6000MHz", ddr: "DDR5", gb: 64, price: 100000, specs: "Heavy 4K Editing / AI" }
  ],

  ssds: [
    { id: "ssd-500", name: "500GB NVMe Gen3 SSD", gb: 500, price: 7500, est: true, specs: "Fast Boot & Apps" },
    { id: "ssd-1tb", name: "1TB NVMe Gen4 SSD", gb: 1000, price: 15000, specs: "Up to 7000 MB/s Read" },
    { id: "ssd-2tb", name: "2TB NVMe Gen4 SSD", gb: 2000, price: 28000, est: true, specs: "Large Games & Projects" }
  ],

  psus: [
    { id: "psu-450", name: "450W 80+ Bronze PSU", watts: 450, price: 3200, est: true, specs: "Safe up to ~330W load" },
    { id: "psu-550", name: "550W 80+ Bronze PSU", watts: 550, price: 4200, est: true, specs: "Safe up to ~405W load" },
    { id: "psu-650", name: "650W 80+ Bronze PSU", watts: 650, price: 5400, est: true, specs: "Safe up to ~480W load" },
    { id: "psu-750", name: "750W 80+ Gold PSU", watts: 750, price: 8200, est: true, specs: "Gold Efficiency • 750W" },
    { id: "psu-850", name: "850W 80+ Gold PSU", watts: 850, price: 11200, est: true, specs: "Gold Efficiency • 850W" }
  ],

  coolers: [
    { id: "cool-stock", name: "Included Stock Air Cooler", maxTdp: 88, price: 0, specs: "In the CPU box" },
    { id: "cool-air", name: "Tower Air Cooler (120mm)", maxTdp: 150, price: 2200, est: true, specs: "Quiet 120mm Cooling" },
    { id: "cool-ak620", name: "DeepCool AK620 Dual-Tower Cooler", maxTdp: 260, price: 5500, est: true, specs: "Heavy Load Dual Tower" }
  ],

  cabinets: [
    { id: "cab-budget", name: "Mid-Tower Mesh Cabinet", price: 3200, est: true, specs: "Good Airflow • Tempered Glass" },
    { id: "cab-lancool", name: "Lian Li Lancool 216 Mesh", price: 7800, est: true, specs: "High Airflow • Premium Build" }
  ]
};