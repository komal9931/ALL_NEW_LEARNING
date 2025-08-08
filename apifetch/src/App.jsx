// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./App.css";

// function App() {
//   const [catImage, setCatImage] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const fetchCat = async () => {
//     setLoading(true);
//     try {
//       const res = await axios.get("https://api.thecatapi.com/v1/images/search");
//       setCatImage(res.data[0].url);
//     } catch (err) {
//       console.error("Failed to fetch cat image:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchCat();
//   }, []);

//   return (
//     <div className="app-container">
//       <div className="card">
//         <h1 className="title">Random Cat 🐱</h1>
//         {loading ? (
//           <div className="loader">Loading...</div>
//         ) : (
//           <img src={catImage} alt="Random Cat" className="cat-img" />
//         )}
//         <button className="btn" onClick={fetchCat}>
//           Show Another Cat
//         </button>
//       </div>
//     </div>
//   );
// }

// export default App;

// import React, { useState } from "react";
// import axios from "axios";
// import "./App.css";

// function App() {
//   const [images, setImages] = useState([]);
//   const [limit, setLimit] = useState(5);
//   const [loading, setLoading] = useState(false);

//   const fetchCats = async () => {
//     setLoading(true);
//     try {
//       const response = await axios.get(
//         `https://api.thecatapi.com/v1/images/search?limit=${limit}`
//       );
//       setImages(response.data);
//       console.log(response);
//     } catch (error) {
//       console.error("Error fetching cat images:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="app-container">
//       <div className="card">
//         <h1 className="title">Cat Gallery 🐱</h1>

//         <div className="controls">
//           <label htmlFor="limit">Number of Cats:</label>
//           <input
//             id="limit"
//             type="number"
//             min="1"
//             max="20"
//             value={limit}
//             onChange={(e) => setLimit(e.target.value)}
//           />
//           <button className="btn" onClick={fetchCats}>
//             Search
//           </button>
//         </div>

//         {loading ? (
//           <div className="loader">Loading...</div>
//         ) : (
//           <div className="image-grid">
//             {images.map((img) => (
//               <img
//                 key={img.id || img.url}
//                 src={img.url}
//                 alt="Cat"
//                 className="cat-img"
//               />
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;
// import React, { useState } from "react";
// import axios from "axios";
// import "./App.css";

// function App() {
//   const [images, setImages] = useState([]);
//   const [limit, setLimit] = useState(5);
//   const [loading, setLoading] = useState(false);

//   const fetchCats = async () => {
//     setLoading(true);
//     try {
//       const response = await axios.get(
//         `https://api.thecatapi.com/v1/images/search?limit=${limit}`
//       );
//       setImages(response.data);
//     } catch (error) {
//       console.error("Error fetching cat images:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="app-container">
//       <div className="card">
//         <h1 className="title">Cat Gallery 🐱</h1>

//         <div className="controls">
//           <label htmlFor="limit">Number of Cats:</label>
//           <input
//             id="limit"
//             type="number"
//             min="1"
//             max="20"
//             value={limit}
//             onChange={(e) => setLimit(e.target.value)}
//           />
//           <button className="btn" onClick={fetchCats}>
//             Search
//           </button>
//         </div>

//         {/* <div className="image-grid">
//           {loading
//             ? Array.from({ length: limit }).map((_, idx) => (
//                 <div className="skeleton" key={idx}></div>
//               ))
//             : images.map((img) => (
//                 <img
//                   key={img.id || img.url}
//                   src={img.url}
//                   alt="Cat"
//                   className="cat-img"
//                 />
//               ))}
//         </div> */}

//         <div className="image-grid">
//           {loading
//             ? Array.from({ length: limit }).map((_, idx) => (
//                 <div className="img-wrapper" key={idx}>
//                   <div className="skeleton" />
//                   <div className="overlay-text">Loading...</div>
//                 </div>
//               ))
//             : images.map((img, index) => (
//                 <div className="img-wrapper" key={img.id || img.url}>
//                   <img src={img.url} alt="Cat" className="cat-img" />
//                   <div className="overlay-text">Cute Cat #{index + 1}</div>
//                 </div>
//               ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./App.css";

// function App() {
//   const [breeds, setBreeds] = useState([]);
//   const [selectedBreedId, setSelectedBreedId] = useState("");
//   const [breedInfo, setBreedInfo] = useState(null);
//   const [loading, setLoading] = useState(false);

//   // Fetch all breeds on mount
//   useEffect(() => {
//     axios
//       .get("https://api.thecatapi.com/v1/breeds")
//       .then((res) => setBreeds(res.data))
//       .catch((err) => console.error("Failed to fetch breeds", err));
//   }, []);

//   const fetchBreedInfo = async () => {
//     if (!selectedBreedId) return;
//     setLoading(true);
//     setBreedInfo(null);
//     try {
//       // Get image for selected breed
//       const imageRes = await axios.get(
//         `https://api.thecatapi.com/v1/images/search?breed_ids=${selectedBreedId}&include_breeds=true`
//       );
//       const imageData = imageRes.data[0];

