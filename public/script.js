async function loadCustomers() {
  try {
    const res = await fetch('/api/customers');
    const data = await res.json();
    displayCustomers(data);
  } catch (err) {
    console.error(err);
    alert('Could not load customers. See console.');
  }
}

async function addCustomer(e) {
  e.preventDefault();
  const form = e.target;
  const formData = Object.fromEntries(new FormData(form).entries());
  try {
    const res = await fetch('/api/customers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    const result = await res.json();
    document.getElementById('formMsg').innerText = result.message || 'Saved';
    form.reset();
    loadCustomers();
    setTimeout(()=> document.getElementById('formMsg').innerText = '', 3000);
  } catch (err) {
    console.error(err);
    alert('Error saving customer.');
  }
}

async function searchCustomers() {
  const q = document.getElementById('searchBox').value.trim();
  try {
    const res = await fetch('/api/search?q=' + encodeURIComponent(q));
    const data = await res.json();
    displayCustomers(data);
  } catch (err) {
    console.error(err);
    alert('Search failed.');
  }
}

function displayCustomers(customers) {
  const tbody = document.querySelector('#customerTable tbody');
  tbody.innerHTML = '';
  customers.forEach(c => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${c.ID}</td>
      <td>${escapeHtml(c.CompanyName)}</td>
      <td>${escapeHtml(c.CompanyMailID)}</td>
      <td>${escapeHtml(c.CompanyAddress)}</td>
      <td>${escapeHtml(c.CompanyContact1)}</td>
      <td>${escapeHtml(c.CompanyContact2 || '')}</td>
      <td>${escapeHtml(c.Country)}</td>
    `;
    tbody.appendChild(tr);
  });
}

function escapeHtml(text) {
  if (!text) return '';
  return text.replace(/[&<>"']/g, function(m) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]); });
}

document.getElementById('customerForm').addEventListener('submit', addCustomer);
window.addEventListener('DOMContentLoaded', loadCustomers);
