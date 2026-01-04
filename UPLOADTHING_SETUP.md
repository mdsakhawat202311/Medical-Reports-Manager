# UploadThing Setup Instructions (Free!)

UploadThing is a **completely free** file storage service built specifically for Next.js. The free tier includes:
- ✅ **2GB total storage**
- ✅ **Up to 100MB per file**
- ✅ **No credit card required**
- ✅ **No complex API setup**

## Quick Setup (5 minutes)

### Step 1: Create UploadThing Account

1. Go to [https://uploadthing.com/](https://uploadthing.com/)
2. Click **"Sign in with GitHub"** (or create an account)
3. No credit card needed - completely free!

### Step 2: Create an App

1. After signing in, click **"Create a new app"**
2. Enter a name (e.g., "MyMedical Reports")
3. Click **"Create App"**

### Step 3: Get Your API Keys

1. You'll see your app dashboard
2. Find the **"API Keys"** section
3. Copy both:
   - `UPLOADTHING_SECRET` (starts with `sk_live_...`)
   - `UPLOADTHING_APP_ID` (starts with a random string)

### Step 4: Configure Environment Variables

1. Open the `.env.local` file in your project
2. Replace the placeholder values:

```env
UPLOADTHING_SECRET=sk_live_your_actual_secret_key_here
UPLOADTHING_APP_ID=your_actual_app_id_here
```

### Step 5: Start Your App!

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000)

That's it! You're ready to upload medical reports! 🎉

## Features

- ✅ Drag and drop upload
- ✅ View uploaded files
- ✅ Download files
- ✅ Secure file storage
- ✅ No file size limits (up to 100MB per file)
- ✅ Automatic file type detection

## Need Help?

- [UploadThing Documentation](https://docs.uploadthing.com/)
- [UploadThing Discord](https://discord.gg/uploadthing)

## Security Note

⚠️ Never commit `.env.local` to version control!
