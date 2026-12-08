# Medielixir Health Hub

copy this repo:
https://github.com/shariksosync/medielixir-health-hub

initial prompt was:

Build a modern, premium, fully responsive, and dynamic frontend-only portfolio website with a complete Admin Dashboard for a healthcare and digital health services startup named Medielixir.

The website must have a professional healthcare technology identity, beautiful UI/UX, functional interactions, dynamic content management, and dedicated legal pages.

---

1. CLIENT INFORMATION

- Business Name: Medielixir
- Contact Person: RAMPRASAD KRISHNARAJ BHAT
- Address: Mumbai, Maharashtra, India
- Phone: 9876543210
- Email: support@medielixir.com

Business Description:

"Medielixir is working in the field of healthcare and digital health services. Medielixir is into organizing medical camps, patient care and medication management, emergency safety support, and continuing medical education programs for patients, doctors, and healthcare communities."

---

2. TECHNICAL REQUIREMENTS

Technology Stack

Use ONLY:

- React.js
- Vite
- Tailwind CSS
- JavaScript
- React Router DOM (`react-router-dom`)
- HTML5
- CSS3

Frontend-Only Architecture

- Do NOT connect any backend.
- Do NOT connect any database.
- Do NOT use Supabase.
- Do NOT use Firebase.
- Do NOT use MongoDB.
- Do NOT use MySQL.
- Do NOT create API integrations.
- Do NOT use any external UI component libraries.
- Do NOT use Bootstrap.
- Do NOT use Material UI.
- Do NOT use Shadcn UI.
- Do NOT use icon libraries.
- Do NOT use TypeScript.
- Do NOT use Next.js.

Use React Context API, React Hooks, and localStorage for application state and persistence.

Use inline SVG icons or CSS-created icons.

Use realistic, pre-populated mock data for all modules.

State Management and Persistence

Create a centralized application state using React Context.

All admin-managed content must synchronize automatically with the public website.

Whenever an admin adds, edits, deletes, or updates content, changes must immediately appear on the public website without requiring a manual refresh.

Use localStorage to persist:

- Website content
- Services
- Medical camps
- Healthcare programs
- Gallery images
- Testimonials
- Statistics
- Website settings
- Social media links
- Contact enquiries
- Admin authentication session
- Admin profile and demo password

Ensure data remains available after page reloads.

Provide default mock data when localStorage is empty.

---

3. DESIGN AND BRANDING

Create a premium healthcare technology brand identity.

Color Palette

- Primary Dark Teal: `#087F8C`
- Secondary Healthcare Blue: `#1769AA`
- Accent Green: `#35A77C`
- Light Background: `#F4FAFB`
- White: `#FFFFFF`
- Dark Text: `#183B45`
- Muted Text: `#71858C`

Design Style

- Modern healthcare technology aesthetic.
- Clean and minimal layouts.
- Professional typography.
- Soft shadows.
- Rounded cards.
- Subtle gradients.
- Ample white space.
- Smooth hover transitions.
- Elegant buttons.
- Premium image presentation.
- Fully mobile-responsive design.

The website should look like a professional digital healthcare startup, not a traditional hospital website.

Maintain consistent branding throughout the public website and admin dashboard.

---

4. PUBLIC WEBSITE STRUCTURE

Create a beautiful, dynamic, single-page portfolio website with dedicated routes for legal pages and admin pages.

4.1 Sticky Header / Navigation

Create a modern sticky navigation bar.

Include:

- Custom Medielixir logo with healthcare-inspired symbol.
- Home
- About Us
- Services
- Medical Camps
- Programs
- Gallery
- Contact Us
- Get in Touch CTA button.

Requirements:

- Smooth scrolling navigation.
- Responsive hamburger menu.
- Sticky header on scroll.
- Active navigation indication.
- Professional hover effects.

4.2 Hero Section

Create a visually impressive, full-width healthcare banner section.

IMPORTANT: Include a large, high-quality healthcare banner image. Do not leave the hero section without an image.

Suggested imagery:

- Doctors consulting patients.
- Healthcare professionals working together.
- Digital healthcare consultation.
- Medical professionals helping communities.

Use a subtle dark teal/blue overlay.

Hero Content

