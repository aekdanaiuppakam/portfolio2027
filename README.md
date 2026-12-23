# AEKDANAI — Editorial Liquid Glass Portfolio

เว็บ Portfolio สไตล์ **Editorial Frosted / Liquid Glass** (โครงสร้าง Split-Pane vCard: Floating Glass Sidebar ซ้าย + Floating Glass Tab Dock ฝั่งขวา) สำหรับสายออกแบบกราฟิก (ภาพนิ่ง + วิดีโอ/Motion) สร้างด้วย Next.js (App Router), TypeScript, Tailwind CSS และ Framer Motion

## เริ่มรันโปรเจกต์

```bash
npm install
npm run dev
```

เปิดเบราว์เซอร์ที่ `http://localhost:3000`

## ฟีเจอร์เด่น
- **Editorial Liquid Glass System:** กระจกฝ้าที่มีขอบแสงสะท้อน (Specular Highlight) รองรับทั้งโหมด **`Light`** และ **`Dark`** โดยคงความคมชัดของชิ้นงานกราฟิกและวิดีโอเป็นหลัก
- **Floating Glass Tab Dock:** แถบสลับแท็บแบบกระจกฝ้าลอยเหนือพื้นที่งาน (`Works`, `Proof Desk`, `Profile & CV`, `Contact`) กดสลับได้ทันทีหรือกดคีย์บอร์ด **`1–4`**
- **Floating Frosted Case Study Drawer + Direct URL:** คลิกดูผลงานใดก็ได้เพื่อเปิดแผ่น Case Study แบบกระจกฝ้าจากด้านขวาพร้อม Custom Glass Video Player และสลับดูงานถัดไปได้ทันที หรือกด `Full Page ↗` เพื่อแชร์ลิงก์ `/work/[slug]`
- **Tactile Proof Table (`Proof Desk`):** โต๊ะไฟกระจกฝ้าที่ลากจัดวางโปสเตอร์และคลิปได้อิสระ กด `Tidy Grid` เพื่อจัดเรียงกลับเข้ากริด และคลิกเปิด Lightbox เต็มจอ
- **Print Grid Overlay (`Grid [G]`):** กดปุ่ม `G` บนคีย์บอร์ดเพื่อเปิด/ปิดเส้น 12-Column Swiss Grid + Crop Marks

## วิธีปรับแต่งใส่ผลงานของคุณเอง
1. **ชื่อ / Bio / บริการ / ประสบการณ์ / การศึกษา / อีเมล / Social:** แก้ไขที่ `src/data/site.ts`
2. **โปรเจกต์ (ภาพนิ่ง + วิดีโอ + เรื่องราว Case Study):** วางไฟล์ใน `public/media/projects/` หรือ `public/media/video/` แล้วแก้ที่ `src/data/projects.ts`
3. **งานบนโต๊ะ Proof Table:** วางไฟล์ใน `public/media/archive/` แล้วแก้ที่ `src/data/archive.ts`
4. **เปลี่ยนสี Accent (ค่าเริ่มต้น: Swiss Vermilion `#D9381E`):** แก้ตัวแปร `--accent` ใน `src/app/globals.css`
