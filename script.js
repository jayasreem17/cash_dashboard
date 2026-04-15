let cases = JSON.parse(localStorage.getItem("cases")) || [];

function addCase() {
  let input = document.getElementById("caseInput");
  let value = input.value.trim();

  if (value === "") {
    alert("Enter a case name");
    return;
  }

  cases.push(value);
  input.value = "";

  saveData();
  renderTable();
}

function renderTable() {
  let table = document.getElementById("caseTable");
  table.innerHTML = "";

  cases.forEach((c, index) => {
    table.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${c}</td>
        <td>
          <button class="edit-btn" onclick="editCase(${index})">Edit</button>
          <button class="delete-btn" onclick="deleteCase(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function deleteCase(index) {
  cases.splice(index, 1);
  saveData();
  renderTable();
}

function editCase(index) {
  let updated = prompt("Edit case name:", cases[index]);

  if (updated !== null && updated.trim() !== "") {
    cases[index] = updated.trim();
    saveData();
    renderTable();
  }
}

function searchCase() {
  let filter = document.getElementById("searchInput").value.toLowerCase();
  let rows = document.querySelectorAll("#caseTable tr");

  rows.forEach(row => {
    let text = row.children[1].innerText.toLowerCase();
    row.style.display = text.includes(filter) ? "" : "none";
  });
}

function saveData() {
  localStorage.setItem("cases", JSON.stringify(cases));
}

renderTable();