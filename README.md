# Sarahah API 📩

A RESTful API backend for an anonymous messaging platform built with **Node.js**, **Express.js**, and **MongoDB**.

## 🚀 Features

- **Authentication & Authorization:** Sign up, login, Google OAuth, JWT (Access & Refresh tokens), and Role-Based Access Control (User / Admin).
- **Data Security:** Password hashing with `bcryptjs`, sensitive data encryption with `crypto-js` (AES), HTTP security headers with `helmet`, and rate limiting with `express-rate-limit`.
- **Async Email Workflows:** OTP email verification and notifications handled asynchronously using Node.js `EventEmitter` and `Nodemailer`.
- **Anonymous Messaging:** Send anonymous messages (with optional media attachments) and manage user inboxes securely.
- **Media Uploads:** Local and cloud file upload support using `Multer` and `Cloudinary`.
- **Input Validation:** Strict request schema validation across all endpoints using `Joi`.

## 🛠️ Tech Stack

- **Runtime & Framework:** Node.js, Express.js (v5)
- **Database:** MongoDB, Mongoose
- **Authentication & Security:** JWT, Google Auth Library, Bcryptjs, Crypto-JS, Helmet, Express Rate Limit
- **File Handling & Emails:** Multer, Cloudinary, Nodemailer
- **Validation:** Joi

## ⚙️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Abdulrahman2004-jpg/sarahah-api.git](https://github.com/Abdulrahman2004-jpg/sarahah-api.git)
   cd sarahah-api