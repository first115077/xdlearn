# XD Learn — คู่มือตั้งค่า

แอปเรียนภาษาอังกฤษและจีน (แยกโปรเจกต์จากแอปออฟฟิศ Team XD)
ถ้า `config.js` ยังว่าง แอปจะเปิดเป็น **โหมดทดลอง** (ข้อมูลอยู่ในเครื่องเดียว)

## 1. สร้างโปรเจกต์ Firebase ใหม่ (ฟรี)
1. เข้า https://console.firebase.google.com → **Add project** → ตั้งชื่อ `xdlearn` (ปิด Google Analytics ได้)
2. **Build > Authentication** → Get started → Sign-in method → เปิด **Google** และ **Email/Password**
3. Authentication → **Settings > Authorized domains** → Add domain → `first115077.github.io`
4. **Build > Firestore Database** → Create database → location `asia-southeast1 (Singapore)` → **production mode**
5. เฟือง **Project settings** → Your apps → ไอคอน `</>` (Web) → ตั้งชื่อ → Register → คัดลอกค่า `firebaseConfig` มาใส่ `config.js`

## 2. ให้กฎความปลอดภัย publish เอง
1. Project settings → **Service accounts** → **Generate new private key** (ได้ไฟล์ .json)
2. เปิด `copy-key.html` ของแอปนี้ → เลือกไฟล์ → กดคัดลอก
3. GitHub repo นี้ → Settings → Secrets and variables → Actions → **New repository secret** → ชื่อ `FIREBASE_SA` → วาง → Add
4. แท็บ Actions → "Publish Firestore rules" → Run workflow

ห้ามส่งไฟล์กุญแจนี้ให้ใคร

## 3. ตั้งตัวเองเป็นแอดมิน (ครั้งเดียว)
1. เปิดแอป → ล็อกอินด้วย Google
2. Firebase Console → Firestore → `users` → เอกสารของคุณ → แก้ `role` เป็น `admin` → Update
3. ในแอป: เพิ่มเติม → **แอดมิน: รหัสปลดล็อกและราคา** → ตั้งราคา PromptPay และ LINE

## ขายรหัส Pro
ลูกค้าสแกน QR จ่ายเงิน → ส่งสลิปทาง LINE → แอดมินกด "ออกรหัส" → ส่งรหัสให้ลูกค้ากรอก (ใช้ได้ครั้งเดียว)

## อัปเดตแอป
แก้ไฟล์แล้วเปลี่ยน `CACHE = 'xl-vN'` ใน `sw.js` เป็นเลขถัดไป เพื่อให้มือถือโหลดเวอร์ชันใหม่
