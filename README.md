
# 🧭 מתכנן טיולים – גרסת מובייל (PWA)

זה הפרויקט שלך כ־PWA שאפשר להתקין למסך הבית באנדרואיד ו־iOS. אם תרצה APK, יש בהמשך הסבר עם Capacitor.

## מבנה הפרויקט
- `index.html` — האפליקציה שלך (נוצר מהקובץ המקורי).
- `manifest.webmanifest` — הגדרות התקנה לאפליקציה.
- `sw.js` — Service Worker ל־Offline.
- `icons/` — אייקונים למסך הבית.

## איך מריצים מקומית
פתח תיקייה זו ב־VS Code והריץ שרת סטטי (למשל עם Python):
```bash
cd trip-planner-mobile
python -m http.server 8080
```
ואז גלוש ל־ http://localhost:8080

## דיפלוי דרך GitHub Pages
1. צור רפו חדש ב־GitHub בשם `trip-planner-mobile`.
2. הרץ:
   ```bash
   git init
   git remote add origin https://github.com/<USER>/trip-planner-mobile.git
   git add .
   git commit -m "first mobile PWA"
   git branch -M main
   git push -u origin main
   ```
3. ב־GitHub: כנס ל־**Settings → Pages** ובחר **Deploy from a branch**, ענף `main`, תיקייה `/root`.
4. הכתובת תהיה בסגנון: `https://<USER>.github.io/trip-planner-mobile/`
   תכנס מהטלפון → תופיע הצעת התקנה למסך הבית.

## יצירת APK/IPA עם Capacitor (אופציונלי)
1. ודא שיש לך Node.js מותקן.
2. הרץ:
   ```bash
   npm init -y
   npm i -D @capacitor/cli
   npm i @capacitor/core
   npx cap init "Trip Planner" "com.example.tripplanner" --web-dir=.
   npx cap add android
   npx cap copy
   npx cap open android
   ```
3. Android Studio ייפתח ותוכל לבנות APK/Bundle.

> טיפים:
> - האפליקציה שומרת ב־localStorage, אז היא עובדת גם בלי אינטרנט.
> - אם שינית קבצים סטטיים, הרץ שוב `npx cap copy` לפני Build.

בהצלחה 🚀
