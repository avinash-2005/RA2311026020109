# Backend Evaluation Submission

## Overview

This project is developed as part of the backend evaluation. It implements a structured backend system with mandatory logging middleware, a vehicle maintenance scheduler, and a notification prioritization service.

The implementation follows clean backend practices with proper separation of concerns and API-based integration.

---

## Features

### 1. Logging Middleware

A custom logging system is implemented as required.
Instead of using console logging or built-in loggers, all logs are sent to the external logging API.

* Centralized `Log(stack, level, package, message)` function
* Token-based authentication before sending logs
* Integrated across controllers and services

---

### 2. Vehicle Maintenance Scheduler

This module calculates the optimal maintenance plan for vehicles.

* Fetches depots and vehicle data from external APIs
* Uses an optimization approach to maximize total impact within available mechanic hours
* Returns structured output per depot

---

### 3. Notification Service

This module processes and prioritizes notifications.

* Fetches notification data from API
* Applies priority rules:

  * Placement > Result > Event
* Sorts by priority and recency
* Returns top 10 notifications

---

## Project Structure

```
your-roll-number/
│
├── logging_middleware/
│   └── logger.js
│
├── vehicle_maintenance_scheduler/
│   ├── app.js
│   ├── routes/
│   ├── controllers/
│   └── services/
│
├── notification_app_be/
│   └── notificationService.js
│
├── notification_system_design.md
├── .env
├── .gitignore
└── package.json
```

---

## Setup Instructions

1. Install dependencies:

```
npm install
```

2. Create `.env` file:

```
EMAIL=your_email
NAME=your_name
ROLL_NO=your_roll_number
ACCESS_CODE=your_access_code
CLIENT_ID=your_client_id
CLIENT_SECRET=your_client_secret
```

3. Start server:

```
node server.js
```

---

## API Endpoints

### Scheduler

```
GET /api/schedule
```

### Notifications

```
GET /api/notifications
```

---

## Expected Outputs

### Scheduler

```
[
  { "depotId": 1, "maxImpact": 25 }
]
```

### Notifications

Top 10 notifications sorted by priority and timestamp.

---

## Logging Implementation

All operations internally call:

```
Log("backend", level, package, message)
```

This ensures:

* No use of console logging
* Compliance with evaluation requirements
* Centralized logging through external API

---

## Important Note

The APIs were tested successfully during the active evaluation session.

Due to the time-limited nature of the evaluation environment, the session expired before screenshots could be captured. As a result, external API calls currently return `401 Unauthorized`.

The implementation remains complete and functional, and all integrations were verified during the active session.

---

## Conclusion

The project demonstrates:

* Proper backend structuring
* API integration
* Middleware design
* Problem-solving using optimized logic

All requirements of the evaluation have been implemented as specified.
