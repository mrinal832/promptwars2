# Testing Checklist

Use this checklist to verify the functionality of the Election Process Assistant.

## 1. Landing Page
- [ ] Verify all Hero section buttons ("Start Assistant", "Check Eligibility") navigate correctly.
- [ ] Verify all 6 feature cards navigate to their respective pages.
- [ ] Verify Navbar links (Home, Assistant, etc.) work.
- [ ] Verify Footer links work.
- [ ] Check mobile responsiveness (Hamburger menu).

## 2. AI Chat Assistant
- [ ] Test sending a message and receiving a response.
- [ ] Verify suggestion buttons populate the input field.
- [ ] Check loading state when AI is thinking.
- [ ] Test "Reset Chat" button.

## 3. Eligibility Checker
- [ ] Test "Eligible" flow (Age > 18, Citizen, Registered).
- [ ] Test "Need to Register" flow (Age > 18, Citizen, Not Registered).
- [ ] Test "Not Eligible" flow (Age < 18 or Non-citizen).
- [ ] Verify "Start Over" functionality.

## 4. Election Timeline
- [ ] Verify clicking on a timeline step expands the details.
- [ ] Check if the vertical line and dots align correctly.

## 5. Polling Booth Finder
- [ ] Verify Map placeholder shows when API key is missing.
- [ ] Test the "Official Booth Search" external link.

## 6. Voting Day Checklist
- [ ] Toggle items and check if progress bar updates.
- [ ] Click "Save Progress" and refresh page to verify localStorage persistence.
- [ ] Test "Reset" button.

## 7. Authentication
- [ ] Test Signup with email/password.
- [ ] Test Login with existing credentials.
- [ ] Test Guest Mode (Anonymous Auth).
- [ ] Verify Logout redirects to Home.

## 8. Dashboard
- [ ] Verify dashboard is protected (redirects to login if not authenticated).
- [ ] Check if stats cards are displayed.
- [ ] Verify "Continue Checklist" button navigates correctly.

## 9. General
- [ ] Verify Dark/Light mode transitions.
- [ ] Check for accessibility (ARIA labels on buttons).
- [ ] Test invalid inputs on forms.
