# AI Voice Mock Interview Platform

AI Voice Mock Interview Platform is an intelligent interview practice system that simulates real technical interviews using voice-based AI interaction. The system analyzes candidate skills from their resume and conducts role-specific mock interviews using an AI interviewer.

The goal of this project is to help students and job seekers practice interviews in a realistic environment and improve their communication and technical answering skills.

## Features

• Voice-based AI interviewer using Vapi AI  
• Resume skill extraction for personalized interviews  
• Role-based interview generation (Software Engineer, Data Scientist, Product Manager, etc.)  
• Real-time conversation with AI interviewer  
• Transcript generation for candidate responses  
• Difficulty adjustment using role level (Intern, Junior, Mid, Senior)  
• Dynamic question generation based on candidate skills  

## Supported Roles

The system can conduct interviews for multiple roles including:

Software Engineer  
Backend Engineer  
Frontend Engineer  
Full Stack Developer  
Data Scientist  
Machine Learning Engineer  
Data Analyst  
Product Manager  
UX/UI Designer  
DevOps Engineer  
Cloud Engineer  
Cybersecurity Analyst  
Business Analyst  
Sales Development Representative  
Customer Support Executive  

## Tech Stack

Frontend  
Next.js  
React  
TypeScript  
Tailwind CSS  

Backend / AI Integration  
Vapi AI Voice SDK  
LLM-based dynamic interview generation  

Other Tools  
Git and GitHub  
Node.js  

## How the System Works

1. The user uploads or enters resume information.
2. The system extracts candidate skills from the resume.
3. The user selects the target role for the interview.
4. The AI interviewer starts a voice-based interview using Vapi AI.
5. Questions are dynamically generated based on:
   - Candidate skills
   - Target role
   - Role level
6. The candidate responds through voice.
7. The system records transcripts of the conversation.

This creates a realistic mock interview experience similar to real technical interviews.

## Installation and Setup

Clone the repository

git clone https://github.com/Aditikumbhar123/Vapi_Ai_Voice_mock_interviewer.git

Navigate to the project folder

cd Vapi_Ai_Voice_mock_interviewer

Install dependencies

npm install

Create an environment file

.env

Add your API keys

VAPI_API_KEY=your_api_key_here

Run the development server

npm run dev

Open in browser

http://localhost:3000

## Project Structure

components/  
Contains UI components including the AI Interview Agent.

lib/  
Contains SDK integrations and utility functions.

pages/ or app/  
Application routes and interview setup pages.

public/  
Static assets like avatars and images.

## Example Interview Flow

1. User enters their name and resume skills.
2. User selects a target role (e.g., Backend Engineer).
3. The AI interviewer begins the interview.
4. The system asks technical and behavioral questions.
5. Candidate answers using voice interaction.

## Future Improvements

• Resume upload and automatic parsing  
• Interview performance scoring  
• Feedback generation for candidate answers  
• Support for coding interviews  
• Video-based interview simulation  
• Analytics dashboard for practice tracking  

## Use Case

This system can be used by:

Students preparing for campus placements  
Job seekers preparing for technical interviews  
Career development platforms  
AI-based interview preparation tools  


