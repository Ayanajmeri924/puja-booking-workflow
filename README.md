## Live demo

https://puja-booking-s5b5.onrender.com

> Hosted on Render's free tier. The backend sleeps after 15 minutes of inactivity, so the first login can take about a minute. Demo data is stored in memory and resets whenever the backend restarts.

# 🪔 Puja Booking Workflow & Notifications

A full-stack app where an admin moves a puja booking through a workflow, and every status change automatically generates a WhatsApp-style notification from an editable template. Every notification is saved to a database and shown as history.

**Workflow:** `Booking Confirmed → Puja Started → Puja Completed → Video Available`

## Screenshots

| Login | Bookings dashboard |
|---|---|
| ![Login](docs/screenshots/login.png) | ![Dashboard](docs/screenshots/dashboard.png) |

| Notification history | Template editor |
|---|---|
| ![Notifications](docs/screenshots/notifications.png) | ![Templates](docs/screenshots/templates.png) |

## Features

- **Booking workflow:** a booking can only move forward one step at a time. The backend rejects invalid transitions.
- **Admin interface:** create bookings and advance them with one click, with an animated progress stepper.
- **Automatic notifications:** every status change renders a message from a template and sends it through a notification provider.
- **Dynamic templates:** messages use `{{devotee_name}}`, `{{puja_name}}` and `{{booking_id}}` placeholders.
- **Template editor:** edit each status's wording from the UI, with placeholder buttons and a live WhatsApp-style preview. The backend rejects unknown placeholders.
- **Notification history:** every message (text, channel, success or failure, timestamp) is stored in MySQL and shown in a live feed.
- **Admin authentication:** JWT login, BCrypt-hashed password, stateless API.
- **Pluggable providers:** WhatsApp is **mocked** (logged and stored). The provider is behind an interface, so a real WhatsApp Cloud API provider can be added without changing the rest of the code.

## Tech stack

| Layer | Technology |
|---|---|
| Backend | Java 21, Spring Boot, Spring Data JPA (Hibernate), Spring Security, JWT (jjwt), Lombok |
| Database | MySQL 8 |
| Frontend | React, Vite, Tailwind CSS, Framer Motion, Axios, Lucide icons |

## How it works

```mermaid
flowchart LR
    A[Admin clicks Move to next status] --> B[BookingService.advanceStatus]
    B --> C[Status saved in MySQL]
    C --> D[NotificationService]
    D --> E[Template for the new status]
    E --> F[TemplateRenderer fills in name, puja, booking ID]
    F --> G[NotificationProvider.send]
    G --> H[Result saved in notification_log]
    H --> I[Shown in the admin notification history]
```

The `NotificationProvider` interface has one implementation today, `MockWhatsAppProvider`, which is selected with `notification.provider=mock`. If a send fails, the failure is stored in the history and the booking status is still saved.

## Getting started

### Prerequisites

- Java 21
- MySQL 8
- Node.js 20.19+ (or 22+)

### 1. Clone

```bash
git clone https://github.com/Ayanajmeri924/puja-booking-workflow.git
cd puja-booking-workflow
```

### 2. Create the database

```sql
CREATE DATABASE puja_booking CHARACTER SET utf8mb4;
```

Tables are created automatically on first start, and the four default message templates and the admin user are seeded.

### 3. Configure environment variables

| Variable | Purpose | Default |
|---|---|---|
| `DB_USERNAME` | MySQL user | `root` |
| `DB_PASSWORD` | MySQL password | *(empty)* |
| `ADMIN_USERNAME` | Admin login name | `admin` |
| `ADMIN_PASSWORD` | Admin login password | `admin123` (**change this**) |
| `JWT_SECRET` | Token signing key (32+ characters) | random key on each start |

On Windows PowerShell:

```powershell
$env:DB_PASSWORD="your_mysql_password"
$env:ADMIN_PASSWORD="choose_a_strong_password"
```

In IntelliJ, set them under **Run > Edit Configurations > Environment variables**.

### 4. Run the backend (port 8080)

```bash
./mvnw spring-boot:run
```

On Windows, use `mvnw.cmd spring-boot:run`.

### 5. Run the frontend (port 5173)

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 and sign in with your admin credentials.

## Try it

1. Click **New Booking** and enter a devotee name, a phone number with country code, and a puja.
2. The "Booking Confirmed" message appears in the notification history.
3. Click **Move to: Puja Started** (and so on) and watch the stepper animate and a new message arrive.
4. Open **Templates**, change a message, save it, and advance another booking to see the new wording.

## API

All endpoints except login require the header `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Log in and receive a JWT |
| GET | `/api/bookings` | List all bookings |
| POST | `/api/bookings` | Create a booking and send the first notification |
| GET | `/api/bookings/{id}` | Get one booking |
| POST | `/api/bookings/{id}/advance` | Move to the next status and send a notification |
| GET | `/api/bookings/{id}/notifications` | Notification history for one booking |
| GET | `/api/notifications` | Full notification history |
| GET | `/api/templates` | List message templates |
| PUT | `/api/templates/{id}` | Update a template |

## Project structure

```
.
├── src/main/java/com/puja/workflow
│   ├── config          # security, CORS, data seeders
│   ├── controller      # REST endpoints
│   ├── dto             # request / response objects
│   ├── entity          # Booking, NotificationTemplate, NotificationLog, Admin
│   ├── enums           # BookingStatus (workflow rules)
│   ├── exception       # global error handling
│   ├── notification    # NotificationProvider + mock WhatsApp implementation
│   ├── repository      # Spring Data JPA repositories
│   ├── security        # JWT service and request filter
│   └── service         # booking, notification, template logic
└── frontend
    └── src
        ├── components  # stepper, booking card, notification feed, forms
        ├── api.js      # Axios client with token handling
        ├── Login.jsx
        ├── Templates.jsx
        └── App.jsx     # bookings dashboard
```

## Future improvements

- Real WhatsApp provider using the WhatsApp Cloud API (the provider interface is ready for it)
- Public booking page for devotees, with phone verification (OTP)
- Let the admin attach a video link when a booking reaches "Video Available"
- Unit and integration tests, and Docker setup

## Author

Built by **Ayan Ajmeri** · [GitHub](https://github.com/Ayanajmeri924)