Small heading:

YOUR HEALTH, OUR PRIORITY

Main Heading:

Empowering Better Healthcare Through Innovation & Care

Description:

Medielixir brings together healthcare services, patient support, emergency safety solutions, and medical education to build healthier communities.

CTA Buttons:

1. Explore Our Services
2. Contact Us

Hero Quick Statistics

Display an attractive editable statistics bar:

- Medical Camps Organized
- Patients Supported
- Healthcare Programs
- Medical Professionals Connected

Admin must be able to manage the heading, description, banner image, CTA buttons, and quick statistics.

4.3 About Us Section

Heading: About Medielixir

Description:

Medielixir is a healthcare and digital health services initiative focused on making healthcare more accessible, organized, and effective. We work towards improving patient care, supporting healthcare professionals, promoting medical awareness, and strengthening community healthcare through innovative initiatives.

Create four attractive content blocks:

1. Who We Are
2. Our Mission
3. Our Vision
4. Our Commitment

Include a professional healthcare image.

All content and images must be editable from the admin panel.

4.4 Our Services Section

Create six interactive service cards.

Each card should include:

- Service image.
- Service title.
- Short description.
- Learn More button.
- Details modal with complete description.

Services

1. Medical Camps
   - Organizing healthcare camps.
   - Health screening initiatives.
   - Community medical awareness.
   - Preventive healthcare programs.

2. Patient Care & Medication Management
   - Patient care coordination.
   - Medication management support.
   - Healthcare assistance.
   - Patient awareness and guidance.

3. Emergency Safety Support
   - Emergency preparedness awareness.
   - Safety support initiatives.
   - Emergency response coordination information.
   - Community safety awareness.

4. Continuing Medical Education (CME)
   - Medical education programs.
   - Doctor training initiatives.
   - Healthcare workshops.
   - Professional knowledge-sharing programs.

5. Digital Health Services
   - Digital healthcare initiatives.
   - Healthcare information management.
   - Technology-enabled patient support.

6. Healthcare Community Programs
   - Community health awareness.
   - Patient education.
   - Healthcare professional engagement.

Admin must be able to add, edit, delete, activate and deactivate services.

4.5 Digital Ecosystem Banner – App & LMS Showcase

Create a premium, modern digital ecosystem section highlighting Medielixir's upcoming digital platforms.

This section is important and should have a distinctive design.

Create two separate feature cards.

Card 1: Medielixir Patient App

Title: Medielixir Patient App

Description:

"Your healthcare companion, designed to make patient support, healthcare information, and care management more accessible."

Display:

- Android App – Coming Soon
- iOS App – Coming Soon
- Early Access CTA

Use attractive smartphone mockup visuals created with CSS or HTML.

Card 2: Doctor Education LMS Portal

Title: Doctor Education LMS Portal

Description:

"An online learning platform designed to support doctors and healthcare professionals through continuing medical education and professional development programs."

Display:

- Online Medical Learning
- Professional Education
- CME Programs
- Access Portal CTA

The Access Portal button should be manageable through the admin panel.

Since no actual application or LMS backend is included, use editable placeholder URLs and clearly indicate Coming Soon wherever appropriate.

Admin should manage:

- Patient App heading.
- Patient App description.
- Android availability/status.
- iOS availability/status.
- Early Access button text and URL.
- LMS heading.
- LMS description.
- LMS button text and URL.
- Section visibility.

4.6 Why Choose Medielixir

Create six attractive icon-based benefit cards:

1. Patient-Centered Approach
2. Community Healthcare Focus
3. Professional Medical Education
4. Accessible Healthcare Support
5. Innovative Digital Health Solutions
6. Commitment to Better Healthcare

Use inline SVG or CSS icons.

Admin must be able to edit, add, delete, and reorder benefit items.

4.7 Medical Camps Section

Create a dynamic medical camps showcase.

Each camp card must display:

- Camp Image.
- Camp Title.
- Location.
- Date.
- Short Description.
- Status badge (Upcoming / Completed).
- View Details button.

Add 4–6 realistic mock medical camp records.

View Details should open a modal with complete camp information.

Include a View All Medical Camps CTA.

Admin must be able to add, edit, delete, and update camp status.

