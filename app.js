function addContact() {
  const name = document.getElementById('nameInput').value;
  if (name) {
    const li = document.createElement('li');
    li.textContent = name;
    document.getElementById('contactList').appendChild(li);
    document.getElementById('nameInput').value = '';
  }
}
