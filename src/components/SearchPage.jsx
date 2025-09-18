import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

function SearchPage() {
  const BASE_URL = 'https://dummyjson.com/';
  const [searchByInpur, setSBInpur] = useState('');
  const [searchData, setSearchData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (searchByInpur.trim() === '') return;

    setLoading(true);
    axios
      .get(`${BASE_URL}posts/search?q=${searchByInpur}`)
      .then((res) => {
        setSearchData(res.data.posts);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [searchByInpur]);

  return (
    <>
      <Header searchByInpur={searchByInpur} setSBInpur={setSBInpur} />

      <main className="p-6">
        {loading ? (
          <p>Loading.....</p>
        ) : (
          <div className="mt-4">
            {searchData.length > 0 ? (
              searchData.map((post) => (
                <div key={post.id} className="p-3 border mb-2 rounded">
                  <h2 className="font-bold">{post.title}</h2>
                  <p>{post.body}</p>
                </div>
              ))
            ) : (
              searchByInpur && <p>No results found.</p>
            )}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}

export default SearchPage;