4.8 Healthcare Programs Section

Showcase healthcare initiatives.

Include mock programs:

- Community Health Awareness Program.
- Preventive Healthcare Initiative.
- Patient Support Program.
- Doctor Education Workshop.
- Medication Awareness Program.

Each card should include:

- Image.
- Program title.
- Description.
- Learn More button.

Admin must manage all program records.

4.9 Animated Statistics Section

Create a visually attractive statistics section with animated counting effects.

Initial mock statistics:

- 50+ Medical Camps.
- 5,000+ Patients Reached.
- 100+ Healthcare Professionals.
- 25+ Healthcare Programs.

All numbers, labels, and symbols must be editable through the admin panel.

4.10 Gallery Section

Create a responsive healthcare photo gallery.

Categories:

- All
- Medical Camps
- Workshops
- Community

Requirements:

- Category filtering.
- Image hover effects.
- Click-to-view image modal.
- Responsive grid layout.
- Attractive image presentation.

Admin must be able to add, edit, delete, activate, and deactivate images using image URLs.

4.11 Testimonials Section

Create a professional testimonial section with 4–5 fictional sample testimonials.

Each testimonial should include:

- Person Name.
- Designation.
- Testimonial.
- Profile Image.

Clearly treat initial testimonials as demo content.

Use responsive cards or a simple carousel.

Admin must be able to add, edit, delete, activate, and deactivate testimonials.

4.12 Contact Section

Display:

Business Name: Medielixir

Contact Person: RAMPRASAD KRISHNARAJ BHAT

Address: Mumbai, Maharashtra, India

Phone: 9876543210

Email: support@medielixir.com

Add clickable contact links:

- Phone: `tel:9876543210`
- Email: `mailto:support@medielixir.com`

Contact Form

Fields:

- Full Name.
- Email Address.
- Phone Number.
- Subject.
- Message.

Requirements:

- Frontend validation.
- Required field validation.
- Email format validation.
- Success toast notification.
- Clear form after successful submission.
- Automatically save enquiries to localStorage.
- Enquiries must appear in the Admin Dashboard.

Do not connect an external email service.

4.13 Footer & Legal Pages

Create a premium four-column footer.

Column 1: Brand

- Medielixir Logo.
- Short business description.

Column 2: Quick Links

- Home.
- About Us.
- Services.
- Medical Camps.
- Programs.
- Gallery.
- Contact Us.

Column 3: Our Services

- Medical Camps.
- Patient Care.
- Emergency Safety Support.
- CME Programs.
- Digital Health Services.

Column 4: Contact Information

- Mumbai, Maharashtra, India.
- 9876543210.
- support@medielixir.com.
- Social media links.

Bottom Footer Bar

Display:

Copyright © 2026 Medielixir. All Rights Reserved.

Include these links:

- Privacy Policy → `/privacy-policy`
- Terms of Use → `/terms-of-use`
- Admin Login → `/admin/login`

The Admin Login link should be subtle and placed in the bottom footer bar.

Privacy Policy Page

Create a separate professional Privacy Policy page.

Route: `/privacy-policy`

Include structured sections:

- Introduction.
- Information We Collect.
- How Information Is Used.
- Data Protection.
- Third-Party Services.
- Cookies and Local Storage.
- User Rights.
- Contact Information.
- Policy Updates.

Use clear, professional language appropriate for a healthcare-related business.

Do not falsely claim certifications, security standards, or regulatory compliance.

Terms of Use Page

Create a separate Terms of Use page.

Route: `/terms-of-use`

Include:

- Introduction.
- Website Usage.
- Healthcare Information Disclaimer.
- Medical Advice Disclaimer.
- Digital Services.
- Intellectual Property.
- Limitation of Liability.
- External Links.
- Changes to Terms.
- Contact Information.

Important: Clearly mention that website content is for general informational purposes and is not a substitute for professional medical advice, diagnosis, or treatment.

Both legal pages must have the same branding, header, and footer as the public website.

Admin should be able to manage the legal page content through the admin panel if possible.

---

5. COMPLETE ADMIN PANEL

Admin panel base route:

`/admin`

Create a fully functional frontend-only admin dashboard.

