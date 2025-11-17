document.addEventListener('DOMContentLoaded', async () => {
    const response = await fetch('/users');
    const users = await response.json();

    const tableBody = document.querySelector('#users-table tbody');
    users.forEach(user => {
        const row = document.createElement('tr');
        
        const firstNameCell = document.createElement('td');
        firstNameCell.textContent = user.firstname;
        row.appendChild(firstNameCell);
        
        const lastNameCell = document.createElement('td');
        lastNameCell.textContent = user.lastname;
        row.appendChild(lastNameCell);
        
        tableBody.appendChild(row);
    });
});
