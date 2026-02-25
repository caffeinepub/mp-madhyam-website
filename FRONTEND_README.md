# मध्यप्रदेश माध्यम (MP Madhyam)

A modern Hindi government website built on the Internet Computer with React, TypeScript, and Motoko backend.

## 🎨 Features

- **Modern Hindi Interface**: Full Hindi language support with Noto Sans Devanagari font
- **Government Color Scheme**: Saffron, Green, and Blue accents matching Indian government aesthetics
- **Moving Ticker**: Smooth scrolling announcement strip
- **CM Quote Section**: Prominent display of Chief Minister quotes
- **Dynamic Services**: Add, edit, delete, and reorder services
- **Officers Sidebar**: Display list of government officers with rankings
- **Multi-language Support**: Google Translate integration for accessibility
- **Admin Panel**: Complete content management system
- **Responsive Design**: Mobile-first approach with touch-friendly interface
- **Internet Identity**: Secure blockchain-based authentication

## 📋 Pages

1. **होम (Home)**: Features ticker, CM quote, services grid, and officers sidebar
2. **हमारे बारे में (About Us)**: Five sections - परिचय, लक्ष्य, उद्देश्य, पता, आवश्यक जानकारी
3. **हमारी सेवाएं (Services)**: Complete list of all services
4. **Service Detail**: Full information about individual services
5. **संपर्क करें (Contact)**: Address, phone, email, and office hours
6. **Admin Panel**: Protected admin interface for content management

## 🔐 Admin Panel Access

### First-Time Setup

1. Click "लॉग इन" in the header
2. Complete Internet Identity authentication
3. Enter your name when prompted
4. **First user is automatically assigned as admin**

### Admin Panel Features

The admin panel has 5 main sections:

#### 1. Site Settings
- **Logo URL**: Upload image to blob storage and paste URL
- **Ticker Text**: Edit the moving announcement strip
- **Chief Minister Quote**: Update the CM quote displayed on homepage
- **Employment Link URL**: External URL for "रोजगार और निर्माण" menu item

#### 2. Services Manager
- Add new services with title, short description, and detailed content
- Edit existing services
- Delete services
- Services are automatically ordered by display order
- Both title and short description are required

#### 3. Officers Manager
- Add officers with name and designation
- Edit officer information
- Remove officers
- Officers appear in the sidebar on the homepage

#### 4. About Us Sections
- Edit 5 predefined sections:
  - परिचय (Introduction)
  - लक्ष्य (Goals)
  - उद्देश्य (Objectives)
  - पता (Address)
  - आवश्यक जानकारी (Essential Info)
- Changes save independently for each section

#### 5. Contact Info
- Update address, phone number, and email
- All fields are required
- Changes appear immediately on the Contact page

## 🎨 Design System

### Color Palette
- **Primary (Saffron)**: `#FF9933` - Main brand color
- **Secondary (Green)**: `#138808` - Secondary accent
- **Accent (Blue)**: `#4A90E2` - Interactive elements
- **Background**: Clean white with subtle saffron tints

### Typography
- **Font**: Noto Sans Devanagari from Google Fonts
- **Purpose**: Optimized for Hindi/Devanagari script with excellent readability
- **Weights**: 400 (Regular), 500 (Medium), 600 (Semi-bold), 700 (Bold)

### Key Design Elements
- Smooth ticker animation with seamless loop
- Gradient decorative accents (primary → secondary → accent)
- Card hover effects with shadow and border transitions
- Responsive grid layouts (3 columns → 2 → 1)
- Touch-friendly buttons (min 44px tap targets)

## 🌐 Google Translate Integration

- Widget appears in header below main navigation
- Page language: Hindi (hi)
- Supported languages: English, Hindi, Marathi, Tamil, Telugu, Kannada, Malayalam, Gujarati, Punjabi, Bengali
- Website name "मध्यप्रदेश माध्यम" has `notranslate` class to preserve branding

