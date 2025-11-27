# 🎁 Employee Gift Portal - Complete Application

A modern, full-featured employee gift selection system built with React, Redux Toolkit, and JSON Server. Employees can select up to 4 gifts, and admins can track all selections in real-time.

## 📸 Features

✨ **For Employees:**

- Select up to 4 gifts from available options
- View and manage personal selections
- Real-time feedback and validation
- Easy-to-use interface with visual confirmations

👨‍💼 **For Admins:**

- Dashboard with key statistics
- View all employee selections
- Gift popularity analytics with visual charts
- Identify employees pending selection
- Real-time data synchronization

## 🛠️ Tech Stack

- **Frontend**: React 18 with Vite
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **Styling**: CSS3 with responsive design
- **Backend**: JSON Server (Mock API)
- **HTTP Client**: Fetch API

## 📦 Quick Start

### Terminal 1 - Start JSON Server:

```bash
json-server --watch db.json --port 3000
```

### Terminal 2 - Start React Dev Server:

```bash
npm run dev
```

### Access the Application

- **Employee Panel**: http://localhost:5173/
- **Admin Dashboard**: http://localhost:5173/admin
- **JSON Server API**: http://localhost:3000/

## 📁 Project Structure

```
src/
├── components/
│   ├── EmployeePanel.jsx       # Employee gift selection
│   └── AdminPanel.jsx          # Admin dashboard
├── store/
│   ├── store.js                # Redux store
│   └── features/
│       ├── gifts/giftsSlice.js
│       └── employees/employeesSlice.js
├── styles/
│   ├── EmployeePanel.css
│   └── AdminPanel.css
├── App.jsx                     # Main app with routing
└── main.jsx                    # Entry point
```

## 🎯 How to Use

### Employee Panel

1. Select your employee profile from the list
2. Browse available gifts
3. Select up to 4 gifts (click to select/deselect)
4. View your selections in the "Current Selections" panel
5. Click "Save My Selections" to confirm

### Admin Dashboard

1. View key statistics (total employees, selections completed, pending)
2. Check gift popularity with bar chart
3. View all employees and their selected gifts in the table
4. See which employees still need to make selections

## 🚀 Key Features

✅ **Maximum 4 gifts per employee** - Enforced validation  
✅ **Real-time data synchronization** - Changes reflect instantly  
✅ **Responsive design** - Works on all devices  
✅ **Gift popularity analytics** - Visual charts and statistics  
✅ **Employee status tracking** - Know who's completed selection  
✅ **Easy navigation** - Toggle between employee and admin panels

## 📚 Documentation

See `SETUP_GUIDE.md` for detailed technical documentation of components, Redux state management, and API integration.
