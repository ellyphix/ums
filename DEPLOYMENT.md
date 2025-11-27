# Nexus Gym - Deployment Guide

This guide covers deploying the Nexus Gym application to Railway (recommended) and Render.

---

## 🚂 Option 1: Railway (RECOMMENDED - Easiest)

Railway is the best choice for this full-stack app as it requires minimal configuration.

### Prerequisites
- Railway account (free tier available at https://railway.app)
- Git repository with your code (GitHub recommended)
- Your project pushed to GitHub

### Step-by-Step Deployment

#### 1. **Create Railway Account**
- Go to https://railway.app
- Sign up with GitHub
- Authorize Railway to access your repositories

#### 2. **Create New Project**
- Click "New Project" 
- Select "Deploy from GitHub"
- Choose your Nexus Gym repository
- Select the branch to deploy (main/master)

#### 3. **Add PostgreSQL Database**
- Click "Add Service" in your Railway project
- Select "Database" → "PostgreSQL"
- Railway automatically configures it

#### 4. **Configure Environment Variables**
In your Railway project dashboard:
- Go to "Variables"
- Add these environment variables:
  ```
  NODE_ENV=production
  SESSION_SECRET=your-random-secret-key-here
  ```
- The `DATABASE_URL` will be automatically provided by Railway's PostgreSQL service

#### 5. **Configure Build & Deploy Settings**
- Go to "Settings"
- Build Command: `npm install && npm run db:push`
- Start Command: `npm run dev`

#### 6. **Deploy**
- Click "Deploy"
- Railway automatically deploys on every Git push
- Monitor logs in the dashboard

#### 7. **Seed Initial Data** (First time only)
- In Railway dashboard, open your app service
- Go to "Shell" tab
- Run: `npx tsx server/seed.ts`
- This creates admin, coach, and client test accounts

#### 8. **Access Your App**
- Railway provides a URL (e.g., `https://nexus-gym-prod.up.railway.app`)
- Your app is now live!

#### Login Credentials
```
Admin:  admin1@nexusgym.com / admin123
Coach:  coach1@nexusgym.com / coach123
Client: client1@nexusgym.com / client123
```

---

## 🎨 Option 2: Render

Render is also excellent and offers similar features.

### Prerequisites
- Render account (https://render.com)
- Git repository on GitHub
- Your project pushed to GitHub

### Step-by-Step Deployment

#### 1. **Create Render Account**
- Go to https://render.com
- Sign up with GitHub
- Authorize Render

#### 2. **Create PostgreSQL Database**
- Dashboard → "New +"
- Select "PostgreSQL"
- Choose name: `nexus-gym-db`
- Choose region closest to you
- Click "Create Database"
- Note the connection string (Internal Database URL)

#### 3. **Create Web Service**
- Dashboard → "New +"
- Select "Web Service"
- Connect your GitHub repository
- Configure:
  - **Name:** nexus-gym
  - **Environment:** Node
  - **Build Command:** `npm install && npm run db:push`
  - **Start Command:** `npm run dev`

#### 4. **Add Environment Variables**
In the Web Service settings, add:
```
NODE_ENV=production
SESSION_SECRET=your-random-secret-key-here
DATABASE_URL=[copy from PostgreSQL service]
```

#### 5. **Deploy**
- Click "Create Web Service"
- Render automatically deploys
- Wait for deployment to complete (2-3 minutes)

#### 6. **Seed Initial Data** (First time only)
- Once deployed, go to your Render service
- Click on "Shell" tab
- Run: `npx tsx server/seed.ts`

#### 7. **Access Your App**
- Render provides a URL (e.g., `https://nexus-gym.onrender.com`)
- Your app is now live!

---

## 🔧 Troubleshooting

### "Database Connection Failed"
- Verify `DATABASE_URL` is set correctly
- For Railway: Should auto-populate
- For Render: Copy from PostgreSQL service dashboard

### "Port Issues"
- The app binds to port 5000 by default
- Railway/Render automatically map this to 80/443

### "Seed Data Script Error"
- Ensure database is created first
- Check you've run `npm run db:push` successfully
- Try seed script again: `npx tsx server/seed.ts`

### "Hot Reload Not Working"
- This is normal in production
- Use platform's dashboard to view logs
- Redeploy with Git push

### "Stuck on Loading"
- Check platform logs for errors
- Verify environment variables are set
- Check database is running

---

## 📊 Performance Tips

1. **Enable Caching:** Both platforms support caching layers
2. **Monitor Usage:** Use platform dashboards to track metrics
3. **Scale Resources:** As users grow, upgrade database/server tier
4. **Set Up Alerts:** Configure notifications for downtime

---

## 🔐 Security Checklist

Before going live:
- [ ] Change `SESSION_SECRET` to a random, strong value
- [ ] Use HTTPS (automatic on Railway/Render)
- [ ] Verify no secrets in `.env.example`
- [ ] Enable backups for PostgreSQL
- [ ] Set up monitoring/alerts
- [ ] Review user roles and permissions

---

## 📱 Custom Domain

### Railway
1. Go to Project Settings
2. Click "Domain"
3. Add your custom domain
4. Update DNS records per Railway instructions

### Render
1. Go to Web Service Settings
2. Click "Custom Domains"
3. Add your domain
4. Update DNS records per Render instructions

---

## 💾 Database Backups

### Railway
- Automatic backups every 24 hours
- Restore from dashboard → Database → Backups

### Render
- Automatic backups included
- Access from Database settings

---

## 📈 Next Steps After Deployment

1. **Test All Features:**
   - Login with test accounts
   - Create new members/coaches
   - Test payments workflow
   - Verify lockers functionality

2. **Monitor Performance:**
   - Check dashboard for errors
   - Monitor database usage
   - Track response times

3. **Update Admin Accounts:**
   - Change default test account passwords
   - Create real admin accounts
   - Delete test accounts if needed

4. **Set Up Custom Domain:**
   - Point your domain to deployed app
   - Configure SSL certificates

---

## 🆘 Need Help?

- **Railway Docs:** https://docs.railway.app
- **Render Docs:** https://render.com/docs
- **Project Issues:** Check platform logs first, then review error messages

---

## 🚀 Quick Start Recap

**Railway (Recommended):**
```
1. Sign up at railway.app with GitHub
2. New Project → Deploy from GitHub
3. Add PostgreSQL database
4. Set environment variables
5. Deploy
6. Run seed script
7. Done! ✨
```

**Render:**
```
1. Sign up at render.com with GitHub
2. Create PostgreSQL database
3. Create Web Service from GitHub
4. Add environment variables
5. Deploy
6. Run seed script
7. Done! ✨
```

Both should be live in 5-10 minutes!
