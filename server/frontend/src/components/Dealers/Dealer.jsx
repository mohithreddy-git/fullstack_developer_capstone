import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './Dealers.css';
import '../assets/style.css';
import positiveIcon from '../assets/positive.svg';
import neutralIcon from '../assets/neutral.svg';
import negativeIcon from '../assets/negative.svg';
import reviewIcon from '../assets/reviewicon.svg';
import Header from '../Header/Header';

const Dealer = () => {
  const [dealer, setDealer] = useState({});
  const [reviews, setReviews] = useState([]);
  const [unreviewed, setUnreviewed] = useState(false);
  const [postReview, setPostReview] = useState(<></>);

  const currUrl = window.location.href;
  const rootUrl = currUrl.substring(0, currUrl.indexOf('dealer'));
  const params = useParams();
  const id = params.id;
  const dealerUrl = rootUrl + `djangoapp/dealer/${id}`;
  const reviewsUrl = rootUrl + `djangoapp/reviews/dealer/${id}`;
  const postReviewUrl = rootUrl + `postreview/${id}`;

  const getDealer = async () => {
    const res = await fetch(dealerUrl, { method: 'GET' });
    const retobj = await res.json();
    if (retobj.status === 200) {
      const dealerObjs = Array.from(retobj.dealer || []);
      if (dealerObjs.length > 0) {
        setDealer(dealerObjs[0]);
      }
    }
  };

  const getReviews = async () => {
    const res = await fetch(reviewsUrl, { method: 'GET' });
    const retobj = await res.json();
    if (retobj.status === 200) {
      if (retobj.reviews && retobj.reviews.length > 0) {
        setReviews(retobj.reviews);
      } else {
        setUnreviewed(true);
      }
    }
  };

  const sentiIcon = (sentiment) => {
    return sentiment === 'positive'
      ? positiveIcon
      : sentiment === 'negative'
      ? negativeIcon
      : neutralIcon;
  };

  useEffect(() => {
    getDealer();
    getReviews();
    if (sessionStorage.getItem('username')) {
      setPostReview(
        <a href={postReviewUrl} className="btn btn-info" style={{ marginLeft: '14px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          <img src={reviewIcon} style={{ width: '24px', height: '24px' }} alt="Post Review" />
          Write a Review
        </a>
      );
    }
  }, []);

  return (
    <div>
      <Header />
      <div style={{ margin: '20px 3%' }}>
        <h1 style={{ color: '#0d3b46', display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
          {dealer.full_name}
          {postReview}
        </h1>
        <h4 style={{ color: '#52606d' }}>
          {dealer.city}, {dealer.address}, Zip - {dealer.zip}, {dealer.state}
        </h4>
      </div>
      <div className="reviews_panel">
        {reviews.length === 0 && unreviewed === false ? (
          <p>Loading Reviews...</p>
        ) : unreviewed === true ? (
          <div>No reviews yet!</div>
        ) : (
          reviews.map((review) => (
            <div className="review_panel" key={review.id}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img src={sentiIcon(review.sentiment)} className="emotion_icon" alt={review.sentiment} />
                <span style={{ textTransform: 'capitalize', fontWeight: 600, color: '#334e68' }}>
                  {review.sentiment}
                </span>
              </div>
              <div className="review">{review.review}</div>
              <div className="reviewer">
                <strong>{review.name}</strong> — {review.car_make} {review.car_model} ({review.car_year})
                {review.purchase_date ? <div>Purchased: {review.purchase_date}</div> : null}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dealer;
