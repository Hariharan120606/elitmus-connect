**An intent-first, high-trust dating and networking platform built exclusively for verified 2020–2023 eLitmus alumni across India and global tech hubs.**

---

## 1. Problem & Product Thesis
Mainstream dating platforms (Tinder, Bumble, Hinge) suffer from fake accounts, low-intent infinite swiping, and awkward workplace encounters. **pH Match** leverages eLitmus’s core unfair advantage—a verified database of over 1 million 2020–2023 graduates—to create a high-trust community for early-career professionals.

### Key Differentiators (Why This Is Not a Swipe Clone)
* **eLitmus Hall Ticket Verification:** Entry requires a valid eLitmus ID (`ELM-YYYY-XXXX`), removing bots and catfishing while keeping exact pH percentile scores private unless opted in.
* **Daily 3-Match Curated Drops:** Replaces endless swipe fatigue with 3 high-compatibility matches delivered every evening at 8:00 PM based on city, career trajectory, and lifestyle alignment.
* **Blind Vibe-Check Photo Unlock:** Profile photos stay blurred until a user answers a real-world career/lifestyle scenario prompt (e.g., *remote work in Goa vs. a 40% hike in Bengaluru*), encouraging intent before appearance.
* **Colleague Shield:** Automatically filters out profiles from the user's current employer to prevent awkward office interactions.

---

## 2. Global Multi-Currency Monetization Strategy
Because 2020–2023 eLitmus alumni work across Indian tech hubs and international centers, pricing follows **Purchasing Power Parity (PPP)** with automatic timezone detection and a live currency switcher:

| Currency | Code | pH Match Pro (Monthly) | Coffee Credits (3 Instant DMs) |
| :--- | :--- | :--- | :--- |
| **Indian Rupee** | **INR** | ₹299 | ₹99 |
| **Malaysian Ringgit** | **MYR** | RM 15 | RM 5 |
| **Sri Lankan Rupee** | **LKR** | Rs 1,090 | Rs 360 |
| **Singapore Dollar** | **SGD** | S$ 4.99 | S$ 1.49 |
| **US Dollar** | **USD** | $ 3.99 | $ 1.29 |
| **Euro** | **EUR** | € 3.49 | € 0.99 |

* **Freemium Tier:** 3 daily curated matches, Blind Vibe Check, Colleague Shield, and mutual match chat.
* **pH Match Pro:** Unblurs photos immediately, unlocks Relocation City-Switch Mode, reveals incoming likes, and includes 5 monthly Coffee Credits.
* **Coffee Credits (Micro-transactions):** Pay-per-use priority direct icebreakers without recurring subscription lock-in.

---

## 3. Legal & Privacy Compliance (DPDP Act 2023)
* **Explicit Opt-In Consent:** Under India’s Digital Personal Data Protection (DPDP) Act 2023, candidates from the hiring database are never auto-enrolled. Users explicitly opt in during onboarding.
* **Strict Database Isolation:** Dating profiles, preferences, and chat logs are stored in an isolated datastore completely decoupled from corporate recruitment records and employer dashboards.

---

## 4. Evaluator Demo Credentials
Use the **1-Click Evaluator Quick-Login** on the home screen or enter any of the following pre-verified test profiles:

| Name | eLitmus ID | Batch | Company | City |
| :--- | :--- | :--- | :--- | :--- |
| **Aarav Sharma** | `ELM-2022-8841` | 2022 | Razorpay | Bengaluru |
| **Ananya Nair** | `ELM-2021-4109` | 2021 | Flipkart | Bengaluru |
| **Rohan Kulkarni** | `ELM-2023-1920` | 2023 | Grab | Singapore |

*(Note: Logging in as **Aarav Sharma (Razorpay)** demonstrates **Colleague Shield** automatically hiding **Meera Deshmukh (Razorpay)** until toggled off.)*

---

## 5. Tech Stack & Local Setup
* **Frontend:** React 19, Vite, Tailwind CSS v4, Lucide Icons
* **Hosting:** Vercel (Production CI/CD)

### Run Locally
```bash
git clone [https://github.com/Hariharan120606/elitmus-connect.git](https://github.com/Hariharan120606/elitmus-connect.git)
cd elitmus-connect
npm install
npm run dev
