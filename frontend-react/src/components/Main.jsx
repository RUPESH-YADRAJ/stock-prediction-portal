import React from "react";

const Main = () => {
  return (
    <>
      <div className="container">
        <div className="p-5 text-center bg-light-dark rounded">
          <h1 className="text-light">Stock Prediction App</h1>
          <p className="text-light lead">
            The stock prediction application utilizes machine learning
            techniques, specially employing Keras, and LSTM model, integrated
            within the django framework. It forecast future stock prices by
            analyzing 100-day and 200-day moving averages, essential indicators
            widely used by stock analysts to inform trading and investment
            decisions.
          </p>
          <a className="btn btn-outline-warning" href="">
            Login
          </a>
        </div>
      </div>
    </>
  );
};

export default Main;
