# 🚀 Expense Splitter - Deployment Guide

## Your App is Ready! 🎉

**Location**: `D:\EXPENSES WEB\dist\`

**Files to Deploy**:
- ✅ `index.html` (Main app file)
- ✅ `manifest.json` (PWA manifest)
- ✅ `assets/index-2Ba6CxUV.css` (Styles)
- ✅ `assets/index-ancdB8BB.js` (App logic)

## 🔥 Firebase Deployment

### Option 1: Firebase Console (Manual Upload)
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project: `expenses-web-6cbad`
3. Click **Hosting** in sidebar
4. Click **Deploy** or **Upload files**
5. Upload all files from the `dist` folder

### Option 2: Firebase CLI (if disk space allows)
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Deploy
firebase deploy
```

## ⚡ Quick Alternatives (30 seconds)

### Netlify Drop
1. Go to: https://netlify.com/drop
2. Drag the entire `dist` folder
3. Get instant live URL

### Vercel
1. Go to: https://vercel.com
2. Sign up/login
3. Upload `dist` folder

## 📱 Your App Features

✅ Smart expense splitting
✅ Optimized debt calculation  
✅ Mobile responsive design
✅ Data persistence
✅ Professional UI
✅ PWA ready

## 🎯 Test Your Deployed App

Try this scenario:
1. Add participants: Alice, Bob, Charlie
2. Add expenses:
   - Dinner: ₹300 (Alice paid)
   - Movie: ₹150 (Bob paid)
   - Taxi: ₹90 (Alice paid)
3. Result: Charlie owes Alice ₹180, Bob owes Alice ₹30

Your expense splitter is production-ready! 🚀
