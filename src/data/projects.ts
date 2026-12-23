export type ProjectCategory =
  | "Identity"
  | "Print & Poster"
  | "Motion & Video";

export type MediaFormat = "IMG" | "VID";

export type SpreadBlock =
  | {
      type: "full";
      mediaType: "image" | "video";
      src: string;
      poster?: string;
      aspect?: string;
      caption: string;
      figure: string;
    }
  | {
      type: "diptych";
      items: [
        {
          src: string;
          caption: string;
          figure: string;
          aspect?: string;
        },
        {
          src: string;
          caption: string;
          figure: string;
          aspect?: string;
        }
      ];
    }
  | {
      type: "offset";
      src: string;
      aspect?: string;
      figure: string;
      noteTitle: string;
      noteBody: string;
    };

export interface ProjectItem {
  index: string;
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  disciplines: string[];
  format: MediaFormat;
  duration?: string;
  year: string;
  client: string;
  role: string;
  deliverables: string;
  coverImage: string;
  previewVideo?: string;
  aspectClass: string;
  /** Asymmetric 12-col placement on desktop Gallery View */
  gridPlacement: string;
  summary: string;
  challenge: string;
  approach: string;
  spreads: SpreadBlock[];
}

export const projects: ProjectItem[] = [
  {
    index: "01",
    slug: "kronos-monograph",
    title: "Kronos Monograph",
    subtitle: "Architectural Publication & Editorial System",
    category: "Print & Poster",
    disciplines: ["Editorial Design", "Book Architecture", "Typography"],
    format: "IMG",
    year: "2026",
    client: "Kronos Architecture Press",
    role: "Lead Editorial Designer",
    deliverables: "280-Page Hardcover Book, Grid System, Slipcase",
    coverImage: "/media/projects/kronos-book.jpg",
    aspectClass: "aspect-[16/10]",
    gridPlacement: "lg:col-span-7",
    summary:
      "หนังสือรวมผลงานสถาปัตยกรรมคอนกรีตเปลือยในเอเชียตะวันออกเฉียงใต้ ออกแบบโครงสร้างหน้ากระดาษด้วยระบบ Modular 12-Column Grid ที่เปิดพื้นที่ว่างให้ภาพถ่ายหายใจ",
    challenge:
      "โจทย์คือการรวบรวมแบบแปลน ภาพถ่ายสถาปัตยกรรม และบทความเชิงวิชาการกว่า 280 หน้า ให้ผู้อ่านสัมผัสได้ถึงความนิ่งและความหนักแน่นของวัสดุคอนกรีตโดยไม่รู้สึกอึดอัด",
    approach:
      "เราออกแบบระบบกริดแบบ Swiss Asymmetric ที่แยกพื้นที่ภาพถ่ายขาว-ดำออกจากคอลัมน์ข้อความด้วยระยะขอบที่แม่นยำ เลือกใช้กระดาษ Uncoated โทนครีมอุ่นและระบบเลขดัชนีแบบตารางเพื่อความต่อเนื่องตลอดทั้งเล่ม",
    spreads: [
      {
        type: "full",
        mediaType: "image",
        src: "/media/projects/kronos-book.jpg",
        aspect: "aspect-[16/10]",
        figure: "FIG. 01.1",
        caption: "Opening chapter spread — uncoated cotton stock with matte black offset ink.",
      },
      {
        type: "offset",
        src: "/media/archive/studio-specimen.jpg",
        aspect: "aspect-[16/10]",
        figure: "FIG. 01.2",
        noteTitle: "Typographic Rhythm & Grid Calibration",
        noteBody:
          "ทุกหน้าถูกวางบนเส้นฐาน (Baseline Grid) ขนาด 4pt เพื่อให้พาดหัว Serif คอลัมน์เนื้อหา และคำบรรยายภาพ Mono สอดรับกันอย่างแม่นยำแม้ในหน้าที่มีสัดส่วนภาพต่างกัน",
      },
      {
        type: "diptych",
        items: [
          {
            src: "/media/archive/type-poster-01.jpg",
            aspect: "aspect-[3/4]",
            figure: "FIG. 01.3",
            caption: "Letterpress section divider numeral specimen.",
          },
          {
            src: "/media/projects/form-poster.jpg",
            aspect: "aspect-[3/4]",
            figure: "FIG. 01.4",
            caption: "Launch exhibition poster printed in limited edition of 150.",
          },
        ],
      },
    ],
  },
  {
    index: "02",
    slug: "form-and-silence",
    title: "Form & Silence",
    subtitle: "Exhibition Identity & Poster Series",
    category: "Print & Poster",
    disciplines: ["Poster Design", "Exhibition Graphics", "Wayfinding"],
    format: "IMG",
    year: "2026",
    client: "Bangkok Contemporary Space",
    role: "Graphic Designer",
    deliverables: "A1 Poster Series, Gallery Catalog, Signage",
    coverImage: "/media/projects/form-poster.jpg",
    aspectClass: "aspect-[3/4]",
    gridPlacement: "lg:col-span-4 lg:col-start-9 lg:mt-20",
    summary:
      "ชุดโปสเตอร์และกราฟิกนำทางสำหรับนิทรรศการศิลปะร่วมสมัย ลดทอนองค์ประกอบให้เหลือเพียงรูปทรงเรขาคณิตสีดำและจุดนำสายตาสีแดงชาดเพียงจุดเดียว",
    challenge:
      "นิทรรศการต้องการภาพจำที่สะดุดตาตั้งแต่ระยะไกลในพื้นที่สาธารณะ แต่ยังคงความสงบและเคารพพื้นที่ของงานศิลปะเมื่อติดตั้งจริงภายในแกลเลอรี",
    approach:
      "ใช้ระบบสัดส่วนแบบ International Typographic Style ผสมผสานความต่างของพื้นที่ว่างขนาดใหญ่กับสี Vermilion หนึ่งจุด เพื่อสร้างแรงดึงดูดทางสายตาโดยไม่ต้องเพิ่มองค์ประกอบตกแต่ง",
    spreads: [
      {
        type: "full",
        mediaType: "image",
        src: "/media/projects/form-poster.jpg",
        aspect: "aspect-[4/5]",
        figure: "FIG. 02.1",
        caption: "Primary A1 exhibition poster installed on gallery plaster wall.",
      },
      {
        type: "offset",
        src: "/media/archive/type-poster-01.jpg",
        aspect: "aspect-[3/4]",
        figure: "FIG. 02.2",
        noteTitle: "Print Tactility",
        noteBody:
          "พิมพ์ด้วยเทคนิค Silkscreen และ Letterpress บนกระดาษคอตตอน 300 แกรม เพื่อให้สัมผัสของหมึกและรอยกดทับเป็นส่วนหนึ่งของประสบการณ์ชมงาน",
      },
    ],
  },
  {
    index: "03",
    slug: "kohi-roastery",
    title: "Kōhī Roastery",
    subtitle: "Brand Identity & Packaging Architecture",
    category: "Identity",
    disciplines: ["Brand Identity", "Packaging", "Print Collateral"],
    format: "IMG",
    year: "2025",
    client: "Kōhī Specialty Coffee",
    role: "Brand Designer",
    deliverables: "Visual Identity, Packaging System, Stationery",
    coverImage: "/media/projects/kohi-identity.jpg",
    aspectClass: "aspect-[4/5]",
    gridPlacement: "lg:col-span-4 lg:col-start-2",
    summary:
      "ระบบอัตลักษณ์และบรรจุภัณฑ์สำหรับโรงคั่วกาแฟพิเศษ เน้นพื้นผิวกระดาษปั๊มนูน (Blind Deboss) และฉลากข้อมูลเมล็ดกาแฟที่จัดเรียงเหมือนบัตรรายการในห้องสมุด",
    challenge:
      "ตลาดกาแฟพิเศษเต็มไปด้วยบรรจุภัณฑ์สีฉูดฉาดและกราฟิกที่ซับซ้อน แบรนด์ต้องการความเรียบนิ่งที่สื่อถึงความประณีตของการคั่วและแหล่งที่มาของเมล็ดกาแฟ",
    approach:
      "สร้างระบบฉลากมาตรฐานเดียวกันทุกกล่อง เปลี่ยนเฉพาะข้อมูล Monospace ที่ระบุแหล่งปลูก ระดับการคั่ว และบันทึกกลิ่นรส ช่วยลดต้นทุนการพิมพ์แต่เพิ่มความชัดเจนและภาพจำที่แข็งแรง",
    spreads: [
      {
        type: "full",
        mediaType: "image",
        src: "/media/projects/kohi-identity.jpg",
        aspect: "aspect-[4/5]",
        figure: "FIG. 03.1",
        caption: "Box packaging, matte black bean pouch, and blind-debossed coaster.",
      },
      {
        type: "diptych",
        items: [
          {
            src: "/media/projects/sora-ceramics.jpg",
            aspect: "aspect-[4/3]",
            figure: "FIG. 03.2",
            caption: "Material palette study — stone, unglazed ceramic, raw paper.",
          },
          {
            src: "/media/archive/vinyl-sleeve.jpg",
            aspect: "aspect-[4/3]",
            figure: "FIG. 03.3",
            caption: "In-store vinyl listening program sleeve collaboration.",
          },
        ],
      },
    ],
  },
  {
    index: "04",
    slug: "kinetic-pulse-026",
    title: "Kinetic Pulse 026",
    subtitle: "Motion Identity & Title Sequence",
    category: "Motion & Video",
    disciplines: ["Motion Design", "Kinetic Typography", "Art Direction"],
    format: "VID",
    duration: "00:08",
    year: "2026",
    client: "Design Week Bangkok",
    role: "Motion & Graphic Director",
    deliverables: "Main Title Film, Exhibition Loop, Stage Visuals",
    coverImage: "/media/projects/kinetic-pulse.jpg",
    previewVideo: "/media/video/kinetic-pulse.mp4",
    aspectClass: "aspect-[16/9]",
    gridPlacement: "lg:col-span-6 lg:col-start-7 lg:mt-24",
    summary:
      "งานภาพเคลื่อนไหวและ Kinetic Typography สำหรับเปิดงานสัมมนาการออกแบบ ถ่ายทอดจังหวะของเส้นกริดและตัวอักษรที่เคลื่อนไหวอย่างแม่นยำเหมือนกลไกนาฬิกาสวิส",
    challenge:
      "ต้องการงานวิดีโอเปิดตัวที่ฉายบนจอ LED ขนาดใหญ่ในฮอลล์แล้วดูทรงพลัง โดยไม่พึ่งพาเอฟเฟกต์ 3D ที่หวือหวาหรือแสงสีที่รบกวนสายตา",
    approach:
      "ออกแบบระบบ Motion บนกริด 12 คอลัมน์เดียวกันกับสื่อสิ่งพิมพ์ ควบคุมจังหวะการตัดต่อด้วย Easing แบบคมชัด ตัดสลับโทนขาว-ดำกับเส้นสี Vermilion เป็นตัวกำหนดจังหวะเสียง",
    spreads: [
      {
        type: "full",
        mediaType: "video",
        src: "/media/video/kinetic-pulse.mp4",
        poster: "/media/projects/kinetic-pulse.jpg",
        aspect: "aspect-[16/9]",
        figure: "FIG. 04.1",
        caption: "Main kinetic typography loop — 1920×1080 architectural projection master.",
      },
      {
        type: "offset",
        src: "/media/projects/kinetic-pulse.jpg",
        aspect: "aspect-[16/9]",
        figure: "FIG. 04.2",
        noteTitle: "From Print Grid to Time-Based Media",
        noteBody:
          "เปลี่ยนแนวคิดของการจัดหน้าสิ่งพิมพ์ให้เป็นแกนเวลา (Timeline) ทุกการเคลื่อนที่ของตัวอักษรเกิดจากการขยับของคอลัมน์และการเปิด-ปิดกรอบ Mask ที่เฉียบคม",
      },
    ],
  },
  {
    index: "05",
    slug: "sora-ceramics",
    title: "Sora Ceramics",
    subtitle: "Visual Identity, Lookbook & Art Direction",
    category: "Identity",
    disciplines: ["Art Direction", "Brand Identity", "Lookbook"],
    format: "IMG",
    year: "2025",
    client: "Sora Objects Studio",
    role: "Art Director & Designer",
    deliverables: "Brand System, Printed Lookbook, Tagging",
    coverImage: "/media/projects/sora-ceramics.jpg",
    aspectClass: "aspect-[16/9]",
    gridPlacement: "lg:col-span-9",
    summary:
      "การกำกับศิลป์และหนังสือ Lookbook สำหรับสตูดิโอเซรามิกแฮนด์เมด ถ่ายทอดความงามของดินเผาไม่เคลือบผ่านแสงธรรมชาติ การจัดองค์ประกอบที่สงบ และป้ายกระดาษเย็บเชือก",
    challenge:
      "ชิ้นงานเซรามิกแต่ละชิ้นมีรูปทรงและพื้นผิวไม่ซ้ำกัน แบรนด์จึงต้องการระบบกราฟิกที่ทำหน้าที่เหมือนกรอบแกลเลอรี ไม่แย่งความเด่นจากตัววัตถุ",
    approach:
      "กำหนดโทนสีอุ่นใกล้เคียงเนื้อดินดิบ เลือกใช้ฟอนต์ Serif คู่กับป้ายรหัสสินค้าที่พิมพ์ด้วยฟอนต์ Monospace พร้อมกำกับทิศทางภาพถ่ายที่ใช้แสงด้านข้างเน้นพื้นผิวของชิ้นงาน",
    spreads: [
      {
        type: "full",
        mediaType: "image",
        src: "/media/projects/sora-ceramics.jpg",
        aspect: "aspect-[16/9]",
        figure: "FIG. 05.1",
        caption: "Editorial still life — raw clay vessel, linen lookbook, and cotton hangtag.",
      },
      {
        type: "diptych",
        items: [
          {
            src: "/media/projects/kohi-identity.jpg",
            aspect: "aspect-[4/5]",
            figure: "FIG. 05.2",
            caption: "Paper stock and debossing material reference.",
          },
          {
            src: "/media/archive/studio-specimen.jpg",
            aspect: "aspect-[4/5]",
            figure: "FIG. 05.3",
            caption: "Editorial layout grid and specimen proofing.",
          },
        ],
      },
    ],
  },
  {
    index: "06",
    slug: "tempo-audiovisual",
    title: "Tempo — Light Study",
    subtitle: "Short Experimental Film & Visual Direction",
    category: "Motion & Video",
    disciplines: ["Video Direction", "Editing", "Color Grading"],
    format: "VID",
    duration: "00:08",
    year: "2025",
    client: "Self-Initiated / Screening",
    role: "Director & Editor",
    deliverables: "Short Film, Film Stills, Screening Poster",
    coverImage: "/media/projects/tempo-film.jpg",
    previewVideo: "/media/video/tempo-study.mp4",
    aspectClass: "aspect-[16/10]",
    gridPlacement: "lg:col-span-7 lg:col-start-5",
    summary:
      "ภาพยนตร์สั้นทดลองว่าด้วยแสง เงา และจังหวะเวลาในพื้นที่สถาปัตยกรรม ถ่ายทอดด้วยโทนสีขาว-ดำคอนทราสต์จัดและเส้นแสงสีแดงชาดที่เคลื่อนผ่านเฟรมอย่างช้าๆ",
    challenge:
      "ทดลองนำหลักการออกแบบกราฟิกแบบ Swiss Composition มาใช้กับการจัดองค์ประกอบภาพวิดีโอและการตัดต่อที่มีจังหวะเงียบสงบ",
    approach:
      "ใช้มุมกล้องนิ่งแบบภาพถ่ายสถาปัตยกรรม ปล่อยให้การเคลื่อนไหวของแสงและเส้นแบ่งกริดเป็นตัวเล่าเรื่อง ตัดต่อด้วยจังหวะสม่ำเสมอและเกรดสีให้มีเกรนฟิล์ม 35mm บางๆ",
    spreads: [
      {
        type: "full",
        mediaType: "video",
        src: "/media/video/tempo-study.mp4",
        poster: "/media/projects/tempo-film.jpg",
        aspect: "aspect-[16/10]",
        figure: "FIG. 06.1",
        caption: "Screening cut — architectural light & rhythm audiovisual study.",
      },
      {
        type: "offset",
        src: "/media/projects/tempo-film.jpg",
        aspect: "aspect-[16/10]",
        figure: "FIG. 06.2",
        noteTitle: "Frame as Poster",
        noteBody:
          "ทุกเฟรมในวิดีโอถูกออกแบบให้สามารถหยุดภาพออกมาเป็นโปสเตอร์กราฟิกที่สมบูรณ์ในตัวเองได้ โดยอาศัยเส้นนำสายตาและสัดส่วนความมืด-สว่าง",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): ProjectItem {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return projects[0];
  return projects[(idx + 1) % projects.length];
}
