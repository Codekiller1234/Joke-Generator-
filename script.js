let btn = document.getElementById('button');
let joke = document.getElementById('para');
let audio=document.getElementById('laugh-audio');

btn.addEventListener('click', () => {

     joke.textContent = "Loading joke... 😂";
    fetch('https://official-joke-api.appspot.com/random_joke')
    .then(response => response.json())
    .then(data => {
        joke.textContent = data.setup + " — " + data.punchline;
         audio.play();

    })
    .catch(err => joke.textContent = "Failed to load joke.");
});

document.getElementById('toggle').addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

