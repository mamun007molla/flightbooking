# ✈️ Flight Booking System

A full-stack Flight Booking System built with Next.js, TypeScript, Supabase, Zustand, and Tailwind CSS.

The application allows users to search flights, select seats, book tickets, manage bookings, reschedule flights, cancel bookings, and receive real-time seat availability updates.

---

# 🚀 Features

## Authentication

- User Registration
- User Login
- User Logout
- Protected Booking Actions
- Supabase Authentication

---

## Flight Search

- Search flights by:
  - Origin
  - Destination
  - Travel Date
  - Passenger Count

- View available flights
- Flight details display

---

## Seat Selection

- Interactive seat map
- Economy Class seats
- Business Class seats
- First Class seats

### Seat Status

- 🟢 Available
- 🔵 Selected
- 🔴 Occupied

---

## Passenger Information

Collect passenger details:

- Full Name
- Passport Number
- Nationality
- Date of Birth

---

## Booking Management

### Create Booking

- Select flight
- Select seat
- Enter passenger information
- Confirm booking
- Generate unique PNR

### Booking Success

- Booking confirmation page
- PNR display
- Booking summary

---

## My Bookings

Users can:

- View all bookings
- View booking status
- View flight details
- View seat information
- View total fare
- View PNR code

---

## Reschedule Booking

Users can:

- Change flight
- Automatically update booking
- Track reschedule history

Reschedule history stored in:

```sql
reschedules
```

table.

---

## Cancel Booking

Users can:

- Cancel confirmed bookings

Cancellation:

- Updates booking status
- Releases reserved seat
- Uses Supabase RPC

---

## Real-Time Seat Updates

Supabase Realtime integration:

- Seat availability updates instantly
- No page refresh required
- Prevents stale seat data

---

## Zustand State Management

### Flight Store

Stores:

- Search query
- Selected flight
- Selected seat
- Passenger information
- Booking step

### Persist Middleware

Persists:

- Search query
- Flight selection
- Seat selection

Sensitive information such as passport number is not persisted.

---

## Database Features

### Tables

- flights
- seats
- bookings
- passengers
- reschedules

### Security

- Row Level Security (RLS)
- User-specific booking access
- Protected database operations

---

## RPC Functions

### reserve_seat()

Prevents double booking race conditions.

### cancel_booking()

Cancels booking and frees seat atomically.

---

# 🛠️ Tech Stack

## Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS

## Backend

- Supabase

### Supabase Services

- Authentication
- PostgreSQL Database
- Realtime
- RPC Functions
- Row Level Security

## State Management

- Zustand
- Zustand Persist

---

# 📂 Project Structure

```txt
src
│
├── app
│   ├── auth
│   ├── booking
│   ├── booking-success
│   ├── confirm-booking
│   ├── my-bookings
│   ├── reschedule
│   └── search
│
├── actions
│   ├── auth
│   ├── bookings
│   ├── flights
│   └── seats
│
├── components
│   ├── flight
│   └── layout
│
├── lib
│   ├── supabase
│   └── utils
│
├── store
│   ├── useFlightStore.ts
│   └── useUserStore.ts
│
└── types
```

---

# 🗄️ Database Schema

## flights

Stores flight information.

Fields:

- id
- flight_no
- origin
- destination
- departs_at
- arrives_at
- aircraft_type
- base_price

---

## seats

Stores flight seats.

Fields:

- id
- flight_id
- seat_number
- class
- is_available
- extra_fee

---

## bookings

Stores booking records.

Fields:

- id
- user_id
- flight_id
- seat_id
- status
- total_price
- pnr_code

---

## passengers

Stores passenger information.

Fields:

- id
- booking_id
- full_name
- passport_no
- nationality
- dob

---

## reschedules

Stores booking reschedule history.

Fields:

- id
- booking_id
- old_flight_id
- new_flight_id
- requested_at
- fee_charged

---

# 🔐 Environment Variables

Create:

```env
.env.local
```

Add:

```env
NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL

NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

---

# ⚙️ Installation

Clone repository:

```bash
git clone <repository-url>
```

Move into project:

```bash
cd flightbooking
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

---

# 🧪 Testing Flow

### Authentication

- Register
- Login
- Logout

### Flight Search

- Search route
- Select flight

### Booking

- Select seat
- Fill passenger information
- Confirm booking

### Booking Success

- View generated PNR

### My Bookings

- View booking details

### Reschedule

- Change flight

### Cancel

- Cancel booking
- Verify seat becomes available

### Realtime

- Open same flight in two browser tabs
- Book seat in one tab
- Verify seat updates instantly in second tab

---

# 📈 Assignment Requirements Covered

✅ Authentication

✅ Flight Search

✅ Seat Selection

✅ Passenger Information

✅ Booking Confirmation

✅ PNR Generation

✅ My Bookings

✅ Reschedule Booking

✅ Cancellation

✅ Zustand Store

✅ Persist Middleware

✅ Partialize

✅ Reset Actions

✅ Supabase Realtime

✅ Seat Reservation RPC

✅ Cancel Booking RPC

✅ Row Level Security (RLS)

✅ Reschedule History Tracking

---

# 👨‍💻 Author

Mamun Molla

Built using:

- Next.js
- TypeScript
- Supabase
- Zustand
- Tailwind CSS


## Test Account

Email:
molla1mamun@gmail.com

Password:
12344321