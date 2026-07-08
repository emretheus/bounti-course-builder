# Bounti Take-Home Task

## Part 1 - Coding Task: AI Courses

Our employee training platform allows customers to create training courses for their employees in a Duolingo or Instagram Stories style format. Customers can create courses from scratch or use our AI assistant.

### Your Task

Program a simple React web app that lets you enter a topic for a course like "Teach me how to make a salad." The program should automatically generate a course. When the course is ready, you should be able to view and try the course.

Design a data schema for the course and pick a few content types you want to support.

Use the OpenAI API or another model to generate courses based on that schema and the user prompt.

Display the generated course in an Instagram Stories-style interface within a web app.

### Notes

- Use React for the UI and TypeScript. Other than that, use whichever tools or libraries you feel comfortable with.
- It is not required to persist courses in a database or in files.
- The app targets mobile devices. It does not need to look great on desktop.
- Don't spend too much time on design. Make it simple and clean.
- You are free to use coding assistants.
- Scope the project so that you don't spend more than 90-120 minutes on the implementation.
- Course content quality does not need to be perfect.
- Picking or generating matching images is not required. If you need images, you can hardcode them.

### AI API Key

Bounti will send an API key for OpenRouter. The OpenAI SDK can be used with OpenRouter and any supported model from different providers.

OpenRouter Quickstart Guide:
https://openrouter.ai/docs/quickstart

### Product Screenshots

The downloaded product screenshots are stored in:

`reference/bounti-product-screenshots/`

Use them only as visual inspiration for the implementation.

## Part 2 - Backend Questions

No code is required for this part. Answer the following questions.

### 2.1 - Versioning Courses

Bounti wants to store courses in a database and allow editors to update them. Editors must always be able to revert to a previous version of a course.

Question: What database schema would you design to satisfy these requirements?

### 2.2 - Tracking Course Progress

As users move through courses, Bounti wants to track their progress. This allows users to resume from where they left off and enables managers to view completion rates.

Question: How would you design the database schema to store course progress?
