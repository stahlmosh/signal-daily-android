# Signal Daily for Android

A native Android app (Capacitor) with the full comic UI bundled inside it. It reads news from **your own Signal Daily server** (the Node app in `signal-daily.zip`), so run that somewhere your phone can reach.

## 1. Get the APK (no Android Studio needed)
1. Create a free GitHub account and a new **private** repository.
2. Upload everything in this folder to it (`git push`, or drag the files into the web uploader; include the hidden `.github` folder).
3. Open the repo's **Actions** tab, pick **Build Android APK**, press **Run workflow**.
4. After about 5 minutes, open the finished run and download **signal-daily-apk** (a zip containing `app-debug.apk`).
5. Copy the APK to your phone, open it, and allow "Install unknown apps" when asked.

### Or build on a PC with Android Studio
Install Node 20+ and Android Studio, then:
```
npm install
npm run sync
npx cap open android      # press Run, or Build > Build APK(s)
```

## 2. Run the server
Unzip `signal-daily.zip` on a PC (or a host such as Render, Fly.io or a small VPS), then `npm install && npm start`.
- Same Wi-Fi, PC as server: use `http://<PC-LAN-IP>:3000` (for example `http://192.168.1.20:3000`). The PC must be on for updates, and the 7:00 and 19:00 refresh only runs while it is on.
- Hosted server: use its `https://` address. This is what you want if the phone should get fresh news anywhere, any time.

## 3. First launch
The app opens on **More**. Type your server address, press **Save and connect**, turn on **Notify me** (allow notifications). You get a Top 5 reminder at 7:05 and 19:05, and a ping when a refresh finds new stories while the app is open.

## Notes
- Debug APKs are fine for your own phone. For the Play Store you would need a signed release build and your own app id in `capacitor.config.json`.
- After changing the web files in `web/`, run `npm run sync` (or push again) to rebuild.
- Android may delay reminders on aggressive battery-saver settings. Exempt Signal Daily from battery optimisation if they arrive late.

## Phone push alerts (optional)
See EXTRAS.md in the server project, section 3. It adds `google-services.json` to `android/app/` in this repo and a Firebase key to the server.
