import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './Dealers.css';
import '../assets/style.css';
import Header from '../Header/Header';

const PostReview = () => {
  const [dealer, setDealer] = useState({});
  const [review, setReview] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('2024');
  const [date, setDate] = useState('2025-01-15');
  const [carmodels, setCarmodels] = useState([]);

  const currUrl = window.location.href;
  const rootUrl = currUrl.substring(0, currUrl.indexOf('postreview'));
  const params = useParams();
  const id = params.id;
  const dealerUrl = rootUrl + `djangoapp/dealer/${id}`;
  const reviewUrl = rootUrl + 'djangoapp/add_review';
  const carmodelsUrl = rootUrl + 'djangoapp/get_cars';

  const postreview = async () => {
    let name = sessionStorage.getItem('firstname') + ' ' + sessionStorage.getItem('lastname');
    if (name.includes('null')) {
      name = sessionStorage.getItem('username');
    }
    if (!model || review === '' || date === '' || year === '') {
      alert('All details are mandatory');
      return;
    }

    const modelSplit = model.split(' ');
    const makeChosen = modelSplit[0];
    const modelChosen = modelSplit.slice(1).join(' ');

    const jsoninput = JSON.stringify({
      name: name,
      dealership: id,
      review: review,
      purchase: true,
      purchase_date: date,
      car_make: makeChosen,
      car_model: modelChosen,
      car_year: year
    });

    const res = await fetch(reviewUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: jsoninput
    });

    const json = await res.json();
    if (json.status === 200) {
      window.location.href = window.location.origin + '/dealer/' + id;
    } else {
      alert('Unable to post review: ' + (json.message || 'Please log in first.'));
    }
  };

  const getDealer = async () => {
    const res = await fetch(dealerUrl, { method: 'GET' });
    const retobj = await res.json();
    if (retobj.status === 200) {
      const dealerobjs = Array.from(retobj.dealer || []);
      if (dealerobjs.length > 0) setDealer(dealerobjs[0]);
    }
  };

  const getCars = async () => {
    const res = await fetch(carmodelsUrl, { method: 'GET' });
    const retobj = await res.json();
    const carmodelsarr = Array.from(retobj.CarModels || []);
    setCarmodels(carmodelsarr);
    if (carmodelsarr.length > 0) {
      setModel(`${carmodelsarr[0].CarMake} ${carmodelsarr[0].CarModel}`);
    }
  };

  useEffect(() => {
    getDealer();
    getCars();
  }, []);

  return (
    <div>
      <Header />
      <div className="postreview_card">
        <h1 style={{ color: '#0d3b46', marginBottom: '16px' }}>{dealer.full_name}</h1>
        <label style={{ fontWeight: 600, marginBottom: '6px', display: 'block' }}>Your Review</label>
        <textarea
          id="review"
          cols="50"
          rows="6"
          className="form-control"
          placeholder="Share your experience with this dealership..."
          value={review}
          onChange={(e) => setReview(e.target.value)}
        />
        <div className="input_field_row">
          <label htmlFor="purchase_date">Purchase Date</label>
          <input
            id="purchase_date"
            type="date"
            className="form-control"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div className="input_field_row">
          <label htmlFor="cars">Car Make &amp; Model</label>
          <select
            name="cars"
            id="cars"
            className="form-select"
            value={model}
            onChange={(e) => setModel(e.target.value)}
          >
            <option value="" disabled>
              Choose Car Make and Model
            </option>
            {carmodels.map((carmodel, idx) => (
              <option key={idx} value={carmodel.CarMake + ' ' + carmodel.CarModel}>
                {carmodel.CarMake} {carmodel.CarModel}
              </option>
            ))}
          </select>
        </div>
        <div className="input_field_row">
          <label htmlFor="car_year">Car Year</label>
          <input
            id="car_year"
            type="number"
            className="form-control"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            max={2026}
            min={2015}
          />
        </div>
        <div style={{ marginTop: '20px' }}>
          <button className="btn btn-primary" onClick={postreview}>
            Post Review
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostReview;
