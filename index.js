const pelangganId = 1; // Ganti dengan id pelanggan yang akan diedit
const updatedData = {
  nama: 'Ronaldo',
  email: 'ronaldo@example.com',
  no_tlp: '081234567890'
};

fetch(`http://localhost:3000/pelanggan/${pelangganId}`, {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(updatedData)
})
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));