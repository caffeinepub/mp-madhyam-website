# Admin Panel Access Guide

## Problem
After logging in, users cannot see the Admin Panel link because the backend authorization system requires a special admin token.

## Solution

### Step 1: Find Your Admin Token
When you first deployed this website, you received a deployment URL that looked like:
https://your-site.caffeine.network/?caffeineAdminToken=abc123xyz456

The value after "caffeineAdminToken=" (e.g., "abc123xyz456") is your admin access token.

### Step 2: Add Token to Your Website URL
1. Copy your admin token
2. Go to your website
3. Add the token to the end of the URL using hash format:
   https://your-deployed-site.com#caffeineAdminToken=abc123xyz456

Example:
- Without token: https://mysite.caffeine.network
- With token: https://mysite.caffeine.network#caffeineAdminToken=abc123xyz456

### Step 3: Log In
1. Press Enter to load the page with the token in the URL
2. Click the Login button in the top-right corner
3. Complete the Internet Identity authentication

### Step 4: Access Admin Panel
After logging in, you should see an "Admin Panel" link in the header menu with a shield icon.

## Troubleshooting

### Admin Panel Link Not Showing
1. Open browser console (F12 or right-click > Inspect > Console tab)
2. Look for warning messages starting with "Admin access not granted"
3. The console will show if your token is detected
4. Make sure the URL hash includes caffeineAdminToken=YOUR_TOKEN
5. Log out and log in again with the token in the URL

### Lost Your Admin Token?
- Check your email for the deployment confirmation
- Check your browser history for the original deployment URL
- Look in your Caffeine account dashboard for deployment details

## What You Can Do in Admin Panel

Once you access the admin panel, you can:
- Upload/change website logo
- Edit moving ticker text and CM quote
- Add/edit/delete services
- Manage officers list
- Update About Us content
- Edit contact information

## Security Notes

- Your admin token is saved in your browser session after first use
- You only need to add it to the URL once
- Do not share your admin token with others
- Only admins can see the Admin Panel link
