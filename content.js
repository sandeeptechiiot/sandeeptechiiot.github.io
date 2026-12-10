// All portfolio content lives here. Edit text/links in this file; images live in assets/img/.
// To add an item, copy an existing { ... } block, paste it, and change the values.
// Keep entries short: the full details belong in the résumé (assets/resume.pdf).
const SITE = {
  name: "Sandeep Kodam",
  role: "Senior Edge AI Engineer · SandLogic Technologies, Bangalore",
  photo: "assets/img/profile.webp",
  about: [
    "I am a Senior Edge AI Engineer at SandLogic Technologies, Bangalore, where I bring small language models and speech models up on SandLogic’s in-house edge AI accelerator. Before that I spent two and a half years at Rakuten Mobile, Tokyo, building AI tools for 4G/5G network planning.",
    "My work sits where machine learning meets constrained hardware: quantization down to 1-bit, FPGA and embedded deployment, federated learning, and low-noise CMOS image sensors, the topic of my M.Tech at IIT Jodhpur, where I graduated as department topper with the Institute Silver Medal. Outside work I build agentic AI systems and compete in hackathons."
  ],
  interests: ["Edge AI & model compression", "On-device LLMs", "Hardware-aware ML (FPGA, accelerators)", "Federated learning", "CMOS image sensors", "IoT & wireless networks"],
  resume: "assets/resume.pdf",
  updated: "December 2026",
  links: {
    email: "mailto:sandeep.kodam99@gmail.com",
    scholar: "https://scholar.google.com/citations?hl=en&user=tuYiic4AAAAJ",
    github: "https://github.com/sandeeptechiiot",
    linkedin: "https://www.linkedin.com/in/sandeep-kodam-0ab93a16b",
    tensortonic: "https://www.tensortonic.com/profile/techiisand"
  },
  highlights: [
    { big: "1st in Asia", small: "4th globally · Hugging Face LeRobot Hackathon 2025" },
    { big: "Silver Medal", small: "Department topper · IIT Jodhpur" },
    { big: "Patent filed", small: "4G Geo-Concentration Plan · Rakuten Mobile" },
    { big: "IEEE TIM", small: "2026 journal paper · CMOS image sensors" }
  ],

  // Newest first. Keep to the last ~2 years.
  news: [
    { date: "Sep 2026", text: "Joined SandLogic Technologies as a Senior Edge AI Engineer." },
    { date: "2026", text: "Paper on vertical fixed pattern noise in CMOS image sensors published in IEEE Transactions on Instrumentation and Measurement.", link: "https://doi.org/10.1109/TIM.2026.3709511" },
    { date: "Nov 2025", text: "Attended and contributed to the Edge AI Foundation conference in Taipei." },
    { date: "2025", text: "Received the R-Star Employee award in Rakuten Mobile’s RAN division (Q3 2025)." },
    { date: "2025", text: "3rd place at the AWS AI Agent Hackathon, Tokyo." },
    { date: "Jun 2025", text: "1st in Asia and 4th globally (3,000+ participants) at the Hugging Face LeRobot Worldwide Hackathon." },
    { date: "Mar 2025", text: "Attended NVIDIA GTC 2025 in San Jose." }
  ],

  // One summary line per role; up to two short highlights for main jobs. Details are in the résumé.
  work: [
    { img: "i10", org: "SandLogic Technologies", title: "Senior Edge AI Engineer", date: "Sep 2026 – Present", place: "Bangalore, India",
      summary: "Bringing small language and speech models up on ExSLerate V2, SandLogic’s in-house edge AI accelerator: C-model validation, quantized inference pipelines and FPGA deployment.",
      points: ["Profiled 36 small language models from 11 families on the accelerator’s C-model and collected the results in an interactive dispatch playbook.",
               "Building battery-aware adaptive quantization (TorchAO, ExecuTorch) and speech-to-speech support (Moonshine, Kokoro)."] },
    { img: "i08", org: "Rakuten Mobile", title: "Software Engineer", date: "Mar 2024 – Aug 2026", place: "Tokyo, Japan",
      summary: "AI for 4G/5G network planning in the Radio Access Network division (RF Planning and Strategy).",
      points: ["Constrained K-Means geo-concentration plan: 30% fewer vCUs, 15% more 4G traffic, ¥30M saved a year (patent filed).",
               "RAG agents, LLM fine-tuning and an NVIDIA Aerial Omniverse digital twin for network operations."] }
  ],
  internships: [
    { org: "SandLogic Technologies", title: "Edge AI Intern", date: "Aug 2023 – Jan 2024", summary: "Post-training quantization with TensorRT, AIMET and OpenVINO; 96% accuracy at 10 ms on a Raspberry Pi 3B+.", cert: "https://drive.google.com/file/d/1haB8EMkttIVjSNlcsTJhQaMVSHb0J-D0/view?usp=drive_link" },
    { org: "AutoSky Aerospace", title: "System Design Intern", date: "May 2023 – Feb 2024", summary: "RGB-IR fusion with YOLOv10 for runway debris detection (92% mAP) and mesh communication for drone swarms.", cert: "https://docs.google.com/document/d/1efh1Vqj9SDpwPQmM1S9W9vbqt5qDMC3vN-h0odiCDnU/edit?usp=sharing", certLabel: "Details" },
    { org: "Chegg", title: "Subject Matter Expert (part-time)", date: "Feb 2022 – Feb 2024", summary: "Solved electronics and mathematics questions for students." },
    { org: "CEERI Pilani", title: "Project Intern", date: "Dec 2021", summary: "Designed and fabricated a MEMS pressure sensor (1–10 bar, 4.8 mV/bar).", cert: "https://drive.google.com/file/d/1qmKiQfritVE6nWUNLzN65y4nFidP8ncY/view?usp=sharing" },
    { org: "IIIT Allahabad", title: "Research Intern", date: "Nov 2020 – Jan 2021", summary: "Design and analysis of a telescopic op-amp.", cert: "https://drive.google.com/file/d/1teY3S2NVnPU8q3CUnsEf5r9DiGKvFjXH/view?usp=sharing" },
    { org: "Path Creators", title: "Robotics Intern", date: "Nov 2018 – Dec 2018", summary: "Built path-following and wall-climbing robots with Arduino." }
  ],
  education: [
    { img: "i06", org: "Indian Institute of Technology (IIT) Jodhpur", title: "M.Tech, Sensors & IoT (Electrical Engineering)", date: "2021 – 2023",
      summary: "CGPA 9.31/10 · Department Topper · Institute Silver Medal. Thesis: AI-Driven Low-Noise CMOS Image Sensor." },
    { img: "i07", org: "Mahatma Gandhi Institute of Technology, Hyderabad", title: "B.Tech, Electronics and Communication Engineering", date: "2017 – 2021",
      summary: "CGPA 7.92/10. Thesis: CNC-based Braille printing machine." }
  ],

  // status: "published" | "review" | "prep" | "thesis". Your name is bolded automatically.
  papers: [
    { status: "published", img: "i18", title: "An Intelligent System Mitigating Vertical Fixed Pattern Noise in CMOS Image Sensors", authors: "Wilfred Kisku, Sandeep Kodam, Amandeep Kaur", venue: "IEEE Transactions on Instrumentation and Measurement", tag: "IEEE TIM", year: "2026", links: { DOI: "https://doi.org/10.1109/TIM.2026.3709511", "Project page": "https://sites.google.com/view/sandeep-journal-tim?usp=sharing" } },
    { status: "published", img: "i16", title: "On Edge FPN Reduction in CMOS Image Sensor Using CNN with Attention Mechanism", authors: "Sandeep Kodam, Wilfred Kisku, Amandeep Kaur, Deepak Mishra", venue: "19th IEEE Asia Pacific Conference on Circuits and Systems (APCCAS)", tag: "APCCAS", year: "2023", links: { DOI: "https://doi.org/10.1109/APCCAS60141.2023.00072", Poster: "https://drive.google.com/file/d/1N-9PWHitBtKqY83KNN6p_V9HX7IYuM23/view", Certificate: "https://drive.google.com/file/d/1Bi7CKJ1H2I5pW_cjNFST4l8apNREF6OF/view?usp=sharing" } },
    { status: "published", img: "i17", title: "A Review on Smart Wearable Devices for Soldier Safety During Battlefield Using WSN Technology", authors: "Sandeep Kodam, Nadimpally Bharathgoud, Balaji Ramachandran", venue: "Materials Today: Proceedings", tag: "Elsevier", year: "2020", links: { DOI: "https://doi.org/10.1016/j.matpr.2020.08.191" } },
    { status: "review", img: "i19", title: "A CMOS Image Sensor Using Edge Intelligence for Programmable Readout in Always-On Camera Applications", authors: "Sandeep Kodam, Wilfred Kisku, Amandeep Kaur, Deepak Mishra", venue: "IEEE Sensors Letters (under review)", tag: "Under review", links: { PDF: "https://drive.google.com/file/d/1Iht8CHLGYmjKrSGnarYkdENiGR42sGvX/view" } },
    { status: "prep", img: "i20", title: "Decentralised Convergent Federated Learning on Edge AI: A Review", authors: "Eiman Kanjo, Sandeep Kodam", venue: "In preparation for IEEE Wireless Communications Letters", tag: "In preparation", links: { "Project page": "https://sites.google.com/view/sandeep-dfl?usp=sharing" } },
    { status: "thesis", img: "i21", title: "AI-Driven Low-Noise CMOS Image Sensor", authors: "Sandeep Kodam", venue: "M.Tech thesis, IIT Jodhpur", tag: "Thesis", year: "2023", links: { PDF: "https://drive.google.com/file/d/1JPN47JXyM3XnuMObXrz35u9LiIQnr0is/view?usp=drive_link" } }
  ],
  talks: [
    { date: "Nov 2025", text: "Edge AI Foundation conference, Taipei: attendee and contributor (1-bit quantization, federated edge learning, AI compilers)", link: "https://credsverse.com/credentials/5c2563ae-419a-4e87-805b-596dc1b7d506", label: "Certificate" },
    { date: "Mar 2025", text: "NVIDIA GTC 2025, San Jose: workshops on AI agents and enterprise RAG" },
    { date: "2023", text: "IEEE APCCAS 2023: presented “On Edge FPN Reduction in CMOS Image Sensor Using CNN with Attention Mechanism”", link: "https://drive.google.com/file/d/1Bi7CKJ1H2I5pW_cjNFST4l8apNREF6OF/view?usp=sharing", label: "Certificate" },
    { date: "2019", text: "The Things Conference India: IoT and LoRaWAN workshops", link: "https://drive.google.com/file/d/1Jx1ort4AhoNbsqC4txz0WvVP3_dBiYZk/view?usp=sharing", label: "Certificate" }
  ],

  // cat: genai | edge | iot. featured: true shows it in the default "Selected" tab. img is optional.
  projects: [
    { featured: true, cat: "edge", title: "1-bit LLM Inference Benchmarking on Jetson Orin Nano", tags: "llama.cpp · CUDA · Python · tegrastats", desc: "Benchmarked PrismML’s 1-bit Bonsai-1.7B on a Jetson Orin Nano Super across 240 requests, reading real GPU power through tegrastats: 25.9 tok/s and 19.8 tok/J at 25 W, under 60 °C.", link: "https://github.com/sandeeptechiiot/bonsai_benchmarking", label: "Code" },
    { featured: true, cat: "edge", img: "g28", title: "LeRobot for Electrical Wiring Automation", tags: "Diffusion Policy · VLA Models · Object Detection", desc: "Trained a diffusion policy on 50 teleoperated demonstrations of wire picking and battery connection: 82% on pickup, 76% on placement. 1st in Asia, 4th globally at the Hugging Face LeRobot Worldwide Hackathon 2025.", link: "https://github.com/ronantakizawa/circuitrobot", label: "Code" },
    { featured: true, cat: "edge", img: "i35", title: "AI-Driven Low-Noise CMOS Image Sensor (M.Tech thesis)", tags: "hls4ml · FPGA · BNN · Edge AI", desc: "FPNrNet, an attention-based denoiser for fixed pattern noise (40.6 dB PSNR), with a ZCU-104 FPGA accelerator and a 1-bit BNN version running at 10 ms per frame on a Raspberry Pi 3B+.", link: "https://drive.google.com/file/d/1JPN47JXyM3XnuMObXrz35u9LiIQnr0is/view?usp=drive_link", label: "Thesis" },
    { featured: true, cat: "edge", title: "Distributed Federated Learning Benchmarking on CIFAR-10", tags: "NVFlare · PyTorch", desc: "Compared FedAvg, FedProx and Scaffold on non-IID CIFAR-10 splits across two RTX 3060 clients; global accuracy rose from 67% to a peak of 92% over 20 rounds.", link: "https://github.com/sandeeptechiiot/nvflare-cifar10-fl", label: "Code" },
    { featured: true, cat: "genai", img: "i28", title: "AI Counselor: Offline Psychological Counselling LLM", tags: "PEFT · SFT · QLoRA", desc: "Fine-tuned Liquid AI LFM 1.2B and 2.6B on the KokoroChat dataset with Leap-Finetune on an H100, improving BLEU by up to 54.4% for private, fully offline use on phones.", link: "https://huggingface.co/Techiiot/lfm_complete_2b/tree/main", label: "Model" },
    { featured: true, cat: "genai", img: "i26", title: "Dual-Agent Q&A System", tags: "PEFT · SFT · GRPO · LoRA", desc: "Fine-tuned Qwen2.5-70B (question agent) and DeepSeek-R1-Distill-Qwen-32B (answer agent) on AMD MI300X GPUs: 80% question generation accuracy and 70% answer correctness.", link: "https://huggingface.co/Techiiot/amdhack_questionagent_lora_70Bqwen", label: "Model" },
    { cat: "iot", title: "AI Wearable Pendant", tags: "Embedded Systems · Firmware · STT · RAG · BLE", desc: "Open-source OMI firmware on a Seeed XIAO nRF52840 Sense board: a low-cost pendant that captures conversations over BLE, transcribes them live, summarises them and answers questions over past transcripts." },
    { cat: "edge", img: "i34", title: "On-Edge Stray Animal Classification on Highways", tags: "TFLite · INT8 · Raspberry Pi · IoT", desc: "MobileNet-SSD animal detector quantized to INT8 with TensorFlow Lite, running on a Raspberry Pi 3B+ at 96% accuracy and 60 FPS.", link: "https://github.com/sandeeptechiiot/on-edge-strayanimal-classfication", label: "Code" },
    { cat: "edge", img: "i36", title: "Neural Network Optimisation Toolkit", tags: "TensorRT · AIMET · OpenVINO", desc: "Quantization, pruning, layer fusion and knowledge distillation for image classifiers, with custom calibration caches for better float32→int8 post-training quantization on edge devices.", link: "https://drive.google.com/file/d/1kwoddoapk0S3fbD5xH32e83EvvEeapgy/view?usp=sharing", label: "Report" },
    { cat: "edge", img: "i37", title: "Vision Systems for Drones", tags: "YOLOv10 · RGB-IR fusion · Intel RealSense", desc: "Runway debris (FOD) detection and tracking from drones, fusing RGB and thermal images for day and night use, with a ground-station pipeline that stitches drone-swarm video into one panorama.", link: "https://docs.google.com/document/d/1efh1Vqj9SDpwPQmM1S9W9vbqt5qDMC3vN-h0odiCDnU/edit?usp=sharing", label: "Details" },
    { cat: "genai", img: "i27", title: "Personal AI Assistant", tags: "LiveKit · MCP", desc: "Voice assistant that manages Google Calendar, tasks, email, weather and web search, and makes proactive suggestions.", link: "https://github.com/sandeeptechiiot/voice-hackathon-livekit", label: "Code" },
    { cat: "genai", img: "i29", title: "Multi-Agent Brand Monitoring System", tags: "CrewAI · AWS Bedrock", desc: "Agents that track brand mentions, analyse sentiment and write market feedback reports from social media and web sources.", link: "https://github.com/sandeeptechiiot/AWSbedrock_SNS_agent", label: "Code" },
    { cat: "genai", img: "i30", title: "E-commerce Product Assistant", tags: "RAG · Vector DB", desc: "Scrapes product data from any online store into a vector database and answers shoppers’ questions in real time.", link: "https://github.com/sandeeptechiiot/ecomm-prod-assistant", label: "Code" },
    { cat: "genai", img: "i31", title: "Document Analysis Chatbot", tags: "LangChain · DeepEval", desc: "RAG chatbot for document analysis and multi-format file comparison, with the pipeline tuned using DeepEval.", link: "https://github.com/sandeeptechiiot/document_analysis_agent", label: "Code" },
    { cat: "genai", img: "i32", title: "DSA Code Generation & Execution Agent", tags: "AutoGen · Docker", desc: "Generates Python code from natural-language questions and runs it safely in a Docker sandbox.", link: "https://github.com/sandeeptechiiot/DSA_solver_autogen", label: "Code" },
    { cat: "genai", img: "i33", title: "Resume Evaluation ATS Agent", tags: "RAG", desc: "Scores résumés against job descriptions with section-by-section feedback and suggestions.", link: "https://github.com/sandeeptechiiot/Resume_ats_agent", label: "Code" },
    { cat: "iot", img: "i40", title: "Smart Traffic Management via VANET", tags: "OpenCV · MANET · NS-3 · SUMO", desc: "V2V and V2I communication over a Zigbee mesh on RC cars (95% packet delivery) with ultrasonic collision avoidance, validated in NS-3 and SUMO across 20+ vehicles.", link: "https://drive.google.com/file/d/1RtOxk2jFa5YQHXV8JcRZrKonOYKkvrLf/view?usp=drive_link", label: "Report" },
    { cat: "iot", img: "i41", title: "Swarm Drone Communication for Collision Avoidance", tags: "Zigbee · LPWAN · Jetson · RTSP", desc: "Mesh network for drone-to-drone and drone-to-ground links sharing speed and position in real time, with RTSP video to ground stations over 5 km." },
    { cat: "iot", img: "i38", title: "Smart Strap for Soldier Safety", tags: "Zigbee · Wearables", desc: "Wearable that monitors heart rate and temperature, detects falls and sends SOS alerts to nearby soldiers and the base station.", link: "https://drive.google.com/file/d/17caFeDFkq-_knhanc2tQm4kpQCfWSJcF/view?usp=sharing", label: "Report" },
    { cat: "iot", img: "i39", title: "CNC-Based Braille Printing Machine (B.Tech thesis)", tags: "Arduino · Stepper motors", desc: "Low-cost, portable printer that embosses Braille from English text.", link: "https://drive.google.com/file/d/1147pjKQ85SJj9XrCgkYvCzZ3ptILjZ1H/view?usp=sharing", label: "Report" }
  ],

  skills: [
    { group: "Edge AI & Quantization", items: "Post-training quantization, 1-bit/BNN, TorchAO, ExecuTorch, TensorRT, AIMET, OpenVINO, TFLite, llama.cpp, hls4ml, TTFT/TPS/ITL and power benchmarking" },
    { group: "Runtime & Hardware", items: "C-model validation, FPGA deployment flow, Jetson, Raspberry Pi, nRF52840, accelerator datapath analysis" },
    { group: "Languages & Libraries", items: "Python, C++, PyTorch, TensorFlow, LangChain, LangGraph, AutoGen, NVFLARE, Pandas, Scikit-learn, Polars" },
    { group: "Tools & Platforms", items: "AWS, Azure, Docker, Git, MLflow, vLLM, NVIDIA (NeMo, NIM, Aerial Omniverse Digital Twin), Claude Code, Codex" }
  ],

  // Newest first.
  awards: [
    { year: "2025", img: "i44", text: "1st in Asia, 4th globally among 3,000+ participants from 44 countries, Hugging Face LeRobot Worldwide Hackathon", cert: "https://drive.google.com/file/d/1w0jDeokJFWyGV1hK0DXA6jmQGz9wi-cB/view?usp=drive_link" },
    { year: "2025", img: "i43", text: "R-Star Employee award, Radio Access Network division, Rakuten Mobile (Q3 2025)", cert: "https://drive.google.com/file/d/1SfRyeJwuTvZERCU34uHR_ooA8BwNRRtI/view?usp=drive_link" },
    { year: "2025", img: "i45", text: "3rd place, AWS AI Agent Hackathon, Tokyo" },
    { year: "2024", img: "i47", text: "Finalist, Meharbaba Air Force Competition – II (Indian Air Force) with AutoSky Aerospace; USD 200,000 in development funding", cert: "https://drive.google.com/file/d/1HO3FCxONLhavexSfGxkS22VlBKDQt2-j/view?usp=sharing" },
    { year: "2023", img: "i42", text: "Department Topper and Institute Silver Medal, Electrical Engineering, IIT Jodhpur", cert: "https://drive.google.com/file/d/1gQh22pbHOwBCphgaI3RvR71VgbgFEXqA/view?usp=drive_link" },
    { year: "2020", img: "i49", text: "1st place, Eureka National Level Ideathon 3.0, and 3rd place, Eureka Hackathon 3.0, Pune", cert: "https://drive.google.com/file/d/1pgzSUi0ZbNjloZQqlQ1cDWvTKlfPKH5S/view?usp=drive_link" },
    { year: "2020", img: "i46", text: "1st place, Smart India Internal Hackathon" },
    { year: "2020", img: "i48", text: "South Zone finalist, TATA Crucible Hackathon (200+ teams)", cert: "https://drive.google.com/file/d/197nGctkdpHTMCqBI4rU5lLI1xgaFdHwC/view?usp=sharing" },
    { year: "2020", img: "i50", text: "South Zone finalist, NASA International Space Apps Challenge", cert: "https://drive.google.com/file/d/1wk3ooxGc9dRYf4pxpyY-oU5r7TRQtIOY/view?usp=drive_link" },
    { year: "2020", img: "i51", text: "Quarter-finalist, Swadeshi Microprocessor Challenge", cert: "https://drive.google.com/file/d/1vmHtfzZvG43qfJO7OFi7yGe0NpMSYx3c/view?usp=sharing" },
    { year: "2019", img: "i52", text: "Semi-finalist, India Innovation Challenge Design Contest (IICDC), Texas Instruments and DST", cert: "https://drive.google.com/file/d/1O5ME2qARjd9ED49zpQuRGgv0_soQ6Ba7/view?usp=sharing" }
  ],

  certifications: [
    { text: "NVIDIA-Certified Associate: Generative AI LLMs", issuer: "NVIDIA", link: "https://www.credly.com/badges/5470192e-c8e9-4a84-a11f-0e4fd98e4e22/linked_in_profile" },
    { text: "Optimize TensorFlow Models for Deployment with TensorRT", issuer: "Coursera", link: "https://www.coursera.org/account/accomplishments/verify/L9PK4FCGDJUE" },
    { text: "Supervised Machine Learning: Regression & Classification", issuer: "Coursera", link: "https://www.coursera.org/account/accomplishments/verify/GBVJCRY2MD5T" },
    { text: "Introduction to Embedded Machine Learning", issuer: "Edge Impulse · Coursera", link: "https://www.coursera.org/account/accomplishments/verify/ZV5WTVQCBG7A" },
    { text: "Introduction to Internet of Things", issuer: "Certificate", link: "https://drive.google.com/file/d/1uXzWPPjVIKaOjUMbg_ULxJbY1xT37tze/view?usp=sharing" },
    { text: "Accelerators for Deep Learning", issuer: "CloudxLab", link: "https://drive.google.com/file/d/1ygoHoRP8grod6tdOn304_ZkAQBE27dpE/view" }
  ],

  // Activities: workshops, communities, hackathon tiles.
  workshops: [
    { text: "Defence Tech Summit, IIT Madras (2020)", link: "https://drive.google.com/file/d/1ZxLZ1bZZ_bshWAZYvL_cOgDWkJYxwsvA/view?usp=sharing" },
    { text: "Phase-Locked Loop design on Google-SkyWater 130 nm, VLSI System Design (2020)", link: "https://drive.google.com/file/d/1ofKfDXE7i_UtRP7td0EkRQGWNlx2amC0/view?usp=sharing" },
    { text: "“VLSI Revisited: From Analog to Digital”, 4-week workshop, IIIT Delhi (2020)", link: "https://drive.google.com/file/d/1G_-8DJnC6yhTgBJcTf2VRqjs1SNBzKsB/view?usp=sharing" },
    { text: "FPGA-based embedded systems with Swadeshi microprocessors, NIELIT Calicut (2020)", link: "https://drive.google.com/file/d/1_UnC3-9pRp4QnDAdPEZO1GAoVr0ehXcF/view?usp=sharing" },
    { text: "ReAP@CVEST-2020, Center for VLSI and Embedded System Technologies, IIIT Hyderabad", link: "https://drive.google.com/file/d/11iAmMrcNMiR-9q5nawO61WXU-cO-sJ46/view?usp=sharing" },
    { text: "“Advanced VLSI Design, Verification and Testing”, 5-day training, Applyvolt (2020)", link: "https://drive.google.com/file/d/1HNnGUW2weWUvgavsZlhY9WZzbTQT2CFO/view?usp=sharing" }
  ],
  communities: [
    { img: "i69", text: "Active member of the Tokyo AI Community, attending talks, workshops and networking events on emerging AI trends." },
    { img: "i68", text: "Member of the Rotaract Club at IIT Jodhpur, organising and taking part in community service activities." },
    { img: "i67", text: "Member of E-Cell MGIT, organising entrepreneurial activities and guiding students from ideation to product development." },
    { img: "i66", text: "Member of Swecha, part of the Free Software Movement of India (FSMI)." }
  ],
  // hackathon tiles, newest first
  hackathonTiles: [
    { img: "i63", text: "Winner · LeRobot Worldwide Hackathon 2025" },
    { img: "i64", text: "3rd place · AWS AI Agent Hackathon 2025" },
    { img: "i65", text: "Participant · Liquid AI Hackathon 2025" },
    { img: "i62", text: "Finalist · MBC 2023–24" },
    { img: "i61", text: "Shortlisted · L&T Techgium 2021" },
    { img: "i57", text: "Winner · Eureka Hackathon & Ideathon 2020" },
    { img: "i59", text: "Finalist · TATA Crucible 2020" },
    { img: "i58", text: "Finalist · NASA Space Apps 2020" },
    { img: "i60", text: "Quarter-finalist · Swadeshi Microprocessor Challenge 2020" },
    { img: "i56", text: "Contestant · Symbiot 2020" },
    { img: "i54", text: "Semi-finalist · IICDC 2019" },
    { img: "i53", text: "Shortlisted · SIH 2019" },
    { img: "i55", text: "Participant · Challenge ACI 48-hr hackathon 2019" }
  ],

  videos: [
    { embed: "https://www.youtube-nocookie.com/embed/jZFsmWCM71c", text: "Featured on national television channel HMTV’s programme ‘Yuva Keratalu’ for contributions to science and technology." },
    { embed: "https://drive.google.com/file/d/13pXTY4T3ZPwkeDV8C9d2D1uul8QkmReo/preview", text: "Electrical wiring robot demo, Hugging Face LeRobot Worldwide Hackathon." },
    { embed: "https://drive.google.com/file/d/1NvICraTDXMKs2eeczui0zqGdGhzvodyr/preview", text: "Live RTSP video from drone to ground station." },
    { embed: "https://drive.google.com/file/d/1QXB3xffnASXUTaCDd4JvctovL0jnTQs4/preview", text: "Runway debris (FOD) detection with a swarm of drones." }
  ],
  // photo gallery: files assets/img/g01.webp … g34.webp. The first 8 show by default.
  photos: Array.from({ length: 34 }, (_, i) => "g" + String(i + 1).padStart(2, "0"))
};
