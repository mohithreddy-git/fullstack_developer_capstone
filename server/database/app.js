const express = require('express');
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3030;

app.use(cors());
app.use(require('body-parser').urlencoded({ extended: false }));
app.use(express.json());

const reviewsData = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'data', 'reviews.json'), 'utf8')
);
const dealershipsData = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'data', 'dealerships.json'), 'utf8')
);

const Reviews = require('./review');
const Dealerships = require('./dealership');

let useMongo = false;
const memoryDealerships = [...dealershipsData.dealerships];
const memoryReviews = [...reviewsData.reviews];

const mongoUri = process.env.MONGODB_URI || 'mongodb://mongo_db:27017/dealershipsDB';

async function initDatabase() {
  if (process.env.USE_MEMORY_DB === 'true') {
    console.log('Running in JSON/in-memory mode (USE_MEMORY_DB=true)');
    return;
  }
  try {
    await mongoose.connect(mongoUri, {
      dbName: 'dealershipsDB',
      serverSelectionTimeoutMS: 2000
    });
    useMongo = true;
    await Reviews.deleteMany({});
    await Reviews.insertMany(reviewsData.reviews);
    await Dealerships.deleteMany({});
    await Dealerships.insertMany(dealershipsData.dealerships);
    console.log('Connected to MongoDB and seeded dealerships/reviews');
  } catch (err) {
    useMongo = false;
    console.log(
      'MongoDB unavailable locally; falling back to seeded in-memory JSON store:',
      err.message
    );
  }
}

app.get('/', async (req, res) => {
  res.send('Welcome to the Mongoose API');
});

app.get('/fetchReviews', async (req, res) => {
  try {
    const documents = useMongo ? await Reviews.find() : memoryReviews;
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching documents' });
  }
});

app.get('/fetchReviews/dealer/:id', async (req, res) => {
  try {
    const dealerId = Number(req.params.id);
    let documents;
    if (useMongo) {
      documents = await Reviews.find({ dealership: dealerId });
    } else {
      documents = memoryReviews.filter((r) => Number(r.dealership) === dealerId);
    }
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching documents' });
  }
});

app.get('/fetchDealers', async (req, res) => {
  try {
    const documents = useMongo ? await Dealerships.find() : memoryDealerships;
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching dealerships' });
  }
});

app.get('/fetchDealers/:state', async (req, res) => {
  try {
    const stateParam = req.params.state;
    let documents;
    if (useMongo) {
      documents = await Dealerships.find({
        state: new RegExp(`^${stateParam}$`, 'i')
      });
    } else {
      documents = memoryDealerships.filter(
        (d) => d.state.toLowerCase() === stateParam.toLowerCase()
      );
    }
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching dealerships by state' });
  }
});

app.get('/fetchDealer/:id', async (req, res) => {
  try {
    const dealerId = Number(req.params.id);
    let documents;
    if (useMongo) {
      documents = await Dealerships.find({ id: dealerId });
    } else {
      documents = memoryDealerships.filter((d) => Number(d.id) === dealerId);
    }
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching dealership by id' });
  }
});

app.post('/insert_review', express.raw({ type: '*/*' }), async (req, res) => {
  try {
    let data = req.body;
    if (typeof req.body !== 'object' || Buffer.isBuffer(req.body)) {
      data = JSON.parse(req.body);
    }

    if (useMongo) {
      const documents = await Reviews.find().sort({ id: -1 });
      const newId = documents.length > 0 ? documents[0].id + 1 : 1;
      const review = new Reviews({
        id: newId,
        name: data.name,
        dealership: Number(data.dealership),
        review: data.review,
        purchase: Boolean(data.purchase),
        purchase_date: data.purchase_date,
        car_make: data.car_make,
        car_model: data.car_model,
        car_year: Number(data.car_year)
      });
      const savedReview = await review.save();
      res.json(savedReview);
    } else {
      const maxId = memoryReviews.reduce((max, r) => Math.max(max, r.id || 0), 0);
      const savedReview = {
        id: maxId + 1,
        name: data.name,
        dealership: Number(data.dealership),
        review: data.review,
        purchase: Boolean(data.purchase),
        purchase_date: data.purchase_date,
        car_make: data.car_make,
        car_model: data.car_model,
        car_year: Number(data.car_year)
      };
      memoryReviews.unshift(savedReview);
      res.json(savedReview);
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Error inserting review' });
  }
});

initDatabase().then(() => {
  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
});
