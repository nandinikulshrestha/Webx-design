Project Overview – Smart Campus Resource Booking System

🔍 Problem Statement

In most colleges, booking campus resources like auditoriums, seminar halls, projectors, sports items, labs, etc. is still done manually or through unstructured processes (registers, WhatsApp messages, verbal permission).

This leads to:
	•	Double bookings ❌
	•	Confusion in time slots ❌
	•	No real-time availability ❌
	•	Lack of transparency ❌

⸻

💡 Our Solution

We built a Smart Campus Resource Booking System — a web-based platform that allows students and staff to:
	•	Log in securely
	•	View real-time availability of campus resources
	•	Select a date and time slot
	•	Book resources instantly
	•	Prevent double booking automatically

All bookings are handled digitally, making the process fast, transparent, and efficient.

⸻

🏗️ How the System Works
	1.	Login Page
	•	User logs in (frontend authentication using localStorage)
	•	Only authenticated users can access the dashboard
	2.	Dashboard
	•	Displays all available campus resources:
	•	Auditorium
	•	Seminar Hall
	•	Projector
	•	Sports Items (Cricket, Football, etc.)
	•	Clean, modern UI with cards and animations
	3.	Availability & Booking
	•	User clicks “View Availability”
	•	Selects a date
	•	System shows time slots
	•	🟢 Green = Available
	•	🔴 Red = Already booked
	•	Booked slots are locked and cannot be booked again
	4.	Smart Booking Logic
	•	Booking data stored in localStorage
	•	Prevents duplicate bookings for same resource + date + time
	•	Real-time UI update

⸻

🎯 Key Features

✅ User authentication (frontend)
✅ Real-time slot availability
✅ No double booking
✅ Multiple campus resources
✅ Date & time slot based booking
✅ Clean, modern, responsive UI
✅ Hackathon-ready frontend

⸻

🧑‍💻 Tech Stack
	•	HTML – Structure
	•	CSS – Styling, animations, UI/UX
	•	JavaScript – Logic, booking system, authentication
	•	LocalStorage – Temporary data storage (prototype)
give codes
