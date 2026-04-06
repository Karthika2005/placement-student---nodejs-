function renderHome(students) {
  let html = `
  <html>
  <head>
    <title>Placement Database</title>
    <style>
      body {
        font-family: 'Segoe UI', sans-serif;
        background: linear-gradient(135deg, #1f1f2e, #2b2b45);
        color: #fff;
        padding: 30px;
      }
      h1 { text-align:center; color:#00d4ff; }
      form {
        background: rgba(255,255,255,0.08);
        padding:20px;
        border-radius:12px;
        text-align:center;
      }
      input { padding:10px; margin:8px; }
      button { padding:10px; border:none; border-radius:8px; }
      table { width:90%; margin:auto; border-collapse:collapse; }
      th, td { padding:12px; text-align:center; }
    </style>
  </head>
  <body>

  <h1>🎓 Student Placement Database</h1>

  <form method="POST" action="/add">
    <input name="name" placeholder="Name" required />
    <input name="department" placeholder="Department" required />
    <input name="cgpa" type="number" step="0.1" placeholder="CGPA" required />
    <input name="company" placeholder="Company" />
    <button type="submit">Add</button>
  </form>

  <table border="1">
    <tr>
      <th>Name</th>
      <th>Dept</th>
      <th>CGPA</th>
      <th>Placed</th>
      <th>Company</th>
      <th>Actions</th>
    </tr>
  `;

  students.forEach(s => {
    html += `
      <tr>
        <td>${s.name}</td>
        <td>${s.department}</td>
        <td>${s.cgpa}</td>
        <td>${s.placed}</td>
        <td>${s.company || "Not placed"}</td>
        <td>
          <a href="/edit/${s._id}">Edit</a>
          <a href="/delete/${s._id}">Delete</a>
        </td>
      </tr>
    `;
  });

  html += `</table></body></html>`;
  return html;
}

module.exports = renderHome;