5.1 Admin Authentication

Login route:

`/admin/login`

Demo credentials:

Username: `admin`

Password: `Admin@123`

Requirements:

- Username and password fields.
- Show/hide password option.
- Login validation.
- Error message for incorrect credentials.
- Persist demo login session in localStorage.
- Redirect to `/admin/dashboard` after successful login.
- Protect all admin routes.
- Redirect unauthenticated users to `/admin/login`.
- Logout should clear the session and redirect to login.

Do not implement real authentication or connect an external authentication service.

Clearly treat this as demo authentication, not production-grade security.

5.2 Admin Dashboard Layout

Create a premium SaaS-style admin dashboard.

Sidebar

Include:

- Dashboard.
- Website Settings.
- Hero Management.
- About Us & Why Choose Us.
- Services.
- Medical Camps.
- Healthcare Programs.
- Digital Ecosystem.
- Gallery.
- Testimonials.
- Statistics.
- Enquiries.
- Legal Pages.
- Admin Profile.
- Logout.

Header

Include:

- Sidebar toggle.
- Dashboard page title.
- Admin profile dropdown.
- View Website link.
- Logout option.

Dashboard Overview Cards

Display:

- Total Services.
- Total Medical Camps.
- Total Programs.
- Total Gallery Images.
- Total Testimonials.
- Total Enquiries.

Additional Dashboard Content

- Recent Enquiries Table.
- Recent Activity.
- Quick Action Buttons.
- Enquiry Status Overview.

All figures must be generated from mock data and current application state.

---

6. ADMIN MANAGEMENT MODULES

All modules must have working CRUD functionality and automatically synchronize changes with the public website.

Module 1: Website Settings & Social Links

Admin can manage:

- Business Name.
- Logo Text.
- Contact Person.
- Phone Number.
- Email.
- Address.
- Website Description.
- Footer Copyright Text.
- Facebook URL.
- Instagram URL.
- LinkedIn URL.
- YouTube URL.

Module 2: Hero Management

Admin can edit:

- Small Heading.
- Main Heading.
- Description.
- Banner Image URL.
- Primary Button Text.
- Primary Button Link.
- Secondary Button Text.
- Secondary Button Link.
- Hero Statistics.

Module 3: About Us & Why Choose Us Management

Admin can manage:

- About Us Content.
- Who We Are.
- Mission.
- Vision.
- Commitment.
- About Image URL.

Why Choose Us management:

- Add benefits.
- Edit benefits.
- Delete benefits.
- Change benefit titles.
- Change descriptions.
- Change SVG icon identifiers.
- Reorder benefits.
- Activate/deactivate benefits.

Module 4: Services Management

Admin can:

- Add services.
- Edit services.
- Delete services.
- Change service images.
- Update descriptions.
- Add detailed service content.
- Activate/deactivate services.
- Reorder services.

Module 5: Medical Camps Management

Admin can:

- Add medical camps.
- Edit medical camps.
- Delete medical camps.
- Update dates.
- Update locations.
- Change images.
- Change descriptions.
- Update Upcoming/Completed status.
- Activate/deactivate camps.

Module 6: Healthcare Programs Management

Admin can:

- Add programs.
- Edit programs.
- Delete programs.
- Update descriptions.
- Change images.
- Activate/deactivate programs.
- Reorder programs.

Module 7: Digital Ecosystem Management

Manage Patient App and Doctor Education LMS sections.

Admin can:

- Edit Patient App title.
- Edit Patient App description.
- Manage Android availability.
- Manage iOS availability.
- Edit Early Access CTA.
- Edit Early Access URL.
- Edit LMS title.
- Edit LMS description.
- Edit LMS CTA.
- Edit LMS URL.
- Manage visibility of both cards.

Module 8: Gallery Management

Admin can:

- Add images using image URLs.
- Edit image details.
- Delete images.
- Assign categories.
- Activate/deactivate images.
- Reorder images.

Module 9: Testimonials Management

Admin can:

- Add testimonials.
- Edit testimonials.
- Delete testimonials.
- Manage names.
- Manage designations.
- Manage testimonial content.
- Manage profile image URLs.
- Activate/deactivate testimonials.

Module 10: Statistics Management

