// All portfolio content lives here. Edit text/links in this file; images live in assets/img/.
// To add an item, copy an existing { ... } block, paste it, and change the values.
const SITE = {
  name: "Sandeep Kodam",
  role: "Senior Edge AI Engineer · SandLogic Technologies, Bangalore",
  tagline: "Edge AI · Quantization · On-device LLMs · IoT",
  photo: "assets/img/profile.webp",
  about: [
    "I am Sandeep Kodam, a Senior Edge AI Engineer at SandLogic Technologies, Bangalore, where I bring small language models and speech models up on SandLogic’s in-house edge AI accelerator. Before that I spent two and a half years as a Software Engineer at Rakuten Mobile, Tokyo, building AI for 4G/5G network planning. My strong interest in IoT and communications inspired me to pursue a Master’s degree in Sensors and IoT from IIT Jodhpur (2021–2023), and I have since worked extensively in Edge AI, decentralized machine learning and Agentic AI.",
    "Beyond academia, I have actively participated in numerous national and international hackathons, presented my research at leading conferences, and organized workshops on IoT. I also collaborate with startups, advising them on integrating the latest technologies into their products. Explore my work and join me in this journey of innovation."
  ],
  resume: "assets/resume.pdf",
  links: {
    email: "mailto:sandeep.kodam99@gmail.com",
    linkedin: "https://www.linkedin.com/in/sandeep-kodam-0ab93a16b",
    github: "https://github.com/sandeeptechiiot",
    scholar: "https://scholar.google.com/citations?hl=en&user=tuYiic4AAAAJ",
    tensortonic: "https://www.tensortonic.com/profile/techiisand"
  },
  highlights: [
    { big: "1st in Asia", small: "4th globally · Hugging Face LeRobot Hackathon 2025" },
    { big: "Silver Medal", small: "Department topper · IIT Jodhpur" },
    { big: "Patent filed", small: "4G Geo-Concentration Plan · Rakuten Mobile" },
    { big: "IEEE TIM", small: "2026 journal paper · CMOS image sensors" }
  ],

  education: [
    { img: "i06", title: "M.Tech · Sensors & IoT, Electrical Engineering", org: "Indian Institute of Technology (IIT) Jodhpur", desc: "CGPA 9.31/10 · Department Topper · Institute Silver Medal", date: "Aug 2021 – May 2023", place: "Jodhpur, India" },
    { img: "i07", title: "B.Tech · Electronics and Communication Engineering", org: "Mahatma Gandhi Institute of Technology", desc: "CGPA 7.92/10", date: "Aug 2017 – May 2021", place: "Hyderabad, India" }
  ],
  // points: bullet list shown under the job
  work: [
    { img: "i10", title: "Senior Edge AI Engineer · SandLogic Technologies", date: "Sep 2026 – Present", place: "Bangalore, India", points: [
      "Ran 36 small language models from 11 families (Llama, Qwen, DeepSeek, LFM2 and others) through the C-model of ExSLerate V2, SandLogic’s in-house edge AI accelerator, to find which on-chip datapaths each model needs and how many dispatches it takes; collected the results in an interactive dispatch playbook, including a GQA vs. multi-head attention analysis.",
      "Found and reported C-model bugs in the prefill and decode stages and worked with the runtime and compiler teams to trace datapath and integration issues; now building an end-to-end C-model → runtime → FPGA flow so new model configurations can be tested and deployed quickly.",
      "Building quantized inference pipelines for text and speech models with TorchAO and ExecuTorch, benchmarking time to first token, tokens per second and inter-token latency on FPGA and embedded targets.",
      "Developing a battery-aware adaptive quantization framework that switches model bit-width and compute kernels at runtime based on battery level and compute availability.",
      "Extending the accelerator to speech-to-speech models with a cascade architecture, mapping the layers of Moonshine (speech-to-text) and Kokoro (text-to-speech) to the chip’s compute units or the host CPU."
    ] },
    { img: "i08", title: "Software Engineer · Rakuten Mobile Inc", org: "Radio Access Network Division · RF Planning and Strategy Department", date: "Mar 2024 – Aug 2026", place: "Tokyo, Japan", points: [
      "Optimized the 4G Geo-Concentration Plan with constrained K-Means, cutting vCU count by 30%, raising 4G traffic by 15% and saving 30M JPY a year in operating cost (patent filed).",
      "Built a digital twin on NVIDIA Aerial Omniverse to validate 5G/4G network planning and optimization changes before they reach live hardware.",
      "Fine-tuned Qwen-7B on drive test logs and cell-level network parameters to diagnose 5G throughput degradation automatically, for the Zindi AI Telecom troubleshooting challenge.",
      "Built RAG agents for 4G KPI extraction and NB-IoT parameter auditing, covering 700+ network parameters and saving 20 hours of manual work a week.",
      "Built an OCR tool on LLaMA 3.2-Vision that reads speed test results from phone images, saving 6 hours a week.",
      "Trained an LSTM for cell-level traffic and PRB forecasting (90% accuracy), built a roaming On/Off recommender for KDDI, and wrote an automatic boundary design tool on OpenStreetMap data that saves 25 hours a week."
    ] }
  ],
  internships: [
    { img: "i10", title: "Edge AI Intern · SandLogic Technologies", desc: "Quantized pretrained networks with post-training quantization in TensorRT, AIMET and OpenVINO; the detection pipeline kept 96% accuracy at 10 ms inference latency on a Raspberry Pi 3B+.", date: "Aug 2023 – Jan 2024", place: "Bangalore, India", cert: "https://drive.google.com/file/d/1haB8EMkttIVjSNlcsTJhQaMVSHb0J-D0/view?usp=drive_link" },
    { img: "i09", title: "System Design Intern · AutoSky Aerospace", desc: "Built an early fusion method for RGB-IR images and fine-tuned YOLOv10 for foreign object detection, reaching 92% mAP in daylight and at night. Added real-time RTSP image stitching for panoramic streaming up to 5 km, and a Zigbee mesh protocol for drone swarms to share position and velocity for collision avoidance.", date: "May 2023 – Feb 2024", place: "Bangalore, India", cert: "https://docs.google.com/document/d/1efh1Vqj9SDpwPQmM1S9W9vbqt5qDMC3vN-h0odiCDnU/edit?usp=sharing", certLabel: "Details" },
    { img: "i12", title: "Chegg", desc: "Electronics and Maths Subject Solving Expert.", date: "Feb 2022 – Feb 2024" },
    { img: "i13", title: "Project Intern · CEERI Pilani", desc: "Designed and fabricated a MEMS pressure sensor with a linear response over 1–10 bar and 4.8 mV/bar sensitivity.", date: "Dec 2021", place: "Rajasthan, India", cert: "https://drive.google.com/file/d/1qmKiQfritVE6nWUNLzN65y4nFidP8ncY/view?usp=sharing" },
    { img: "i14", title: "IIIT Allahabad", desc: "Design and analysis of a telescopic op-amp.", date: "Nov 2020 – Jan 2021", place: "Allahabad, India", cert: "https://drive.google.com/file/d/1teY3S2NVnPU8q3CUnsEf5r9DiGKvFjXH/view?usp=sharing" },
    { img: "i15", title: "Path Creators", desc: "Built a path-following robot and a wall-climbing robot using Arduino.", date: "Nov 2018 – Dec 2018", place: "Hyderabad, India" }
  ],

  papers: [
    { img: "i16", title: "On Edge FPN Reduction in CMOS Image Sensor Using CNN with Attention Mechanism", authors: "Sandeep Kodam, Wilfred Kisku, Amandeep Kaur, Deepak Mishra", venue: "IEEE APCCAS 2023", link: "https://doi.org/10.1109/APCCAS60141.2023.00072" },
    { img: "i17", title: "A review on smart wearable devices for soldier safety during battlefield using WSN technology", authors: "Sandeep Kodam, Nadimpally Bharathgoud, Balaji Ramachandran", venue: "Materials Today: Proceedings 2020", link: "https://doi.org/10.1016/j.matpr.2020.08.191" },
    { img: "i18", title: "An Intelligent System Mitigating Vertical Fixed Pattern Noise in CMOS Image Sensors", authors: "Wilfred Kisku, Sandeep Kodam, Amandeep Kaur", venue: "IEEE Transactions on Instrumentation and Measurement, 2026", link: "https://doi.org/10.1109/TIM.2026.3709511" },
    { img: "i19", title: "A CMOS Image Sensor Using Edge Intelligence for Programmable Readout in Always-On Camera Applications", authors: "Sandeep Kodam, Wilfred Kisku, Amandeep Kaur, Deepak Mishra", venue: "Under review · IEEE Sensors Letters", link: "https://drive.google.com/file/d/1Iht8CHLGYmjKrSGnarYkdENiGR42sGvX/view" },
    { img: "i20", title: "Decentralised Convergent Federated Learning on Edge AI: A Review", authors: "Eiman Kanjo, Sandeep Kodam", venue: "To be submitted · IEEE Wireless Communications Letters", link: "https://sites.google.com/view/sandeep-dfl?usp=sharing" },
    { img: "i21", title: "AI Driven Low Noise CMOS Image Sensor", authors: "Master’s thesis · Sandeep Kodam", venue: "IIT Jodhpur, 2023", link: "https://drive.google.com/file/d/1JPN47JXyM3XnuMObXrz35u9LiIQnr0is/view?usp=share_link" }
  ],
  conferences: [
    { img: "i22", title: "EDGE AI Taipei 2025", desc: "Attended and contributed to the Edge AI Conference 2025 (November 11–12, Taipei), exploring cutting-edge advancements in real-time on-device AI. Took part in workshops and sessions on 1-bit model quantization, federated edge learning and hardware-agnostic AI compilers, showcasing the shift of compute from cloud to edge across wearables, autonomous vehicles and smart healthcare.", cert: "https://credsverse.com/credentials/5c2563ae-419a-4e87-805b-596dc1b7d506" },
    { img: "i23", title: "NVIDIA GTC 2025", desc: "Attended NVIDIA GTC 2025 (March 17–20, San Jose), including the keynote by Jensen Huang. Took part in workshops and talks on how AI agents are transforming robotics, telecommunications, medicine and retail." },
    { img: "i24", title: "IEEE APCCAS 2023", desc: "S. Kodam, W. Kisku, A. Kaur and D. Mishra, “On Edge FPN Reduction in CMOS Image Sensor Using CNN with Attention Mechanism,” 2023.", cert: "https://drive.google.com/file/d/1Bi7CKJ1H2I5pW_cjNFST4l8apNREF6OF/view?usp=sharing" },
    { img: "i25", title: "The Things Conference India 2019", desc: "Took part in talks and hands-on workshops on IoT and LoRaWAN technologies, building domain expertise and industry connections.", cert: "https://drive.google.com/file/d/1Jx1ort4AhoNbsqC4txz0WvVP3_dBiYZk/view?usp=sharing" }
  ],

  // cat must be one of: genai, edge, iot. img is optional.
  projects: [
    { cat: "edge", title: "1-bit LLM Inference Benchmarking on Jetson Orin Nano", tags: "llama.cpp · CUDA · Python · tegrastats", desc: "Benchmarked PrismML’s 1-bit Bonsai-1.7B on a Jetson Orin Nano Super across 240 requests (4 input lengths × 3 generation lengths × 20 runs), reading real GPU power through tegrastats. At 25 W it reached 25.9 tok/s and 19.8 tok/J, with GPU utilization peaking at 99% and junction temperature under 60 °C.", link: "https://github.com/sandeeptechiiot/bonsai_benchmarking", label: "GitHub" },
    { cat: "edge", img: "g28", title: "LeRobot for Electrical Wiring Automation", tags: "Diffusion Policy · VLA Models · Object Detection", desc: "Calibrated a LeRobot arm and collected 50 demonstration episodes of colour-coded wire picking and battery connection. The trained diffusion policy reached 82% accuracy on battery pickup and 76% on placement; 1st in Asia and 4th globally at the Hugging Face LeRobot Worldwide Hackathon 2025.", link: "https://github.com/ronantakizawa/circuitrobot", label: "GitHub" },
    { cat: "edge", title: "Distributed Federated Learning Benchmarking on CIFAR-10", tags: "NVFlare · PyTorch", desc: "Set up a 2-client (RTX 3060) federated learning run comparing FedAvg, FedProx and Scaffold on non-IID CIFAR-10 splits. Global accuracy rose from 67% at round 0 to a peak of 92% over 20 rounds.", link: "https://github.com/sandeeptechiiot/nvflare-cifar10-fl", label: "GitHub" },
    { cat: "iot", title: "AI Wearable Pendant", tags: "Embedded Systems · Firmware · STT · RAG · BLE", desc: "Flashed open-source OMI firmware onto a Seeed XIAO nRF52840 Sense board to build a low-cost pendant that captures conversations over BLE, transcribes them live, writes summaries, tracks deadlines and answers questions over past transcripts." },
    { cat: "genai", img: "i26", title: "Dual-Agent Q&A System", tags: "PEFT · SFT · GRPO · LoRA", desc: "Fine-tuned Qwen2.5-70B (question agent) and DeepSeek-R1-Distill-Qwen-32B (answer agent) on AMD MI300X GPUs for the Synthetic Data AI Agents Challenge, reaching 80% question generation accuracy and 70% answer correctness (LLM-as-judge).", link: "https://huggingface.co/Techiiot/amdhack_questionagent_lora_70Bqwen", label: "Hugging Face" },
    { cat: "genai", img: "i27", title: "Personal AI Assistant", desc: "Voice-powered assistant built with LiveKit and MCP, integrating Google Calendar, task management, weather and web search to manage schedules, update tasks, send email and give proactive recommendations.", link: "https://github.com/sandeeptechiiot/voice-hackathon-livekit", label: "GitHub" },
    { cat: "genai", img: "i28", title: "AI Counselor: Offline Psychological Counselling LLM", tags: "PEFT · SFT · QLoRA", desc: "Fine-tuned Liquid AI LFM 1.2B and 2.6B on the KokoroChat dataset with Leap-Finetune on an H100, improving BLEU by up to 54.4% for private, fully offline use on mobile devices.", link: "https://huggingface.co/Techiiot/lfm_complete_2b/tree/main", label: "Hugging Face" },
    { cat: "genai", img: "i29", title: "Multi-Agent Brand Monitoring System", desc: "CrewAI multi-agent system that monitors brand mentions, analyses sentiment and generates market feedback reports from social media and web sources.", link: "https://github.com/sandeeptechiiot/AWSbedrock_SNS_agent", label: "GitHub" },
    { cat: "genai", img: "i30", title: "E-commerce Product Assistant", desc: "Scrapes product data from any online store, builds a vector database and gives users real-time, accurate product information.", link: "https://github.com/sandeeptechiiot/ecomm-prod-assistant", label: "GitHub" },
    { cat: "genai", img: "i31", title: "Document Analysis Chatbot", desc: "Scalable document analysis chatbot built with LangChain, with the RAG pipeline tuned using DeepEval for better contextual answers and multi-format file comparison.", link: "https://github.com/sandeeptechiiot/document_analysis_agent", label: "GitHub" },
    { cat: "genai", img: "i32", title: "DSA Code Generation & Execution Agent", desc: "Agentic system that generates Python code from natural-language queries and executes it securely in a Docker sandbox.", link: "https://github.com/sandeeptechiiot/DSA_solver_autogen", label: "GitHub" },
    { cat: "genai", img: "i33", title: "Resume Evaluation ATS Agent", desc: "RAG-based agent that scores resumes against job descriptions with section-wise feedback and actionable improvement suggestions.", link: "https://github.com/sandeeptechiiot/Resume_ats_agent", label: "GitHub" },
    { cat: "edge", img: "i34", title: "On-Edge Stray Animal Classification on Highways", tags: "TFLite · INT8 · Raspberry Pi · IoT", desc: "Trained a MobileNet-SSD animal detector, quantized it to INT8 with TensorFlow Lite and deployed it on a Raspberry Pi 3B+ at 96% accuracy and 60 FPS.", link: "https://github.com/sandeeptechiiot/on-edge-strayanimal-classfication", label: "GitHub" },
    { cat: "edge", img: "i35", title: "AI-Driven Low Noise CMOS Image Sensor (Master’s thesis)", tags: "hls4ml · FPGA · BNN · Edge AI", desc: "Developed FPNrNet, an attention-based model that removes fixed pattern noise in CMOS sensor images (40.6 dB PSNR). Designed a deep learning accelerator on a ZCU-104 FPGA and quantized the model down to a 1-bit BNN on Raspberry Pi and Jetson Nano: 10 ms per frame on the Pi 3B+ at 37.4 dB PSNR.", link: "https://drive.google.com/file/d/1JPN47JXyM3XnuMObXrz35u9LiIQnr0is/view?usp=drive_link", label: "Report" },
    { cat: "edge", img: "i36", title: "Neural Network Optimisation Toolkit", desc: "Optimised image classification models with quantization, pruning, layer fusion and knowledge distillation, using TensorRT, AIMET and OpenVINO for float32→int8 quantization with custom calibration caches for better post-training quantization on edge devices.", link: "https://drive.google.com/file/d/1kwoddoapk0S3fbD5xH32e83EvvEeapgy/view?usp=sharing", label: "Report" },
    { cat: "edge", img: "i37", title: "Vision Systems for Drones", desc: "Detection and tracking of Foreign Object Debris (FOD) on runways with a fine-tuned YOLOv10, fusing RGB and IR images from Intel RealSense thermal cameras for day and night use, plus a ground-station stitching pipeline that merges drone-swarm video into one panoramic view.", link: "https://docs.google.com/document/d/1efh1Vqj9SDpwPQmM1S9W9vbqt5qDMC3vN-h0odiCDnU/edit?usp=sharing", label: "Details" },
    { cat: "iot", img: "i38", title: "Smart Strap for Soldier Safety", desc: "Wearable that monitors heart rate and body temperature, detects falls and sends SOS alerts to nearby soldiers and the base station over Zigbee.", link: "https://drive.google.com/file/d/17caFeDFkq-_knhanc2tQm4kpQCfWSJcF/view?usp=sharing", label: "Report" },
    { cat: "iot", img: "i39", title: "CNC-Based Braille Printing Machine", desc: "Low-cost Braille printer using Arduino, stepper motors and a servo that prints Braille from English text: an affordable, portable alternative to commercial printers.", link: "https://drive.google.com/file/d/1147pjKQ85SJj9XrCgkYvCzZ3ptILjZ1H/view?usp=sharing", label: "Report" },
    { cat: "iot", img: "i40", title: "Smart Traffic Management via VANET", tags: "OpenCV · MANET · IoT · NS-3 · SUMO", desc: "Demonstrated V2V and V2I communication over a Zigbee mesh on RC cars with a 95% packet delivery ratio, plus ultrasonic collision avoidance at 3 m range. Validated the design in NS-3 and SUMO across 20+ vehicle nodes.", link: "https://drive.google.com/file/d/1RtOxk2jFa5YQHXV8JcRZrKonOYKkvrLf/view?usp=drive_link", label: "Report" },
    { cat: "iot", img: "i41", title: "Swarm Drone Communication for Collision Avoidance", desc: "Mesh network for drone-to-drone and drone-to-ground links using Zigbee and LPWAN with Jetson devices for real-time speed and position sharing, plus RTSP video to ground stations over 5 km with minimal loss." }
  ],

  achievements: [
    { img: "i42", text: "Department topper and Institute Silver Medal holder, Electrical Department, IIT Jodhpur.", cert: "https://drive.google.com/file/d/1gQh22pbHOwBCphgaI3RvR71VgbgFEXqA/view?usp=drive_link" },
    { img: "i43", text: "R-Star Employee for outstanding performance in the Radio Access Network (RAN) division, Q3 2025.", cert: "https://drive.google.com/file/d/1SfRyeJwuTvZERCU34uHR_ooA8BwNRRtI/view?usp=drive_link" },
    { img: "i44", text: "1st place in Asia and 4th globally among 3,000+ participants from 44 countries, Hugging Face LeRobot Worldwide Hackathon 2025.", cert: "https://drive.google.com/file/d/1w0jDeokJFWyGV1hK0DXA6jmQGz9wi-cB/view?usp=drive_link" },
    { img: "i45", text: "3rd place, AWS AI Agent Hackathon, Tokyo 2025." },
    { img: "i46", text: "1st place, Smart India Internal Hackathon 2020." },
    { img: "i47", text: "Finalist, Meharbaba Air Force Competition – II (Indian Air Force) with AutoSky Aerospace, July 2024; received USD 200,000 in development funding.", cert: "https://drive.google.com/file/d/1HO3FCxONLhavexSfGxkS22VlBKDQt2-j/view?usp=sharing" },
    { img: "i48", text: "South Zone finalist, TATA Crucible Hackathon 2020, out of 200+ teams.", cert: "https://drive.google.com/file/d/197nGctkdpHTMCqBI4rU5lLI1xgaFdHwC/view?usp=sharing" },
    { img: "i49", text: "1st place, Eureka National Level Ideathon 3.0, and 3rd place, Eureka National Level Hackathon 3.0, Pune 2020.", cert: "https://drive.google.com/file/d/1pgzSUi0ZbNjloZQqlQ1cDWvTKlfPKH5S/view?usp=drive_link" },
    { img: "i50", text: "South Zone finalist, NASA International Space Apps Challenge 2020.", cert: "https://drive.google.com/file/d/1wk3ooxGc9dRYf4pxpyY-oU5r7TRQtIOY/view?usp=drive_link" },
    { img: "i51", text: "Quarter-finalist, Swadeshi Microprocessor Challenge 2020.", cert: "https://drive.google.com/file/d/1vmHtfzZvG43qfJO7OFi7yGe0NpMSYx3c/view?usp=sharing" },
    { img: "i52", text: "Semi-finalist, India Innovation Challenge Design Contest (IICDC) 2019, Texas Instruments and the Department of Science and Technology.", cert: "https://drive.google.com/file/d/1O5ME2qARjd9ED49zpQuRGgv0_soQ6Ba7/view?usp=sharing" }
  ],

  hackathons: [
    { img: "i53", text: "Shortlisted · SIH 2019" },
    { img: "i54", text: "Semi-finalist · IICDC 2019" },
    { img: "i55", text: "Participant · Challenge ACI 48-hr hackathon" },
    { img: "i56", text: "Contestant · Symbiot 2020" },
    { img: "i57", text: "Winner · Eureka Hackathon & Ideathon 2020" },
    { img: "i58", text: "Semi-finalist · NASA Space Apps 2020" },
    { img: "i59", text: "Finalist · TATA Crucible 2020" },
    { img: "i60", text: "Quarter-finalist · Swadeshi Microprocessor Challenge 2020" },
    { img: "i61", text: "Shortlisted · L&T Techgium 2021" },
    { img: "i62", text: "Finalist · MBC 2023–24" },
    { img: "i63", text: "Winner · LeRobot Worldwide Hackathon 2025" },
    { img: "i64", text: "Winner · AWS AI Agent Hackathon 2025" },
    { img: "i65", text: "Participant · Liquid AI Hackathon 2025" }
  ],
  workshops: [
    { text: "Defence Tech Summit by IIT Madras, 2020", link: "https://drive.google.com/file/d/1ZxLZ1bZZ_bshWAZYvL_cOgDWkJYxwsvA/view?usp=sharing" },
    { text: "Designed a Phase-Locked Loop (PLL) using Google-SkyWater 130 nm, VLSI System Design, 2020", link: "https://drive.google.com/file/d/1ofKfDXE7i_UtRP7td0EkRQGWNlx2amC0/view?usp=sharing" },
    { text: "4-week online workshop “VLSI Revisited: From Analog to Digital”, IIIT Delhi, 2020", link: "https://drive.google.com/file/d/1G_-8DJnC6yhTgBJcTf2VRqjs1SNBzKsB/view?usp=sharing" },
    { text: "FPGA-based embedded systems covering Swadeshi microprocessors, NIELIT Calicut, 2020", link: "https://drive.google.com/file/d/1_UnC3-9pRp4QnDAdPEZO1GAoVr0ehXcF/view?usp=sharing" },
    { text: "ReAP@CVEST-2020, annual workshop of the Center for VLSI and Embedded System Technologies, IIIT Hyderabad", link: "https://drive.google.com/file/d/11iAmMrcNMiR-9q5nawO61WXU-cO-sJ46/view?usp=sharing" },
    { text: "5-day training on “Advanced VLSI Design, Verification and Testing”, Applyvolt, 2020", link: "https://drive.google.com/file/d/1HNnGUW2weWUvgavsZlhY9WZzbTQT2CFO/view?usp=sharing" },
    { text: "Workshops on building custom RAG solutions for enterprise applications, NVIDIA GTC 2025" }
  ],
  clubs: [
    { img: "i66", text: "Member of Swecha, part of the Free Software Movement of India (FSMI)." },
    { img: "i67", text: "Member of E-Cell MGIT, organising entrepreneurial activities and guiding students from ideation to product development." },
    { img: "i68", text: "Member of the Rotaract Club at IIT Jodhpur, organising and taking part in community service activities." },
    { img: "i69", text: "Active member of the Tokyo AI Community, attending talks, workshops and networking events on emerging AI trends." }
  ],

  certifications: [
    { text: "NVIDIA-Certified Associate: Generative AI LLMs", issuer: "NVIDIA", link: "https://www.credly.com/badges/5470192e-c8e9-4a84-a11f-0e4fd98e4e22/linked_in_profile" },
    { text: "Optimize TensorFlow Models for Deployment with TensorRT", issuer: "Coursera", link: "https://www.coursera.org/account/accomplishments/verify/L9PK4FCGDJUE" },
    { text: "Supervised Machine Learning: Regression & Classification", issuer: "Coursera", link: "https://www.coursera.org/account/accomplishments/verify/GBVJCRY2MD5T" },
    { text: "Introduction to Embedded Machine Learning", issuer: "Edge Impulse · Coursera", link: "https://www.coursera.org/account/accomplishments/verify/ZV5WTVQCBG7A" },
    { text: "Introduction to Internet of Things", issuer: "Certificate", link: "https://drive.google.com/file/d/1uXzWPPjVIKaOjUMbg_ULxJbY1xT37tze/view?usp=sharing" },
    { text: "Accelerators for Deep Learning", issuer: "CloudxLab", link: "https://drive.google.com/file/d/1ygoHoRP8grod6tdOn304_ZkAQBE27dpE/view" }
  ],

  skills: [
    { group: "Edge AI & Quantization", items: "Post-training quantization, 1-bit/BNN, TorchAO, ExecuTorch, TensorRT, AIMET, OpenVINO, TFLite, llama.cpp, hls4ml, TTFT/TPS/ITL and power benchmarking" },
    { group: "Runtime & Hardware", items: "C-model validation, FPGA deployment flow, Jetson, Raspberry Pi, nRF52840, accelerator datapath analysis" },
    { group: "Languages & Libraries", items: "Python, C++, PyTorch, TensorFlow, LangChain, LangGraph, AutoGen, NVFLARE, Pandas, Scikit-learn, Polars" },
    { group: "Tools & Platforms", items: "AWS, Azure, Docker, Git, MLflow, vLLM, NVIDIA (NeMo, NIM, Aerial Omniverse Digital Twin), Claude Code, Codex" }
  ],

  videos: [
    { embed: "https://www.youtube-nocookie.com/embed/jZFsmWCM71c", text: "Featured on national television channel HMTV’s programme ‘Yuva Keratalu’ for contributions and innovations in science and technology." },
    { embed: "https://drive.google.com/file/d/13pXTY4T3ZPwkeDV8C9d2D1uul8QkmReo/preview", text: "Electrical wiring robot demo for the Hugging Face LeRobot Worldwide Hackathon." },
    { embed: "https://drive.google.com/file/d/1NvICraTDXMKs2eeczui0zqGdGhzvodyr/preview", text: "RTSP (Real Time Streaming Protocol) demo for live video from drone to ground station." },
    { embed: "https://drive.google.com/file/d/1QXB3xffnASXUTaCDd4JvctovL0jnTQs4/preview", text: "FOD detection on runways using a swarm of drones." }
  ],
  posters: [
    { embed: "https://drive.google.com/file/d/1N-9PWHitBtKqY83KNN6p_V9HX7IYuM23/preview", text: "IEEE APCCAS 2023 poster presentation" }
  ],
  // photo gallery: files assets/img/g01.webp … g34.webp
  photos: Array.from({ length: 34 }, (_, i) => "g" + String(i + 1).padStart(2, "0"))
};
