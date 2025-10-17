document.querySelector('#github-user-seed123').addEventListener('submit', async function(event) {
    event.preventDefault();
    const username = document.querySelector('#username').value;
    const token = ''; // Optionally set your token here
    const url = `https://api.github.com/users/${username}${token ? '?token=' + token : ''}`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        if (response.ok) {
            document.querySelector('#github-created-at').textContent = new Date(data.created_at).toISOString().split('T')[0];
        } else {
            document.querySelector('#github-created-at').textContent = 'User not found';
        }
    } catch (error) {
        document.querySelector('#github-created-at').textContent = 'Error fetching data';
    }
});