Admin can edit:

- Medical Camps Organized.
- Patients Supported.
- Healthcare Professionals.
- Healthcare Programs.

Allow updating both numerical values and labels.

Module 11: Enquiry Management

Display all contact form submissions in a professional data table.

Columns:

- Enquiry ID.
- Name.
- Email.
- Phone.
- Subject.
- Message.
- Date.
- Status.
- Actions.

Admin functionality:

- View enquiry details in a modal.
- Search enquiries.
- Filter by status.
- Change status.
- Delete enquiries.
- Show empty state when there are no enquiries.

Status options:

- New.
- Contacted.
- Resolved.

Module 12: Legal Pages Management

Admin can manage:

- Privacy Policy content.
- Terms of Use content.
- Section headings.
- Page visibility.

Changes must reflect on the respective public legal pages.

Module 13: Admin Profile & Password

Admin can:

- View profile.
- Update display name.
- Update username.
- Change demo password.
- Save updated profile information.
- Logout.

Store demo profile and password changes in localStorage.

---

7. ADMIN PANEL DESIGN

Create a professional SaaS dashboard.

Design requirements:

- Collapsible sidebar.
- Responsive mobile sidebar.
- Clean white content areas.
- Light grey background.
- Teal primary buttons.
- Professional tables.
- Modern forms.
- Dashboard statistics cards.
- Search and filter controls.
- Confirmation dialogs for delete operations.
- Success and error notifications.
- Empty states.
- Loading states where appropriate.
- Responsive modals.

Use only React, Tailwind CSS, JavaScript and native CSS.

---

8. DYNAMIC CONTENT SYNCHRONIZATION

THIS IS ONE OF THE MOST IMPORTANT REQUIREMENTS.

The public website and admin dashboard must share the same centralized application state.

Use React Context API for global state management.

Use localStorage for persistence.

Expected workflow:

1. Admin logs in.
2. Admin opens a management module.
3. Admin creates, edits, or deletes content.
4. Application state updates immediately.
5. localStorage is updated.
6. Public website automatically displays the latest content.
7. Changes remain after browser reload.

Apply this functionality to:

- Website Settings.
- Hero Section.
- About Us.
- Why Choose Us.
- Services.
- Medical Camps.
- Healthcare Programs.
- Digital Ecosystem.
- Gallery.
- Testimonials.
- Statistics.
- Legal Pages.
- Social Media Links.

Implement centralized storage utilities to prevent inconsistent data.

Use safe localStorage parsing and fallback mock data.

Do not hardcode public website content separately from admin-managed content.

---

9. MOCK DATA REQUIREMENTS

Prepopulate the application with realistic sample records.

Include:

- 6 services.
- 5 medical camps.
- 5 healthcare programs.
- 8 gallery images.
- 5 testimonials.
- 4 statistics.
- 5 sample enquiries.
- 6 Why Choose Us benefits.
- Digital Ecosystem sample content.

All sample testimonials and enquiries must be clearly treated as demo records.

Use realistic healthcare-related images from publicly accessible image URLs.

All image URLs must be editable from the admin panel.

Implement fallback images if an image fails to load.

---

10. PROJECT STRUCTURE

Organize the application professionally.

Suggested folder structure:

src/
- components/
  - Header.jsx
  - Footer.jsx
  - Hero.jsx
  - About.jsx
  - Services.jsx
  - DigitalEcosystem.jsx
  - WhyChooseUs.jsx
  - MedicalCamps.jsx
  - Programs.jsx
  - Statistics.jsx
  - Gallery.jsx
  - Testimonials.jsx
  - Contact.jsx
  - Modal.jsx
  - Toast.jsx
  - ImageWithFallback.jsx

- pages/
  - Home.jsx
  - PrivacyPolicy.jsx
  - TermsOfUse.jsx
  - NotFound.jsx

- admin/
  - AdminLogin.jsx
  - AdminLayout.jsx
  - Dashboard.jsx
  - WebsiteSettings.jsx
  - HeroManagement.jsx
  - AboutManagement.jsx
  - ServicesManagement.jsx
  - CampsManagement.jsx
  - ProgramsManagement.jsx
  - DigitalEcosystemManagement.jsx
  - GalleryManagement.jsx
  - TestimonialsManagement.jsx
  - StatisticsManagement.jsx
  - EnquiriesManagement.jsx
  - LegalPagesManagement.jsx
  - AdminProfile.jsx

