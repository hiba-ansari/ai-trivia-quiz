# AI Trivia Quiz Platform

A full-stack trivia quiz application built with Java Spring Boot backend, PostgreSQL database, and a simple HTML/CSS/JavaScript frontend.

## Project Structure

```
ai-trivia-quiz/
├── docker-compose.yml          # Docker orchestration file
├── .env                       # Environment variables
├── backend/                   # Java Spring Boot backend
│   ├── pom.xml               # Maven dependencies
│   ├── src/main/java/        # Java source files
│   │   └── com/triviaquiz/   # Main package
│   │       ├── controller/   # REST controllers
│   │       ├── model/        # Entity models
│   │       ├── repository/   # JPA repositories
│   │       └── service/      # Business logic services
│   └── src/main/resources/   # Configuration files
├── frontend/                  # Static frontend files
│   ├── index.html            # Main HTML file
│   ├── css/                  # Stylesheets
│   │   └── style.css
│   ├── js/                   # JavaScript files
│   │   ├── api/
│   │   │   └── api-client.js
│   │   └── quiz-app.js
│   └── ...
├── db/                        # Database initialization scripts
│   └── init-scripts/
│       ├── 01-create-schema.sql
│       └── 02-insert-seed-data.sql
└── docs/                      # Documentation
    └── prompts.md
```

## Prerequisites

- Docker
- Docker Compose
- Java 11+ (for local development)

## Getting Started

### Option 1: Using Docker (Recommended)

1. Clone the repository
2. Navigate to the project directory
3. Run the application using Docker Compose:

```bash
docker-compose up --build
```

The application will be available at:
- Backend API: http://localhost:8080
- Frontend: http://localhost:3000
- Database: localhost:5432 (PostgreSQL)

### Option 2: Local Development

1. Start the database:
```bash
docker-compose up db -d
```

2. Build and run the backend:
```bash
cd backend
./mvnw spring-boot:run
```

3. Serve the frontend (using any HTTP server):
```bash
# Using Python
cd frontend && python -m http.server 3000

# Using Node.js
npx serve -s .
```

## API Endpoints

- `GET /api/questions` - Get all questions
- `GET /api/questions/{id}` - Get a specific question
- `POST /api/questions` - Create a new question
- `PUT /api/questions/{id}` - Update a question
- `DELETE /api/questions/{id}` - Delete a question
- `GET /api/questions/random/{count}` - Get random questions
- `GET /api/questions/category/{category}` - Get questions by category
- `GET /api/questions/difficulty/{difficulty}` - Get questions by difficulty

## Technologies Used

- **Backend**: Java, Spring Boot, Spring Data JPA
- **Database**: PostgreSQL
- **Frontend**: HTML, CSS, JavaScript
- **Containerization**: Docker, Docker Compose
- **ORM**: Hibernate