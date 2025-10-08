# SanMateo App v3.8.2 — SDK 55 (React Native 0.81.4, React 19.1.0)
Pasos:
```
cd app-expo
rm -rf node_modules package-lock.json
npm cache verify
npm install
npx expo-doctor --fix
npx expo install --check
npx expo start --clear
```
Si la red lo requiere: `npx expo start --tunnel`.
