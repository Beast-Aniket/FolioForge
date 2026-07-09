# 🚀 Deploying FolioForge

Follow this guide to deploy your Next.js application to Vercel or Netlify, and connect it to your Supabase and Razorpay backend services.

---

## 🛠️ Step 1: Database Setup (Supabase)

Before deploying, ensure your Supabase database schema is initialized:
1. Log in to your [Supabase Dashboard](https://supabase.com).
2. Open your project, click on the **SQL Editor** in the left sidebar.
3. Click **New Query**, copy the contents of the [schema.sql](file:///h:/portfolio%20builder/schema.sql) file in this repository, and click **Run**.
4. This will set up your tables (`profiles`, `portfolios`, `payments`), database triggers, index optimizations, and RLS policies.

---

## ☁️ Step 2: Deploying to Vercel (Recommended)

Vercel is the native platform for Next.js, offering automatic deployments, builds, and routing config.

### Option A: Import directly from GitHub
1. Commit and push your code to a GitHub repository:
   ```bash
   git add .
   git commit -m "feat: complete portfolio builder release"
   git remote add origin <your-repo-url>
   git branch -M main
   git push -u origin main
   ```
2. Log in to [Vercel](https://vercel.com) and click **Add New** -> **Project**.
3. Import your GitHub repository.
4. Add the **Environment Variables** (see list below).
5. Click **Deploy**. Vercel will build and launch your application!

### Option B: Deploy via Vercel CLI
If you want to deploy directly from your command line:
```bash
npm install -g vercel
vercel
```

---

## 🔒 Required Environment Variables

You must add the following variables in your deployment platform's configuration:

| Variable Name | Description | Example Location in Supabase/Razorpay |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project endpoint URL | Project Settings -> API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anon key for API queries | Project Settings -> API |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key for admin privileges | Project Settings -> API (Keep Private) |
| `RAZORPAY_KEY_ID` | Your Razorpay API Key ID | Razorpay Settings -> API Keys |
| `RAZORPAY_KEY_SECRET` | Your Razorpay API Secret | Razorpay Settings -> API Keys (Keep Private) |

---

## ⚡ Step 3: Google Auth & OAuth Configuration

To support Google OAuth login:
1. In the Google Cloud Console, add your deployed domain to the **Authorized Javascript Origins** and **Authorized Redirect URIs** under API Credentials:
   * **Authorized Javascript Origin:** `https://your-domain.vercel.app`
   * **Authorized Redirect URI:** `https://your-domain.vercel.app/auth/v1/callback`
2. In Supabase under **Authentication** -> **Providers** -> **Google**, fill in your Client ID and Client Secret.

---

## 💳 Step 4: Webhook Configuration (Razorpay)

To automatically record premium purchases:
1. In the Razorpay Dashboard, go to **Settings** -> **Webhooks**.
2. Add a new webhook targeting:
   `https://your-domain.vercel.app/api/razorpay/verify`
3. Select the `payment.captured` event.