- context/
  - AppContext.jsx

- data/
  - mockData.js

- utils/
  - storage.js

- App.jsx
- main.jsx
- index.css

You may adjust the structure if required, but keep the project modular, reusable, and easy to maintain.

---

11. ROUTING STRUCTURE

Use React Router DOM.

Public routes:

- `/` – Home.
- `/privacy-policy` – Privacy Policy.
- `/terms-of-use` – Terms of Use.

Admin routes:

- `/admin/login` – Admin Login.
- `/admin/dashboard` – Dashboard.
- `/admin/settings` – Website Settings.
- `/admin/hero` – Hero Management.
- `/admin/about` – About Us & Why Choose Us.
- `/admin/services` – Services Management.
- `/admin/camps` – Medical Camps Management.
- `/admin/programs` – Healthcare Programs Management.
- `/admin/digital-ecosystem` – App & LMS Management.
- `/admin/gallery` – Gallery Management.
- `/admin/testimonials` – Testimonials Management.
- `/admin/statistics` – Statistics Management.
- `/admin/enquiries` – Enquiry Management.
- `/admin/legal-pages` – Legal Pages Management.
- `/admin/profile` – Admin Profile.

Implement protected routes for every admin page.

Ensure unknown routes show a professional 404 page.

---

12. QUALITY CHECKLIST

Before completing the project, verify all the following:

Public Website

- All sections render correctly.
- Hero banner image is visible.
- Navigation works.
- Responsive hamburger menu works.
- Service details modals work.
- Medical camp details modals work.
- Gallery category filters work.
- Gallery image preview works.
- Statistics display correctly.
- Contact form validation works.
- Enquiries save to localStorage.
- Footer links work.
- Privacy Policy page works.
- Terms of Use page works.
- Admin Login footer link works.

Admin Dashboard

- Admin login works.
- Incorrect credentials show errors.
- Admin session persists after reload.
- Protected routes work.
- Sidebar navigation works.
- All CRUD operations work.
- Search and filtering work.
- Delete confirmation dialogs work.
- Enquiry status updates work.
- Profile and password updates work.
- Logout works.
- All changes synchronize with the public website.

Technical Quality

- No missing components.
- No broken links.
- No unnecessary dependencies.
- No database or backend connections.
- No console errors.
- No layout overflow.
- No broken images without fallback.
- Proper semantic HTML.
- Correct image alt attributes.
- Responsive across desktop, tablet, and mobile.

---

13. FINAL EXECUTION INSTRUCTIONS

IMPORTANT:

1. Build the entire working application, not just a homepage preview.
2. Do not skip any public website section.
3. Do not skip any admin management module.
4. Implement functional CRUD operations everywhere required.
5. Ensure all admin-managed content reflects immediately on the public website.
6. Use realistic mock data.
7. Use localStorage for frontend persistence.
8. Do not create any backend.
9. Do not connect any database.
10. Use React + Vite + Tailwind CSS + React Router DOM only, with native JavaScript and CSS.
11. Include the Patient App and Doctor Education LMS showcase.
12. Include dedicated Privacy Policy and Terms of Use pages.
13. Include Admin Login in the footer.
14. Use the exact Medielixir business information provided above.
15. Ensure the website looks premium and professionally designed.
16. Make every visible button and interaction functional.
17. Do not leave placeholder sections or unfinished modules.
18. Test the entire public-to-admin workflow before considering the project complete.

FINAL GOAL:

Create a premium, modern, dynamic healthcare portfolio website for Medielixir with a complete frontend-only Admin Dashboard.

The business owner must be able to manage almost the entire website through the admin panel without editing source code.

The result should look and feel like a professionally developed healthcare technology startup website with a polished public-facing experience and a powerful, easy-to-use admin management system.

Build the complete application now.

current status:

Medielixir’s photos and shared browser storage are prepared, but the public site, admin dashboard, and testing remain unfinished 

and finish it

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c4671801-9989-4c25-accb-fc3607d815ee).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