//       if (imageData && imageData.breeds && imageData.breeds.length > 0) {
//         const breed = imageData.breeds[0];
//         setBreedInfo({
//           image: imageData.url,
//           name: breed.name,
//           description: breed.description,
//           temperament: breed.temperament,
//           origin: breed.origin,
//         });
//       } else {
//         const fallback = breeds.find((b) => b.id === selectedBreedId);
//         setBreedInfo({
//           image: null,
//           name: fallback.name,
//           description: fallback.description,
//           temperament: fallback.temperament,
//           origin: fallback.origin,
//         });
//       }
//     } catch (error) {
//       console.error("Error fetching breed data", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="app-container">
//       <div className="card">
//         <h1 className="title">Cat Breed Explorer 🐱</h1>

//         <div className="controls">
//           <select
//             value={selectedBreedId}
//             onChange={(e) => setSelectedBreedId(e.target.value)}
//           >
//             <option value="">Select a breed</option>
//             {breeds.map((breed) => (
//               <option key={breed.id} value={breed.id}>
//                 {breed.name}
//               </option>
//             ))}
//           </select>
//           <button className="btn" onClick={fetchBreedInfo}>
//             Show Info
//           </button>
//         </div>

//         {loading ? (
//           <div className="img-wrapper">
//             <div className="skeleton" />
//             <div className="overlay-text">Loading...</div>
//           </div>
//         ) : breedInfo ? (
//           <div className="breed-info">
//             {breedInfo.image ? (
//               <div className="img-wrapper">
//                 <img
//                   src={breedInfo.image}
//                   alt={breedInfo.name}
//                   className="cat-img"
//                 />
//                 <div className="overlay-text">{breedInfo.name}</div>
//               </div>
//             ) : (
//               <div className="img-wrapper">
//                 <div className="no-img">No Image Available</div>
//               </div>
//             )}
//             <p>
//               <strong>Origin:</strong> {breedInfo.origin}
//             </p>
//             <p>
//               <strong>Temperament:</strong> {breedInfo.temperament}
//             </p>
//             <p>
//               <strong>Description:</strong> {breedInfo.description}
//             </p>
//           </div>
//         ) : (
//           <p className="placeholder">Choose a breed to explore.</p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [breeds, setBreeds] = useState([]);
  const [selectedBreedId, setSelectedBreedId] = useState("");
  const [breedInfo, setBreedInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch all breeds on mount
  useEffect(() => {
    axios
      .get("https://api.thecatapi.com/v1/breeds")
      .then((res) => setBreeds(res.data))
      .catch((err) => console.error("Failed to fetch breeds", err));
  }, []);
  console.log(breeds);
  const fetchBreedInfo = async () => {
    if (!selectedBreedId) return;
    setLoading(true);
    setBreedInfo(null);
    try {
      // Get image for selected breed
      const imageRes = await axios.get(
        `https://api.thecatapi.com/v1/images/search?breed_ids=${selectedBreedId}&include_breeds=true`
      );
      console.log(imageRes);
      const imageData = imageRes?.data[0].url;
      console.log(imageData);

      if (imageData && imageData.breeds && imageData.breeds.length > 0) {
        const breed = imageData.breeds[0];
        setBreedInfo({
          image: breed,
          name: breed.name,
          description: breed.description,
          temperament: breed.temperament,
          origin: breed.origin,
        });
      } else {
        const fallback = breeds.find((b) => b.id === selectedBreedId);
        setBreedInfo({
          image: null,
          name: fallback.name,
          description: fallback.description,
          temperament: fallback.temperament,
          origin: fallback.origin,
        });
      }
      // console.log(imageRes);
    } catch (error) {
      console.error("Error fetching breed data", error);
    } finally {
      setLoading(false);
    }
  };

  console.log(breedInfo);

  return (
    <div className="app-container">
      <div className="card">
        <h1 className="title">Cat Breed Explorer 🐱</h1>

        <div className="controls">
          <select
            value={selectedBreedId}
            onChange={(e) => setSelectedBreedId(e.target.value)}
          >
            <option value="">Select a breed</option>
            {breeds.map((breed) => (
              <option key={breed.id} value={breed.id}>
                {breed.name}
              </option>
            ))}
          </select>
          <button className="btn" onClick={fetchBreedInfo}>
            Show Info
          </button>
        </div>

        {loading ? (
          <div className="img-wrapper">
            <div className="skeleton" />
            <div className="overlay-text">Loading...</div>
          </div>
        ) : breedInfo ? (
          <div className="breed-info">
            {breedInfo.image ? (
              <div className="img-wrapper">
                <img
                  src={breedInfo.image}
                  alt={breedInfo.name}
                  className="cat-img"
                />
                <div className="overlay-text">{breedInfo.name}</div>
              </div>
            ) : (
              <div className="img-wrapper">
                <div className="no-img">No Image Available</div>
              </div>
            )}
            <p>
              <strong>Origin:</strong> {breedInfo.origin}
            </p>
            <p>
              <strong>Temperament:</strong> {breedInfo.temperament}
            </p>
            <p>
              <strong>Description:</strong> {breedInfo.description}
            </p>
          </div>
        ) : (
          <p className="placeholder">Choose a breed to explore.</p>
        )}
      </div>
    </div>
  );
}

export default App;
