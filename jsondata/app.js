const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1ZDgyMDlhZTJjODA0OTY3OGJiOGI3MjA1YWE1M2EyMCIsIm5iZiI6MTcxNzUwMTM2Ny44NDE5OTk4LCJzdWIiOiI2NjVlZmRiNzhkZGMzMjBkZTI5ZDc5MTEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.5Ruo0CjzFl2e7Y8GJvZdFWNCJ2qTC1ntwXElwJqsL54'
    }
};
  

  
  fetch('https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1', options)
    .then(res => res.json())
    .then(data => {
      const movies = data.results;
      const container = document.getElementById('movies-container');
  
      movies.forEach(movie => {
        const card = document.createElement('div');
        card.classList.add('movie-card');
  
        const img = document.createElement('img');
        img.src = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
        img.alt = movie.title;
        img.classList.add('movie-poster');
  
        const details = document.createElement('div');
        details.classList.add('movie-details');
  
        const title = document.createElement('div');
        title.classList.add('movie-title');
        title.textContent = movie.title;
  
        const date = document.createElement('div');
        date.classList.add('movie-date');
        date.textContent = `Release: ${movie.release_date}`;
  
        details.appendChild(title);
        details.appendChild(date);
        card.appendChild(img);
        card.appendChild(details);
        container.appendChild(card);
      });
    })
    .catch(err => console.error(err));
  