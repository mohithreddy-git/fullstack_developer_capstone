import React, { useState, useEffect } from 'react';
import './Dealers.css';
import '../assets/style.css';
import Header from '../Header/Header';
import reviewIcon from '../assets/reviewicon.svg';

const Dealers = () => {
  const [dealersList, setDealersList] = useState([]);
  const [states, setStates] = useState([]);

  const dealerUrl = '/djangoapp/get_dealers';
  const dealerUrlByState = '/djangoapp/get_dealers/';

  const filterDealers = async (state) => {
    const url = state === 'All' ? dealerUrl : dealerUrlByState + state;
    const res = await fetch(url, { method: 'GET' });
    const retobj = await res.json();
    if (retobj.status === 200) {
      const stateDealers = Array.from(retobj.dealers || []);
      setDealersList(stateDealers);
    }
  };

  const getDealers = async () => {
    const res = await fetch(dealerUrl, { method: 'GET' });
    const retobj = await res.json();
    if (retobj.status === 200) {
      const allDealers = Array.from(retobj.dealers || []);
      const stateList = allDealers.map((dealer) => dealer.state);
      setStates(Array.from(new Set(stateList)));
      setDealersList(allDealers);
    }
  };

  useEffect(() => {
    getDealers();
  }, []);

  const isLoggedIn = sessionStorage.getItem('username') != null;

  return (
    <div>
      <Header />
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Dealer Name</th>
            <th>City</th>
            <th>Address</th>
            <th>Zip</th>
            <th>
              <select
                name="state"
                id="state"
                className="form-select"
                onChange={(e) => filterDealers(e.target.value)}
                defaultValue="All"
              >
                <option value="All">All States</option>
                {states.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </th>
            {isLoggedIn ? <th>Review Dealer</th> : null}
          </tr>
        </thead>
        <tbody>
          {dealersList.map((dealer) => (
            <tr key={dealer.id}>
              <td>{dealer.id}</td>
              <td>
                <a href={'/dealer/' + dealer.id} style={{ fontWeight: 600, color: '#0d3b46' }}>
                  {dealer.full_name}
                </a>
              </td>
              <td>{dealer.city}</td>
              <td>{dealer.address}</td>
              <td>{dealer.zip}</td>
              <td>{dealer.state}</td>
              {isLoggedIn ? (
                <td>
                  <a href={'/postreview/' + dealer.id} title="Post a review">
                    <img src={reviewIcon} className="review_icon" alt="Post Review" />
                  </a>
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dealers;