## 🛠️ Development

### Commands

```bash
# Install dependencies
pnpm install

# Type checking
pnpm --filter '@caffeine/template-frontend' typescript-check

# Linting
pnpm --filter '@caffeine/template-frontend' lint

# Build
pnpm --filter '@caffeine/template-frontend' build:skip-bindings
```

### Project Structure

```
src/frontend/src/
├── components/
│   ├── ui/               # shadcn/ui components (read-only)
│   ├── admin/            # Admin panel components
│   │   ├── SiteSettingsManager.tsx
│   │   ├── ServicesManager.tsx
│   │   ├── OfficersManager.tsx
│   │   ├── AboutSectionsManager.tsx
│   │   └── ContactInfoManager.tsx
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Ticker.tsx
│   ├── OfficersSidebar.tsx
│   └── ProfileSetup.tsx
├── pages/
│   ├── HomePage.tsx
│   ├── AboutPage.tsx
│   ├── ServicesPage.tsx
│   ├── ServiceDetailPage.tsx
│   ├── ContactPage.tsx
│   └── AdminPanel.tsx
├── hooks/
│   ├── useQueries.ts     # React Query hooks for backend
│   ├── useActor.ts       # Backend actor (generated)
│   └── useInternetIdentity.ts
├── App.tsx               # Router setup
├── backend.d.ts          # TypeScript types (generated)
└── backend.ts            # Backend wrapper (generated)
```

## 🔄 Content Workflow

### Adding a New Service

1. Log in as admin
2. Navigate to Admin Panel → Services
3. Click "Add Service"
4. Fill in:
   - **Title**: Service name in Hindi
   - **Short Description**: Brief summary for cards
   - **Detailed Content**: Full service description
5. Click "Create"
6. Service appears immediately on homepage and services page

### Updating Site Settings

1. Admin Panel → Site Settings
2. Modify any field (logo URL, ticker, CM quote, employment link)
3. Click "Save Settings"
4. Changes reflect across the entire site

### Managing Officers

1. Admin Panel → Officers
2. Add officers in order of seniority (they appear numbered in sidebar)
3. Edit or remove as needed
4. Changes appear immediately in homepage sidebar

## 🚀 Deployment

The website is built on the Internet Computer blockchain:
- **Frontend**: Hosted on IC canister (immutable, fast)
- **Backend**: Motoko canister with stable storage
- **Authentication**: Internet Identity (no passwords)
- **Data Persistence**: All content stored permanently on-chain

## 📱 Responsive Behavior

### Desktop (lg+)
- Full navigation menu in header
- Officers sidebar fixed on right side
- 3-column services grid
- Horizontal ticker

### Tablet (md)
- Navigation menu in header
- 2-column services grid
- Officers sidebar below services

### Mobile (sm)
- Hamburger menu
- Single-column services grid
- Stacked layout for all sections
- Touch-optimized buttons

## 🎯 Accessibility

- Semantic HTML5 elements
- ARIA labels on interactive elements
- High contrast ratios (4.5:1+) for text
- Keyboard navigation support
- Focus visible states
- Touch targets minimum 44px
- Alt text on images (when added)

## 🔒 Security

- Admin-only routes protected at component level
- Backend enforces role-based access control
- First user auto-promoted to admin
- Internet Identity provides secure authentication
- No passwords or email required

## 💡 Tips for Admins

1. **Logo Upload**: Use blob storage component to upload logo, then copy URL to Site Settings
2. **Ticker Length**: Keep ticker text concise for better mobile experience
3. **Service Descriptions**: Write short descriptions (2-3 lines) for better card display
4. **Officer Order**: Officers appear in the order they're displayed in the table
5. **Content Updates**: All changes are instant - no publish/deploy needed

## 📄 License

Built with ❤️ using [caffeine.ai](https://caffeine.ai)

---

© 2026 मध्यप्रदेश माध्यम
