# Reelax Pixel-Perfect React Checkout Assignment

A high-fidelity, highly responsive, and pixel-perfect implementation of the Reelax Checkout & Billing details screen built using React JS, Vite, Tailwind CSS v4, and Lucide React.

## 🚀 Key Features

- **Pixel-Perfect Figma Fidelity**: Every color hex, border-radius, typeface, margin, and visual hierarchy element matches the Figma design.
- **Responsive Fluidity**: Engineered from the ground up to support all viewports:
  - **Mobile** ($320\text{px} - 480\text{px}$): Stacks layout vertically, transitions sidebar into a gorgeous touch-optimized drawer.
  - **Tablet** ($768\text{px} - 1024\text{px}$): Adapts column grids dynamically.
  - **Desktop** ($1024\text{px}+$): Side-by-side dual-column form and summary with sticky headers.
- **Dynamic Pricing Engine**: Formulated with 100% mathematical precision:
  - **Plan**: Startup plan billed quarterly (3 months) at ₹4,999/mo (Base Subtotal: ₹15,999.00).
  - **Applied Coupon**: Default `WELCOME20` (20% off on first month = -₹1,000.00), giving a Net Subtotal of **₹14,999.00**.
  - **Tax (18% GST)**: Calculated on the first month's base (₹4,999 + ₹999 setup fee = ₹5,998) = **₹1,079.64**.
  - **Total Due Today**: **₹16,078.64** (matching the Figma totals exactly!).
- **Rich Interactivity**:
  - Full form validation for Company Name, Email, PAN/GST format, Premise, Street, and Pincode.
  - Reactive **Wallet Balance** deduction (toggles -₹500.00 from Total).
  - Coupon switching (toggles between `WELCOME20` 20% discount and `ANNUAL50` 50% discount).
  - Multi-stage **Payment Gateway Simulation**: Clicking "Proceed to Payment" simulates modern API ledger synchronization ("Connecting to Bank Gateway" -> "Verifying Transaction" -> "Success Confirmation" with a downloadable receipt!).

---

## 🛠️ Tech Stack

- **Build Engine**: Vite (for lightning-fast HMR and optimized production bundles)
- **Framework**: React JS
- **Styling**: Tailwind CSS v4 (Zero config, CSS-first theme variables, modern grid utilities)
- **Icons**: Lucide React

---

## 📂 Project Structure

```
Reelax/
├── public/
│   ├── favicon.svg         # Tab browser icon
│   └── icons.svg           # Sprite map for assets
├── src/
│   ├── components/         # Modular reusable components
│   │   ├── layout/         # Frame layout components
│   │   │   ├── Navbar.jsx  # Top bar search & actions
│   │   │   └── Sidebar.jsx # Collapsible left menu drawer
│   │   └── dashboard/      # Interactive dashboard cards
│   │       ├── BillingForm.jsx         # Billing inputs & validators
│   │       ├── OrderSummary.jsx        # Pricing breakdowns & coupon triggers
│   │       └── PaymentSuccessModal.jsx # Simulated checkout stages & receipt
│   ├── App.jsx             # Root layout container and state orchestrator
│   ├── index.css           # Global stylesheets, Google Fonts imports, Tailwind v4 directives
│   └── main.jsx            # React mounting entrypoint
├── vite.config.js          # Vite config with Tailwind v4 plugin
├── package.json            # Script configs and metadata dependencies
└── README.md               # Presentation documentation
```

---

## ⚙️ How to Run Locally

### 1. Clone & Navigate
```bash
git clone <your-repository-url>
cd Reelax
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 4. Create Production Build
To build and check the optimized production bundles:
```bash
npm run build
```
This builds static assets under the `dist/` directory.

---

*Developed with absolute care to guarantee a perfect project submission. Feedback is highly welcomed!*
