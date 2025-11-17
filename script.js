document.getElementById('signup-form').addEventListener('submit', async function(event) {
    event.preventDefault();

    const firstname = document.getElementById('firstname').value;
    const lastname = document.getElementById('lastname').value;

    const response = await fetch('/signup', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ firstname, lastname })
    });

    if (response.ok) {
        alert('Sign up successful!');
        document.getElementById('signup-form').reset();
    } else {
        alert('Sign up failed. Please try again.');
    }
});
