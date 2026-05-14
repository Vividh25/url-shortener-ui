import axios from "axios";
import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [url, setUrl] = useState("");
  // const [postData, setPostData] = useState('');
  const [result, setResult] = useState(null);
  const [shortUrl, setShortUrl] = useState("");
  const [analytics, setAnalytics] = useState([]);
  const [analyticsCode, setAnalyticsCode] = useState("");
  const [searched, setSearched] = useState(false);
  const [allUrls, setAllUrls] = useState([]);

  const fetchAllUrls = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/urls");
      setAllUrls(response.data);
    } catch (error) {
      console.error("Error fetching all URLs: ", error);
    }
  };

  const deleteUrl = async (shortCode) => {
    try {
      await axios.delete(`http://localhost:8080/api/urls/${shortCode}`);
      fetchAllUrls();
    } catch (error) {
      console.error("Error deleting URL: ", error);
    }
  };

  useEffect(() => {
    fetchAllUrls();
  }, []);

  const createShortUrl = async () => {
    try {
      const payload = {
        originalUrl: url,
      };

      const response = await axios.post(
        "http://localhost:8080/api/urls",
        payload,
      );
      console.log("Success: ", response.data);
      setResult(response.data);
      fetchAllUrls();
      setShortUrl(response.data.shortUrl);
    } catch (error) {
      console.error("Error: ", error);
    }
  };

  const getAnalytics = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/api/analytics/${analyticsCode}`,
      );
      console.log(analyticsCode);
      console.log("Analytics: ", response.data);
      setAnalytics(response.data);
      setSearched(true);
    } catch (error) {
      console.error("Error fetching analytics: ", error);
    }
  };

  function handleUrlChange(event) {
    setUrl(event.target.value);
  }

  return (
    <div className="App">
      <div className="left-panel">
        <div className="card">
          <h1>URL Shortener</h1>
          <div className="input-row">
            <input
              placeholder="Enter your url"
              onChange={handleUrlChange}
              value={url}
            />
          </div>
          <div className="input-row">
            <button onClick={createShortUrl}>Generate Short URL</button>
          </div>
        </div>

        <div className="result">
          {result ? (
            <a href={result.shortUrl}>{result.shortUrl}</a>
          ) : (
            <p>No short URL generated yet.</p>
          )}
        </div>

        <h1>Check Analytics</h1>
        <div className="input-row">
          <input
            placeholder="Enter short url"
            onChange={(e) => setAnalyticsCode(e.target.value)}
            value={analyticsCode}
          />
        </div>

        <div className="input-row">
          <button onClick={getAnalytics}>Check Analytics</button>
        </div>

        <div>
          {analytics.length === 0 && searched ? (
            <p>No analytics found for this code</p>
          ) : (
            analytics.map((event, index) => (
              <div key={index} className="event-card">
                <p>IP Address: {event.ipAddress}</p>
                <p>User Agent: {event.userAgent}</p>
                <p>Clicked At: {event.clickedAt}</p>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="right-panel">
        <div className="card">
          <h1>All URLs</h1>
          {allUrls.length === 0 ? (
            <p>No URLs found.</p>
          ) : (
            allUrls.map(
              (urlObj, index) => (
                console.log(urlObj),
                (
                  <div key={index} className="url-card">
                    <div className="url-info">
                      <div className="url-text">
                        <p>Original URL: {urlObj.originalUrl}</p>
                        <p>
                          Short URL:{" "}
                          <a href={urlObj.shortUrl}>{urlObj.shortUrl}</a>
                        </p>
                      </div>

                      <div className="del-btn">
                        <button onClick={() => deleteUrl(urlObj.shortCode)}>
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                )
              ),
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
