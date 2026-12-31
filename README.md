# 🏠 Dom Dashboard

**A personal smart home dashboard built with Spring Boot, Angular and
Home Assistant.**

Dom Dashboard is a self-hosted web application designed to provide a
centralized interface for monitoring and managing smart home devices and
sensor data.

The application integrates with [Home
Assistant](https://www.home-assistant.io/) through its REST API and
provides a responsive dashboard accessible from devices connected to a
private [Tailscale](https://tailscale.com/) network.

The application is designed to run on a Raspberry Pi 3B+, while
PostgreSQL is hosted externally by [Neon](https://neon.tech/).

------------------------------------------------------------------------

## 🚀 Project Goals

-   Create a centralized smart home monitoring dashboard.
-   Integrate with Home Assistant.
-   Display sensor data, starting with room temperatures.
-   Provide secure remote access through Tailscale.
-   Minimize Raspberry Pi resource consumption.
-   Keep database storage outside the Raspberry Pi's SD card.
-   Build a maintainable application that can be extended over time.

------------------------------------------------------------------------

## 🛠️ Technology Stack

  Component                 Technology
  ------------------------- -----------------------------
  Backend                   Java 25, Spring Boot 4
  Frontend                  Angular, TypeScript, Tailwind
  Database                  Neon PostgreSQL
  Database migrations       Liquibase
  Smart home integration    Home Assistant REST API
  HTTP client               Spring WebClient
  Deployment                Docker, Docker Compose
  Hosting                   Raspberry Pi 3B+
  Remote access             Tailscale
  CI/CD                     GitHub Actions
  AI-assisted development   GitHub Copilot Coding Agent

------------------------------------------------------------------------

## 🏗️ Architecture

``` text
                    ┌──────────────────────┐
                    │      Web Browser     │
                    │   Angular Frontend   │
                    └──────────┬───────────┘
                               │
                          HTTPS / REST
                               │
                    ┌──────────▼───────────┐
                    │     Spring Boot      │
                    │      Backend API     │
                    │                      │
                    │  ┌────────────────┐  │
                    │  │ Home Assistant │  │
                    │  │   REST Client  │  │
                    │  └────────────────┘  │
                    └────────┬───────┬─────┘
                             │       │
                         REST API  JDBC / SSL
                             │       │
                    ┌────────▼──┐ ┌──▼──────────┐
                    │   Home    │ │    Neon     │
                    │ Assistant │ │ PostgreSQL  │
                    └───────────┘ └─────────────┘

                      Raspberry Pi 3B+
                     Docker deployment

                   Remote access via Tailscale
```

The Angular application and Spring Boot backend are built and run as
separate Docker containers. The frontend image serves the production
Angular files with Nginx; the backend image runs the Spring Boot API.

------------------------------------------------------------------------

## 📁 Repository Structure

``` text
dom-dashboard/
├── backend/                       # Spring Boot application
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── src/
│   └── pom.xml
│
├── frontend/                      # Angular application
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── nginx.conf
│   ├── src/
│   └── package.json
│
├── infra/                         # Deployment configuration
│   └── env.example
│
├── .github/
│   ├── workflows/
│   │   └── copilot-setup-steps.yml
│   └── ISSUE_TEMPLATE/
│
├── .gitignore
└── README.md
```

------------------------------------------------------------------------

## 📌 Development Roadmap

### v0.1 --- Temperature Dashboard

-   [ ] Initialize Spring Boot backend.
-   [ ] Initialize Angular frontend.
-   [ ] Configure Neon PostgreSQL.
-   [ ] Configure Liquibase database migrations.
-   [ ] Integrate Home Assistant REST API.
-   [ ] Implement an endpoint for temperature sensors.
-   [ ] Create a responsive temperature dashboard.
-   [ ] Implement automatic data refresh every 10--15 seconds.

### v0.2 --- Historical Data

-   [ ] Store selected sensor measurements in PostgreSQL.
-   [ ] Add historical temperature charts.
-   [ ] Add configurable time ranges.
-   [ ] Implement a data retention strategy.

### v0.3 --- Real-time Updates

-   [ ] Integrate Home Assistant WebSocket API.
-   [ ] Implement real-time dashboard updates.
-   [ ] Add notification support.

### v0.4 --- Smart Home Control

-   [ ] Control lights.
-   [ ] Control blinds and shutters.
-   [ ] Execute Home Assistant services.
-   [ ] Display device states.

### v1.0 --- Production Deployment

-   [ ] Configure Docker deployment on Raspberry Pi.
-   [ ] Configure Tailscale HTTPS access.
-   [ ] Set up GitHub Actions CI/CD.
-   [ ] Implement automated database backups.
-   [ ] Add application health monitoring.

------------------------------------------------------------------------

## ⚙️ Getting Started

### Prerequisites

-   Java 21+
-   Maven
-   Node.js and npm
-   Angular CLI
-   Docker and Docker Compose
-   A running Home Assistant instance
-   A Neon PostgreSQL account

### Configuration

Create an environment configuration file based on `infra/.env.example`.

Example environment variables:

``` dotenv
NEON_USER=your_database_user
NEON_PASSWORD=your_database_password
NEON_HOST=your_neon_host
NEON_DATABASE=neondb

HA_TOKEN=your_home_assistant_token
HA_BASE_URL=http://your_home_assistant_host:8123/api
```

**Never commit real credentials, access tokens or `.env` files to the
repository.**

### Run the Backend

``` bash
cd backend
./mvnw spring-boot:run
```

On Windows:

``` powershell
cd backend
.\mvnw.cmd spring-boot:run
```

### Run the Frontend

``` bash
cd frontend
npm install
npm start
```

The frontend development server runs separately during development. In
production, Angular is served by Nginx in its own container, separate
from the Spring Boot backend container.

### Build and run with Docker

``` bash
docker build -t home-dashboard-frontend ./frontend
docker build -t home-dashboard-backend ./backend
```

Run the frontend on port 8081 and backend on port 8080:

``` bash
docker run --rm -p 8081:80 home-dashboard-frontend
docker run --rm -p 8080:8080 home-dashboard-backend
```

Supply database and Home Assistant configuration to the backend using
environment variables when starting its container.

------------------------------------------------------------------------

## 🔐 Security

-   Remote access is provided through Tailscale.
-   Home Assistant API access uses Long-Lived Access Tokens.
-   Database connections use SSL.
-   Secrets are supplied through environment variables.
-   The backend port is bound to localhost on the Raspberry Pi and is
    not exposed directly to the public internet.
-   No credentials should be stored in source control.

------------------------------------------------------------------------

## 💾 Infrastructure

  Component                 Hosting
  ------------------------- -----------------------
  Spring Boot application   Raspberry Pi 3B+
  Angular application       Nginx container
  PostgreSQL database       Neon Cloud
  Smart home automation     Home Assistant
  Secure remote access      Tailscale
  Container runtime         Docker

The Raspberry Pi hosts the application only. PostgreSQL runs in Neon,
keeping database files and database transaction writes off the Raspberry
Pi's SD card.

------------------------------------------------------------------------

## 🧪 Testing

The project aims to include:

-   Backend unit tests.
-   Backend integration tests.
-   Mocked Home Assistant API tests using MockWebServer.
-   Frontend unit tests.
-   Automated builds and tests in GitHub Actions.

------------------------------------------------------------------------

## 📦 Deployment

The target deployment is Docker containers running on Raspberry Pi OS
64-bit. Both production images support the `linux/arm64` platform. The
frontend is intended to be exposed through Tailscale Serve over HTTPS;
the backend should only be reachable from the frontend or trusted
network.

------------------------------------------------------------------------

## 📄 License

This project is currently intended for personal use and experimentation.
A license may be added before public distribution.
