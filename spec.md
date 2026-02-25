# मध्यप्रदेश माध्यम - UI/UX Fixes and Layout Adjustments

## Current State

The website is fully functional with all requested features:
- PDF management system (कर्मचारी संपत्ति, ग्रेडेशन सूची, टेंडर)
- Admin panel with all content management capabilities
- Officers sidebar with photos
- Services section with icons
- Header with logo and navigation
- All Hindi content properly displayed

However, there are several UI/UX issues that need to be fixed:
1. PDF view/download buttons not working correctly (downloading in wrong format)
2. Admin panel access instructions visible to public users
3. Header subtitle placement needs adjustment
4. Officers section layout needs spacing fixes
5. Services section needs better vertical spacing

## Requested Changes (Diff)

### Add
- Proper PDF Content-Type and Content-Disposition handling for inline viewing
- Subtitle "मध्यप्रदेश सरकार का उपक्रम" directly below logo in header

### Modify
1. **PDF Pages (Critical Fix)**:
   - View button: Open PDF inline in new tab (not trigger download)
   - Download button: Ensure proper PDF format and filename preservation
   - Apply to: EmployeeAssetsPage, GradationListPage, TenderPage

2. **Header Component**:
   - Move subtitle from HomePage hero section to Header
   - Display subtitle below "मध्यप्रदेश माध्यम" near logo
   - Ensure it appears on all pages consistently

3. **HomePage Layout**:
   - Reduce top padding/margin on "हमारी सेवाएं" section
   - Adjust Officers sidebar positioning (move higher, reduce downward shift)
   - Improve vertical balance between CM quote and Officers section

### Remove
- Admin panel access instructions (Alert banner on HomePage)
- Centrally placed "मध्यप्रदेश सरकार का उपक्रम" text from HomePage hero section

## Implementation Plan

### 1. Fix PDF View/Download (Critical)
- Update all three PDF pages with proper link handling
- View button: Use `target="_blank"` without `download` attribute for inline viewing
- Download button: Keep `download` attribute with proper filename
- Ensure backend serves PDFs with correct Content-Type: application/pdf

### 2. Remove Admin Instructions
- Delete Alert banner (lines 35-90 in HomePage.tsx)
- Remove Info icon import if not used elsewhere

### 3. Header Subtitle Placement
- Add subtitle text in Header component below the logo/title
- Style it as smaller, muted text
- Make it part of the header structure (not homepage-specific)
- Remove subtitle from HomePage hero section

### 4. Officers Section Layout
- Reduce top margin/padding on officers sidebar
- Adjust sticky positioning offset
- Ensure proper alignment with CM quote section
- Maintain responsive behavior

### 5. Services Section Spacing
- Reduce top padding on services section container
- Adjust margin-top to bring section higher
- Keep all content and functionality intact

## UX Notes

**PDF Viewing Behavior:**
- "देखें" button should open PDF directly in browser (inline viewing)
- "डाउनलोड करें" button should download the PDF file
- Both must maintain proper PDF format (no conversion)

**Header Consistency:**
- Subtitle should appear on all pages (not just home)
- Should be part of header identity, not hero section
- Must maintain responsive scaling

**Homepage Balance:**
- Officers should appear alongside CM quote (right side)
- Services section should start higher for better visual flow
- All spacing adjustments should be CSS-only (no content changes)

**Admin Access:**
- Instructions should not be publicly visible
- Admin panel discovery should be through documentation/deployment notes
- Keep console.warn for developer troubleshooting
