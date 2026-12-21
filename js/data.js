const PARTS = {
  cpus: [
    // --- BUDGET ---
    {
      id: "i3-12100f",
      name: "Intel Core i3-12100F",
      brand: "Intel",
      socket: "LGA1700",
      price: 10599,
      tdp: 65,
      minVrm: 1,
      gameScore: 52,
      editScore: 42,
      officeScore: 70,
      specs: "4 Cores / 8 Threads • up to 4.3 GHz • LGA1700",
      img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=i3-12100F",
      buyUrl: "https://amzn.in/d/0cHLADPK"
    },
    {
      id: "r5-5500",
      name: "AMD Ryzen 5 5500",
      brand: "AMD",
      socket: "AM4",
      price: 12399,
      tdp: 65,
      minVrm: 1,
      gameScore: 58,
      editScore: 55,
      officeScore: 75,
      specs: "6 Cores / 12 Threads • up to 4.2 GHz • AM4",
      img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=Ryzen+5+5500",
      buyUrl: "https://amzn.in/d/08mPGtwu"
    },
    {
      id: "r5-5600",
      name: "AMD Ryzen 5 5600",
      brand: "AMD",
      socket: "AM4",
      price: 15899,
      tdp: 65,
      minVrm: 1,
      gameScore: 68,
      editScore: 62,
      officeScore: 80,
      specs: "6 Cores / 12 Threads • up to 4.4 GHz • AM4",
      img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=Ryzen+5+5600",
      buyUrl: "https://amzn.in/d/08uVAT59"
    },

    // --- MID-RANGE ---
    {
      id: "i5-12400f",
      name: "Intel Core i5-12400F",
      brand: "Intel",
      socket: "LGA1700",
      price: 14499,
      est: true,
      tdp: 65,
      minVrm: 1,
      gameScore: 68,
      editScore: 64,
      officeScore: 80,
      specs: "6 Cores / 12 Threads • up to 4.4 GHz • LGA1700",
      img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=i5-12400F",
      buyUrl: "https://amzn.in/d/0ahnFnZ0"
    },
    {
      id: "i5-13400f",
      name: "Intel Core i5-13400F",
      brand: "Intel",
      socket: "LGA1700",
      price: 17590,
      tdp: 95,
      minVrm: 2,
      gameScore: 76,
      editScore: 78,
      officeScore: 88,
      specs: "10 Cores (6P+4E) / 16 Threads • up to 4.6 GHz • LGA1700",
      img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=i5-13400F",
      buyUrl: "https://amzn.in/d/02SIUqeI"
    },
    {
      id: "r5-7600",
      name: "AMD Ryzen 5 7600",
      brand: "AMD",
      socket: "AM5",
      price: 19770,
      tdp: 65,
      minVrm: 2,
      gameScore: 84,
      editScore: 76,
      officeScore: 90,
      specs: "6 Cores / 12 Threads • up to 5.1 GHz • AM5",
      img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=Ryzen+5+7600",
      buyUrl: "https://amzn.in/d/0fhHTwf5"
    },
    {
      id: "r5-7600x",
      name: "AMD Ryzen 5 7600X",
      brand: "AMD",
      socket: "AM5",
      price: 23999,
      est: true,
      tdp: 105,
      minVrm: 2,
      gameScore: 86,
      editScore: 78,
      officeScore: 90,
      specs: "6 Cores / 12 Threads • up to 5.3 GHz • AM5",
      img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=Ryzen+5+7600X",
      buyUrl: "https://amzn.in/d/04c55Z3X"
    },

    // --- HIGH-END & CORE ULTRA ---
    {
      id: "r7-7700",
      name: "AMD Ryzen 7 7700",
      brand: "AMD",
      socket: "AM5",
      price: 34489,
      tdp: 105,
      minVrm: 3,
      gameScore: 90,
      editScore: 92,
      officeScore: 95,
      specs: "8 Cores / 16 Threads • up to 5.3 GHz • AM5",
      img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=Ryzen+7+7700",
      buyUrl: "https://dl.flipkart.com/dl/amd-ryzen-7-7700-3-8-ghz-upto-5-3-am5-socket-8-cores-16-threads-mb-l2-32-l3-desktop-processor/p/itm26cf9b4ab9106?pid=PSRGND5SY3ZYDEQB&lid=LSTPSRGND5SY3ZYDEQBCSIAH9&_refId=&_appId=CL"
    },
    {
      id: "i5-14600k",
      name: "Intel Core i5-14600K",
      brand: "Intel",
      socket: "LGA1700",
      price: 29499,
      est: true,
      tdp: 125,
      minVrm: 2,
      gameScore: 91,
      editScore: 90,
      officeScore: 94,
      specs: "14 Cores (6P+8E) / 20 Threads • up to 5.3 GHz • LGA1700",
      img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=i5-14600K",
      buyUrl: "https://amzn.in/d/01kOS22B"
    },
    {
      id: "ultra5-245k",
      name: "Intel Core Ultra 5 245K",
      brand: "Intel",
      socket: "LGA1851",
      price: 23999,
      est: true,
      tdp: 125,
      minVrm: 2,
      gameScore: 91,
      editScore: 93,
      officeScore: 96,
      specs: "14 Cores (6P+8E) • up to 5.2 GHz • LGA1851",
      img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=Ultra+5+245K",
      buyUrl: "https://amzn.in/d/04bTTxJK"
    },
    {
      id: "i7-14700k",
      name: "Intel Core i7-14700K",
      brand: "Intel",
      socket: "LGA1700",
      price: 41424,
      tdp: 185,
      minVrm: 3,
      gameScore: 95,
      editScore: 98,
      officeScore: 98,
      specs: "20 Cores (8P+12E) / 28 Threads • up to 5.6 GHz • LGA1700",
      img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=i7-14700K",
      buyUrl: "https://amzn.in/d/04I1wEjJ"
    },
    {
      id: "r9-7950x",
      name: "AMD Ryzen 9 7950X",
      brand: "AMD",
      socket: "AM5",
      price: 62754,
      est: true,
      tdp: 170,
      minVrm: 3,
      gameScore: 97,
      editScore: 99,
      officeScore: 99,
      specs: "16 Cores / 32 Threads • up to 5.7 GHz • AM5",
      img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=Ryzen+9+7950X",
      buyUrl: "https://amzn.in/d/08QVd2Wc"
    },
    {
      id: "i9-14900k",
      name: "Intel Core i9-14900K",
      brand: "Intel",
      socket: "LGA1700",
      price: 51500,
      est: true,
      tdp: 253,
      minVrm: 3,
      gameScore: 99,
      editScore: 100,
      officeScore: 100,
      specs: "24 Cores (8P+16E) / 32 Threads • up to 6.0 GHz • LGA1700",
      img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=i9-14900K",
      buyUrl: "https://amzn.in/d/0dj0feic"
    },
    {
      id: "ultra9-285k",
      name: "Intel Core Ultra 9 285K",
      brand: "Intel",
      socket: "LGA1851",
      price: 57500,
      est: true,
      tdp: 250,
      minVrm: 3,
      gameScore: 100,
      editScore: 100,
      officeScore: 100,
      specs: "24 Cores (8P+16E) • up to 5.7 GHz • LGA1851 Flagship",
      img: "https://via.placeholder.com/160x100/0f172a/00f0ff?text=Ultra+9+285K",
      buyUrl: "https://amzn.in/d/077bKxUM"
    }
  ],

  gpus: [
    {
      id: "igpu",
      name: "Integrated Graphics (No GPU)",
      price: 0,
      tdp: 0,
      gameScore: 10,
      editScore: 25,
      officeScore: 65,
      specs: "Basic Display • Office & Study only",
      img: "https://via.placeholder.com/160x100/0f172a/94a3b8?text=Integrated"
    },
    {
      id: "rx6600",
      name: "ASRock Radeon RX 6600 Challenger D 8GB",
      price: 21139,
      est: true,
      tdp: 132,
      gameScore: 52,
      editScore: 45,
      officeScore: 70,
      specs: "8GB GDDR6 • 1080p Medium/High Gaming",
      img: "https://via.placeholder.com/160x100/0f172a/ff6b6b?text=RX+6600",
      buyUrl: "https://dl.flipkart.com/s/jXHtPiuuuN"
    },
    {
      id: "rtx4060",
      name: "Gigabyte GeForce RTX 4060 Gaming OC 8GB",
      price: 54000,
      tdp: 115,
      gameScore: 64,
      editScore: 65,
      officeScore: 75,
      specs: "8GB GDDR6 • 1080p High + DLSS 3",
      img: "https://via.placeholder.com/160x100/0f172a/76b900?text=RTX+4060",
      buyUrl: "https://amzn.in/d/01etMXLi"
    },
    {
      id: "rtx5060",
      name: "Gigabyte GeForce RTX 5060 Windforce OC 8GB",
      price: 60149,
      tdp: 145,
      gameScore: 78,
      editScore: 78,
      officeScore: 80,
      specs: "8GB GDDR7 • 1080p Ultra / 1440p Gaming",
      img: "https://via.placeholder.com/160x100/0f172a/76b900?text=RTX+5060",
      buyUrl: "https://amzn.in/d/02smztr5"
    },
    {
      id: "rtx5070",
      name: "MSI GeForce RTX 5070 Shadow 2X OC 12GB",
      price: 123489,
      tdp: 250,
      gameScore: 90,
      editScore: 88,
      officeScore: 85,
      specs: "12GB GDDR7 • 1440p Ultra Gaming",
      img: "https://via.placeholder.com/160x100/0f172a/76b900?text=RTX+5070",
      buyUrl: "https://amzn.in/d/00rhffiS"
    },
    {
      id: "rx9070xt",
      name: "ASRock Radeon RX 9070 XT Challenger 16GB",
      price: 124999,
      tdp: 304,
      gameScore: 94,
      editScore: 86,
      officeScore: 85,
      specs: "16GB GDDR6 • 1440p / 4K Gaming",
      img: "https://via.placeholder.com/160x100/0f172a/ff6b6b?text=RX+9070+XT",
      buyUrl: "https://amzn.in/d/096MF7Kb"
    },
    {
      id: "rtx5070ti",
      name: "Zotac Gaming GeForce RTX 5070 Ti Solid OC 16GB",
      price: 104089,
      tdp: 300,
      gameScore: 97,
      editScore: 96,
      officeScore: 90,
      specs: "16GB GDDR7 • 4K Gaming & Heavy Editing",
      img: "https://via.placeholder.com/160x100/0f172a/76b900?text=RTX+5070+Ti",
      buyUrl: "https://amzn.in/d/08p4RMDA"
    },
    {
      id: "rtx5080",
      name: "MSI GeForce RTX 5080 Shadow 3X OC 16GB",
      price: 180000,
      tdp: 360,
      gameScore: 100,
      editScore: 100,
      officeScore: 92,
      specs: "16GB GDDR7 • Extreme 4K & AI/3D Work",
      img: "https://via.placeholder.com/160x100/0f172a/76b900?text=RTX+5080",
      buyUrl: "https://amzn.in/d/0ho8QZB8"
    }
  ],

  mobos: [
    // --- LGA1700 ---
    {
      id: "h610m",
      name: "MSI PRO H610M-E DDR4 Motherboard",
      socket: "LGA1700",
      ddr: "DDR4",
      vrm: 1,
      price: 7999,
      est: true,
      specs: "LGA1700 • DDR4 • Micro-ATX",
      buyUrl: "https://amzn.in/d/0dSwxAMb"
    },
    {
      id: "b760m-d4",
      name: "MSI PRO B760M-E DDR4 Motherboard",
      socket: "LGA1700",
      ddr: "DDR4",
      vrm: 2,
      price: 9500,
      est: true,
      specs: "LGA1700 • DDR4 • Better VRM",
      buyUrl: "https://amzn.in/d/099gTvnb"
    },
    {
      id: "b760m-d5",
      name: "MSI PRO B760M-A WiFi DDR5 Motherboard",
      socket: "LGA1700",
      ddr: "DDR5",
      vrm: 3,
      price: 17999,
      est: true,
      specs: "LGA1700 • DDR5 • High-end VRM",
      buyUrl: "https://amzn.in/d/0c5FlP4l"
    },

    // --- LGA1851 (Intel Core Ultra) ---
    {
      id: "b860m-d5",
      name: "MSI PRO B860M-A WiFi DDR5 Motherboard",
      socket: "LGA1851",
      ddr: "DDR5",
      vrm: 2,
      price: 16149,
      est: true,
      specs: "LGA1851 • DDR5 • Core Ultra Ready",
      buyUrl: "https://amzn.in/d/0cnLM1ne"
    },
    {
      id: "z890-d5",
      name: "MSI MAG Z890 Tomahawk WiFi DDR5 Motherboard",
      socket: "LGA1851",
      ddr: "DDR5",
      vrm: 3,
      price: 35799,
      est: true,
      specs: "LGA1851 • DDR5 • Flagship VRM & PCIe Gen5",
      buyUrl: "https://amzn.in/d/0h7ZJ598"
    },
    // --- LGA1851 (Intel Core Ultra) ---
    {
      id: "b860m-d5",
      name: "MSI PRO B860M-A WiFi DDR5 Motherboard",
      socket: "LGA1851",
      ddr: "DDR5",
      vrm: 2,
      price: 18500,
      est: true,
      specs: "LGA1851 • DDR5 • Core Ultra Ready",
      buyUrl: "https://amzn.in/d/0gvv4D6w"
    },

    // --- AM4 ---
    {
      id: "b450m",
      name: "Gigabyte B450M DS3H V2 Motherboard",
      socket: "AM4",
      ddr: "DDR4",
      vrm: 1,
      price: 6349,
      est: true,
      specs: "AM4 • DDR4 • Budget Friendly",
      buyUrl: "https://amzn.in/d/0fdUIIZB"
    },
    {
      id: "b550m",
      name: "MSI B550M PRO-VDH WiFi Motherboard",
      socket: "AM4",
      ddr: "DDR4",
      vrm: 2,
      price: 10745,
      est: true,
      specs: "AM4 • DDR4 • PCIe Gen4",
      buyUrl: "https://amzn.in/d/08q2gY6J"
    },

    // --- AM5 ---
    {
      id: "a620m",
      name: "MSI PRO A620M-E DDR5 Motherboard",
      socket: "AM5",
      ddr: "DDR5",
      vrm: 2,
      price: 8259,
      est: true,
      specs: "AM5 • DDR5 • Entry Board",
      buyUrl: "https://dl.flipkart.com/s/MHSsc9NNNN"
    },
    {
      id: "b650m",
      name: "MSI PRO B650M-A WiFi DDR5 Motherboard",
      socket: "AM5",
      ddr: "DDR5",
      vrm: 3,
      price: 11966,
      est: true,
      specs: "AM5 • DDR5 • PCIe Gen5 Ready",
      buyUrl: "https://amzn.in/d/08DfZy0U"
    },
    {
      id: "x670-d5",
      name: "MSI PRO X670-P WiFi DDR5 Motherboard",
      socket: "AM5",
      ddr: "DDR5",
      vrm: 3,
      price: 39999,
      est: true,
      specs: "AM5 • DDR5 • ATX Heavy VRM",
      buyUrl: "https://amzn.in/d/09oI6nqW"
    }
  ],

  rams: [
    {
      id: "d4-16",
      name: "Corsair Vengeance LPX 16GB (2x8GB) DDR4 3200MHz",
      ddr: "DDR4",
      gb: 16,
      price: 24537,
      est: true,
      specs: "Dual Channel • 3200MHz",
      buyUrl: "https://amzn.in/d/05FC7nEm"
    },
    {
      id: "d4-32",
      name: "Corsair Vengeance LPX 32GB (2x16GB) DDR4 3200MHz",
      ddr: "DDR4",
      gb: 32,
      price: 29999,
      est: true,
      specs: "Dual Channel • Editing Ready",
      buyUrl: "https://amzn.in/d/05ttYKJ1"
    },
    {
      id: "d5-16",
      name: "Crucial 16GB DDR5 5600MHz Desktop RAM",
      ddr: "DDR5",
      gb: 16,
      price: 30999,
      est: true,
      specs: "DDR5 High Speed",
      buyUrl: "https://amzn.in/d/0atwaViO"
    },
    {
      id: "d5-32",
      name: "Corsair Vengeance 32GB (2x16GB) DDR5 6000MHz",
      ddr: "DDR5",
      gb: 32,
      price: 56999,
      est: true,
      specs: "Dual Channel • 6000MHz",
      buyUrl: "https://amzn.in/d/0gwLQ05c"
    },
    {
      id: "d5-64",
      name: "Corsair Vengeance 64GB (2x32GB) DDR5 6000MHz",
      ddr: "DDR5",
      gb: 64,
      price: 167730,
      est: true,
      specs: "Heavy 4K Editing / AI",
      buyUrl: "https://amzn.in/d/0bP7yTD1"
    }
    {
      id: "d4-8",
      name: "Corsair Vengeance LPX 8GB (1x8GB) DDR4 3200MHz",
      ddr: "DDR4",
      gb: 8,
      price: 7540,
      est: true,
      specs: "Budget Single Stick • 3200MHz",
      buyUrl: "https://amzn.in/d/02ftrAn7"
    },
    {
      id: "d5-8",
      name: "Crucial 8GB DDR5 4800MHz Desktop RAM",
      ddr: "DDR5",
      gb: 8,
      price: 12999,
      est: true,
      specs: "Budget DDR5 • 4800MHz",
      buyUrl: "https://amzn.in/d/07JKUVC1"
    },
  ],

  ssds: [
    {
      id: "ssd-500",
      name: "Crucial P3 plus 500GB PCIe 4.0 NVMe M.2 SSD",
      gb: 500,
      price: 12980,
      est: true,
      specs: "Fast Boot & Apps",
      buyUrl: "https://www.amazon.in/s?k=Crucial+P3+500GB+NVMe+SSD"
    },
    {
      id: "ssd-1tb",
      name: "Kingston NV3 1TB M.2 2280 NVMe Gen4 SSD",
      gb: 1000,
      price: 17899,
      specs: "Up to 6000 MB/s Read • PCIe 4.0",
      buyUrl: "https://amzn.in/d/0hmlVlZq"
    },
    {
      id: "ssd-2tb",
      name: "Crucial P3 Plus 2TB PCIe 4.0 NVMe M.2 SSD",
      gb: 2000,
      price: 32499,
      specs: "Up to 5000 MB/s Read • PCIe 4.0",
      buyUrl: "https://amzn.in/d/04mQdLzn"
    }
  ],

  psus: [
    {
      id: "psu-450",
      name: "Cooler Master MWE 450 Bronze V2 PSU",
      watts: 450,
      price: 3200,
      est: true,
      specs: "Safe up to ~330W load",
      buyUrl: "https://www.amazon.in/s?k=Cooler+Master+MWE+450+Bronze+V2"
    },
    {
      id: "psu-550",
      name: "Cooler Master MWE 550 Bronze V2 PSU",
      watts: 550,
      price: 4200,
      est: true,
      specs: "Safe up to ~405W load",
      buyUrl: "https://www.amazon.in/s?k=Cooler+Master+MWE+550+Bronze+V2"
    },
    {
      id: "psu-650",
      name: "Cooler Master MWE 650 Bronze V2 PSU",
      watts: 650,
      price: 5400,
      est: true,
      specs: "Safe up to ~480W load",
      buyUrl: "https://www.amazon.in/s?k=Cooler+Master+MWE+650+Bronze+V2"
    },
    {
      id: "psu-750",
      name: "MSI MAG A750GL PCIE5 750W 80+ Gold PSU",
      watts: 750,
      price: 8200,
      est: true,
      specs: "Gold Efficiency • ATX 3.0",
      buyUrl: "https://www.amazon.in/s?k=MSI+MAG+A750GL+750W+Gold"
    },
    {
      id: "psu-850",
      name: "MSI MAG A850GL PCIE5 850W 80+ Gold PSU",
      watts: 850,
      price: 11200,
      est: true,
      specs: "Gold Efficiency • ATX 3.0",
      buyUrl: "https://www.amazon.in/s?k=MSI+MAG+A850GL+850W+Gold"
    },
    {
      id: "psu-1000",
      name: "Corsair RM1000e 1000W 80+ Gold Fully Modular PSU",
      watts: 1000,
      price: 16500,
      est: true,
      specs: "Gold Efficiency • ATX 3.0 • High-End GPU Ready",
      buyUrl: "https://www.amazon.in/s?k=Corsair+RM1000e+1000W+Gold+PSU"
    }
  ],

  coolers: [
    {
      id: "cool-stock",
      name: "Included Stock Air Cooler",
      maxTdp: 88,
      price: 0,
      specs: "In the CPU box"
    },
    {
      id: "cool-air",
      name: "DeepCool AG400 120mm Tower Air Cooler",
      maxTdp: 150,
      price: 2200,
      est: true,
      specs: "Quiet 120mm Cooling",
      buyUrl: "https://www.amazon.in/s?k=DeepCool+AG400+CPU+cooler"
    },
    {
      id: "cool-ak620",
      name: "DeepCool AK620 Dual-Tower Cooler",
      maxTdp: 260,
      price: 5192,
      specs: "Heavy Load Dual Tower",
      buyUrl: "https://www.amazon.in/s?k=DeepCool+AK620+CPU+cooler"
    }
  ],

  cabinets: [
    {
      id: "cab-budget",
      name: "Ant Esports ICE-112 Mid-Tower Mesh Cabinet",
      price: 3200,
      est: true,
      specs: "Good Airflow • Tempered Glass",
      buyUrl: "https://www.amazon.in/s?k=Ant+Esports+ICE+112+Cabinet"
    },
    {
      id: "cab-lancool",
      name: "Lian Li Lancool 216 RGB Mesh Cabinet",
      price: 9390,
      specs: "2x 160mm Front Fans • High Airflow",
      buyUrl: "https://www.amazon.in/s?k=Lian+Li+Lancool+216+RGB+Cabinet"
    }
  ]
};
