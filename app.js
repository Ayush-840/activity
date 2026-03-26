// app.js

// Utilities
const showLoading = (containerId) => {
    const container = document.getElementById(containerId);
    container.innerHTML = '<div class="loader"></div>';
};

const showError = (containerId, message) => {
    const container = document.getElementById(containerId);
    container.innerHTML = `<div class="error-msg">⚠️ ${message}</div>`;
};

// 1. Dog Finder
document.getElementById('btn-get-dog').addEventListener('click', async () => {
    showLoading('dog-result');
    document.getElementById('btn-copy-dog').disabled = true;
    
    try {
        const response = await fetch('https://dog.ceo/api/breeds/image/random');
        if (!response.ok) throw new Error('Failed to fetch dog image');
        const data = await response.json();
        
        // Extract breed from URL
        // Example URL: https://images.dog.ceo/breeds/hound-afghan/n02085465_1001.jpg
        const parts = data.message.split('/');
        const breedIndex = parts.indexOf('breeds') + 1;
        let breed = 'Unknown Breed';
        if (breedIndex > 0 && breedIndex < parts.length) {
            breed = parts[breedIndex].replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase());
        }

        const container = document.getElementById('dog-result');
        container.innerHTML = `
            <img src="${data.message}" alt="A cute dog" class="dog-image">
            <h3 class="breed-name">${breed}</h3>
        `;
        
        const copyBtn = document.getElementById('btn-copy-dog');
        copyBtn.disabled = false;
        copyBtn.onclick = () => {
            navigator.clipboard.writeText(data.message);
            copyBtn.textContent = 'Copied!';
            setTimeout(() => { copyBtn.textContent = 'Copy URL'; }, 2000);
        };
    } catch (error) {
        showError('dog-result', error.message);
    }
});

// 2. Joke Generator
document.getElementById('btn-get-joke').addEventListener('click', async () => {
    fetchJoke();
});

document.getElementById('btn-next-joke').addEventListener('click', async () => {
    fetchJoke();
});

async function fetchJoke() {
    showLoading('joke-result');
    try {
        // Using the direct API link for better reliability
        const jokeUrl = 'https://official-joke-api.appspot.com/random_joke';
            
        const response = await fetch(jokeUrl);
        if (!response.ok) throw new Error('Failed to fetch joke. Please try again later.');
        const data = await response.json();
        
        document.getElementById('joke-result').innerHTML = `
            <div class="joke-setup">"${data.setup}"</div>
            <div class="joke-punchline">${data.punchline} 🤣</div>
        `;
        
        document.getElementById('btn-get-joke').style.display = 'none';
        document.getElementById('btn-next-joke').style.display = 'inline-block';
    } catch (error) {
        showError('joke-result', error.message);
    }
}

// 3. Random User
document.getElementById('btn-get-user').addEventListener('click', async () => {
    showLoading('user-result');
    try {
        const response = await fetch('https://randomuser.me/api/');
        if (!response.ok) throw new Error('Failed to fetch user');
        const data = await response.json();
        const user = data.results[0];
        
        document.getElementById('user-result').innerHTML = `
            <img src="${user.picture.large}" alt="User Portrait" class="user-avatar">
            <h3 class="user-name">${user.name.first} ${user.name.last}</h3>
            <div class="user-details">
                <p>📍 ${user.location.country}</p>
                <p>📧 ${user.email}</p>
                <p>🎂 Age: ${user.dob.age}</p>
                <p>📞 ${user.phone}</p>
            </div>
        `;
    } catch (error) {
        showError('user-result', error.message);
    }
});

// 4. JSON Explorer
document.getElementById('btn-get-json').addEventListener('click', async () => {
    const type = document.getElementById('json-type').value;
    showLoading('json-result');
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/${type}?_limit=5`);
        if (!response.ok) throw new Error(`Failed to fetch ${type}`);
        const data = await response.json();
        
        let html = '<ul class="json-list">';
        data.forEach(item => {
            let content = '';
            if (type === 'posts') {
                content = `<strong>${item.title}</strong><p>${item.body}</p>`;
            } else if (type === 'comments') {
                content = `<strong>${item.email}</strong><p>${item.body}</p>`;
            } else if (type === 'albums') {
                content = `<strong>${item.title}</strong>`;
            } else if (type === 'photos') {
                // Showing thumbnail for photos
                content = `<img src="${item.thumbnailUrl}" alt="${item.title}" style="width:50px; height:50px; border-radius: 4px; vertical-align: middle; margin-right: 10px;"> <span>${item.title}</span>`;
            }
            html += `<li>${content}</li>`;
        });
        html += '</ul>';
        
        document.getElementById('json-result').innerHTML = html;
    } catch (error) {
        showError('json-result', error.message);
    }
});
