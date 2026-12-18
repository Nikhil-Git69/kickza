# Kickza

A full-stack futsal court listing and booking web application for players and futsal owners.

## Features

**For Players**
- Browse futsal arenas and filter by city (Kathmandu, Lalitpur, Bhaktapur, Pokhara)
- View futsal details, photo gallery, courts, and live per-date slot availability
- Book up to 5 slots at once with a 10-minute payment hold
- Pay online via eSewa and view booking/payment history
- Cancel bookings before the cutoff window

**For Vendors (Futsal Owners)**
- Create, edit, and delete futsals with up to 3 photos (uploaded to Cloudinary)
- Add, edit, and remove courts under each futsal
- Configure recurring time slots by time range, price, and days of the week
- View incoming customer bookings and statuses

## Tech Stack

- **Frontend:** React, Vite, React Router, Tailwind CSS
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT (HTTP-only cookies)
- **Media & Payments:** Multer, Cloudinary, eSewa

## Screenshots

### Home & Browse Arenas
![Home Page](screenshots/home.jpg)

### Futsal Details & Gallery
![Futsal Detail](screenshots/futsal-detail.jpg)

### Court & Slot Picker
![Slot Picker](screenshots/slot-picker.png)

### Booking Summary & eSewa Payment
![Booking and Payment](screenshots/booking-payment.png)

### Vendor Bookings
![Vendor Bookings](screenshots/vendor-bookings.png)

## Project Structure

```
.
├── backend/       # Express API, MongoDB models, eSewa & Cloudinary integration
├── frontend/      # React + Vite web app
└── screenshots/   # App screenshots for documentation
```

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB instance
- Cloudinary account
- eSewa sandbox/merchant credentials

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `backend/.env` file:

```env
PORT=3000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173

ESEWA_PRODUCT_CODE=your_esewa_product_code
ESEWA_SECRET_KEY=your_esewa_secret_key
ESEWA_PAYMENT_URL=https://rc-epay.esewa.com.np/api/epay/main/v2/form
ESEWA_STATUS_URL=https://rc.esewa.com.np/api/epay/transaction/status/

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend server:

```bash
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Create a `frontend/.env` file:

```env
VITE_API_URL=http://localhost:3000/api
```

Start the development server:

```bash
npm run dev
```

## Notes

- Auth tokens are stored in HTTP-only cookies (`sameSite: "none"`, `secure: true`), so use `localhost` or HTTPS when running locally.
- Make sure `CLIENT_URL` in `backend/.env` matches your frontend URL so eSewa redirects back to `/payment/success` and `/payment/failure`.
- Pending bookings automatically expire if payment is not completed within the hold window.

## Future Improvements

- **Email Notifications (Nodemailer / SMTP):** Booking confirmations, cancellation alerts, and password reset emails.
- **Reviews & Ratings:** Let players rate and review futsals after completed bookings.
- **Enhanced Search & Filtering:** Search by futsal name, price range, and pagination for listings.
- **Vendor Analytics & Filters:** Filter vendor bookings by futsal, court, date, and status, plus basic revenue summaries.
- **UI/UX Enhancements:** Live countdown timer for pending bookings, toast notifications, and Terms/Privacy pages.
- **AI Chatbot (Planned Later):** Assistant to help players find available courts and answer booking questions.
