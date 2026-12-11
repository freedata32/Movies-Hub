# MovieHub — Website + Admin Panel + APK

## 1. Firebase setup (free)
1. https://console.firebase.google.com par naya project banayein.
2. Build > Firestore Database > Create database (production mode).
3. Build > Authentication > Sign-in method > Email/Password enable karein, phir Users tab mein apna admin email/password add karein.
4. Firestore > Rules mein `firestore.rules` ki file paste karke Publish karein.
5. Project settings > Your apps > Web app (</>) add karein, jo config mile wo `public/firebase-config.js` mein paste karein.

## 2. Website chalana
- `public/index.html` = user wali site (APK ke andar yahi hai).
- Free hosting: Firebase Hosting, Netlify ya GitHub Pages par `public` folder upload karein.

## 3. APK banana (GitHub se)
1. Poora folder GitHub repo mein push karein (branch `main`).
2. Repo > Actions > "Build APK" chalayein (push par khud chalta hai).
3. Khatam hone par Artifacts se `moviehub-apk` download karein, andar `app-debug.apk` hai.

APK ke andar wohi website hai aur data Firebase se live aata hai. Admin panel mein movie add/edit/delete karte hi APK mein foran nazar aata hai, dobara APK banane ki zaroorat nahi.

## Zaroori baatein
- Video/download link aap ke apne hosted ya licensed content ke hon.
- Play Store ke liye debug ki jagah signed release build chahiye hoga.
