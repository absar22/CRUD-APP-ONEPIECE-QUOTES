const update = document.querySelector('#update-button');

update.addEventListener('click', _ => {
  fetch('/quotes', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Garp',
      quote: 'Luffy you are going to join Marines',
    }),
  })
  .then(res => {
    if (!res.ok) {
      throw new Error('Network response was not ok');
    }
    return res.json(); // parse JSON from server
  })
  .then(data => {
    console.log('Success:', data);
    // optionally reload page or update UI here
    window.location.reload();
  })
  .catch(error => {
    console.error('Error:', error);
  });
});


const deleteButton = document.getElementById('delete-button');
const messageDiv = document.getElementById('message');

deleteButton.addEventListener('click', () => {
  fetch('/quotes', {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Garp' }),
  })
  .then(res => res.json())
  .then(data => {
    messageDiv.textContent = data.message;
   
  })
  .catch(err => {
    messageDiv.textContent = 'Error deleting quote';
    console.error(err);
  });
});

