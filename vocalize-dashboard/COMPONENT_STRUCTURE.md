# Vocalize Dashboard - Component Structure

## Total Components: 10 Main Components

---

## 1. **VocalizeWebDashboard** (App.js)

**Contains:**
- Sidebar Navigation (7 menu items):
  - Dashboard
  - Plugin Settings
  - Interactions
  - Knowledge
  - Scraping
  - Billing
  - Help
- Top Header (breadcrumbs, report issue button, live monitor indicator)
- Main Content Area (dynamically renders pages)


---

## 2. **HomePage** (Inside App.js)

**Contains:**
- Hero section with title and description
- 3 KPI Cards:
  - Total Interactions
  - Avg Response Time
  - User Satisfaction
- 2 Chart Cards:
  - Interaction Volume (Area Chart - weekly data)
  - Peak Usage (Bar Chart - hourly data)
- Quick stats row (4 cards):
  - Voice Input
  - Text Input
  - Uptime
  - Additional metric
- Most Asked Questions section (top 5 questions)

---

## 3. **VoiceInteractionsPage** (Voice_Interactions.jsx)

**Contains:**
- Session list with 25 mock sessions
- Search bar (by Session ID or User ID)
- Status filters (Success, Has Callback, Has Exception)
- Sessions table with columns:
  - Session ID / User ID
  - Duration
  - Interactions count
  - Status badge
- Pagination (8 items per page)
- Session detail modal
- Report modal for issue reporting
- Export logs button

---

## 4. **KnowledgeBaseManagement** (Knowledge_Base.jsx)

**Contains:**
- 4 sample documents (PDF, DOCX, Web)
- Upload Document button
- Search bar for documents
- Document History table with columns:
  - Name
  - Details (type and size)
  - Date
  - State (status badge)
  - Delete button
- Document Detail Modal showing:
  - File information
  - Description
  - Metadata
- Toast notification for actions

---

## 5. **PluginSettings** (Plugin_Settings.jsx)

**Contains:**
- 3 tabs: Appearance, Functional, Integration

**Appearance Tab:**
- Widget Position selector (4 positions: bottom-left, bottom-right, top-left, top-right)
- Color scheme controls (Primary, Accent, Text colors)
- Size selector
- Animation selector
- Greeting message input
- Logo upload

**Functional Tab:**
- Voice input toggle
- Text input toggle
- Voice feedback toggle
- Voice selection dropdown (female-1, female-2, male-1, male-2)
- Transcript display toggle

**Integration Tab:**
- Embed code generator
- Copy-to-clipboard button

---

## 6. **SubscriptionBilling** (Subscription_Billing.jsx)

**Contains:**
- Current Plan Overview Card:
  - Plan name
  - Renewal date
  - Total consumption
  - Current cost
  - Projected cost
  - Upgrade and invoice buttons

- Payment Method Card:
  - Card icon
  - Masked card number
  - Update card button

- 3 Usage Progress Cards:
  - Assistant Queries progress
  - Knowledge Base Storage progress
  - Active Users progress

- Billing History Section:
  - 3 recent invoices
  - Invoice number, date, amount
  - Download PDF button

---

## 7. **SupportDocumentation** (Support_Documentation.jsx)

**Contains:**
- Support Request Form:
  - Subject input field
  - Description textarea
  - Priority selector (Normal, Urgent)
  - Submit button
  - Submission feedback icon

- Contact Information Cards:
  - Email contact
  - Phone contact
  - Response time info

---

## 8. **ScrapingPermissions** (Scraping_Permissions.jsx)

**Contains:**
- Access Control Rules Card:
  - Allowed Domains textarea (one domain per line)
  - Disallowed Paths textarea (supports glob patterns)
  - Helper text for format guidance
  - Save Configuration button
  - Save feedback

---

## 9. **UserManagement** (User_Management.jsx)

**Contains:**
- 5 mock users with roles (owner, admin, editor, viewer, support)
- 8 activity log entries

**Users Tab:**
- User list table with columns:
  - Name / Email
  - Role (color-coded badge)
  - Last Login
  - Status
  - 2FA indicator
  - Edit / Delete buttons
- Add new user button
- Search and filter controls (by name, role, status)

**Activity Tab:**
- Activity logs showing:
  - User name
  - Action performed
  - Timestamp
  - Action type icon
- Filter by date range
- Export activity logs button

---

## 10. **AnalyticsReportsPage** (Analytics_Reports_Page.jsx)

**Contains:**
- 4 Analytics Tabs: Overview, Usage, Performance, Geographic

**Overview Tab:**
- Usage metrics (DAU: 342, WAU: 1,856, MAU: 7,234)
- Session duration (4.3 min)
- Interactions per session (2.7)
- Trend indicators
- Device distribution pie chart

**Usage Tab:**
- Device breakdown (Desktop 56.2%, Mobile 35.2%, Tablet 8.6%)
- Geographic distribution
- User engagement metrics

**Performance Tab:**
- Average response time (3.2s)
- Performance breakdown:
  - STT time (0.8s)
  - RAG time (0.9s)
  - LLM time (1.2s)
  - TTS time (0.3s)
- Error rate (5.2%)
- Response time trend chart

**Geographic Tab:**
- Country-wise user distribution:
  - Pakistan (55.4%)
  - USA (22.5%)
  - UK (12.1%)
  - Canada (5.6%)

---

## Sub-Components Used

**KPICard:**
- Displays metric with icon, title, value, and trend indicator

**StatCard:**
- Shows statistics with icon, label, and value

**ChartCard:**
- Wrapper for chart visualizations with title and description

**StatusBadge:**
- Color-coded status indicator (Active or Processing)

**FilterItem:**
- Filter toggle buttons

---

**Total: 10 Main Components + 5 Sub-Components**
