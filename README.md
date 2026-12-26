# Best Cars Dealership — Full-Stack Capstone Project

A full-stack web application for **Best Cars Dealership**, a national car dealership network with local branches across the United States. Customers can browse dealerships, filter by state, read customer reviews with automated sentiment analysis, create accounts, and post new reviews. Administrators can manage car makes and models via the Django Admin portal.

## Project Name
**Best Cars Dealership Portal** (`fullstack_developer_capstone`)

## Architecture Overview

1. **Django Web Application (`server/djangoproj`, `server/djangoapp`)**
   - Manages user authentication (login, logout, registration)
   - Manages `CarMake` and `CarModel` data in SQLite
   - Serves React frontend build and static HTML pages (`Home.html`, `About.html`, `Contact.html`)
   - Acts as a proxy API gateway to the Dealerships/Reviews service and Sentiment Analyzer microservice
   - Endpoints:
     - `/djangoapp/login`, `/djangoapp/logout`, `/djangoapp/register`
     - `/djangoapp/get_cars`
     - `/djangoapp/get_dealers` and `/djangoapp/get_dealers/<state>`
     - `/djangoapp/dealer/<dealer_id>`
     - `/djangoapp/reviews/dealer/<dealer_id>`
     - `/djangoapp/add_review`

2. **React Frontend (`server/frontend`)**
   - Single-page application for browsing dealerships, filtering by state, viewing dealer reviews with sentiment icons, logging in/registering, and submitting reviews.
   - Static pages in `server/frontend/static/` (`About.html`, `Contact.html`, `Home.html`, `style.css`, `bootstrap.min.css`).

3. **Dealerships & Reviews Express-MongoDB Service (`server/database`)**
   - Node.js + Express + Mongoose service (with Docker Compose for MongoDB)
   - Endpoints:
     - `GET /fetchDealers`
     - `GET /fetchDealers/:state`
     - `GET /fetchDealer/:id`
     - `GET /fetchReviews`
     - `GET /fetchReviews/dealer/:id`
     - `POST /insert_review`

4. **Sentiment Analyzer Microservice (`server/djangoapp/microservices`)**
   - Flask microservice analyzing review text sentiment (`positive`, `negative`, `neutral`)
   - Endpoint: `GET /analyze/<text>`

5. **CI/CD & Containerization**
   - GitHub Actions workflow (`.github/workflows/main.yml`) for Python (`flake8`) and JavaScript (`jshint`) linting
   - Dockerfiles for Django, Express-MongoDB, and Sentiment Analyzer
   - Kubernetes manifest (`server/deployment.yaml`)

## Local Setup

```bash
# 1. Start Sentiment Analyzer (port 5050)
python3 server/djangoapp/microservices/app.py

# 2. Start Express-MongoDB service (port 3030)
cd server/database && npm install && node app.js

# 3. Build React frontend
cd server/frontend && npm install && npm run build

# 4. Run Django server (port 8000)
cd server && python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python3 manage.py makemigrations
python3 manage.py migrate
python3 manage.py createsuperuser
python3 manage.py runserver 0.0.0.0:8000
```

## License
Apache License 2.0
