// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const tableBody = document.querySelector("#submissionsTable tbody");
  const statusEl = document.getElementById("formStatus");
  const clearBtn = document.getElementById("clearSubmissions");
  const yearEl = document.getElementById("year");

  // Safety check - ensure all elements exist
  if (!form || !tableBody || !statusEl || !clearBtn || !yearEl) {
    console.error("Required DOM elements not found");
    return;
  }

  yearEl.textContent = new Date().getFullYear();

  function sanitize(str = "") {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadEntries() {
    try {
      return JSON.parse(localStorage.getItem("submissions")) || [];
    } catch (e) {
      console.error("Failed to parse submissions", e);
      return [];
    }
  }

  function saveEntries(entries) {
    localStorage.setItem("submissions", JSON.stringify(entries));
  }

  function addRow(entry, id) {
    const row = document.createElement("tr");
    row.dataset.id = id;
    row.innerHTML = `<td>${sanitize(
      entry.name
    )}</td><td><a href="mailto:${sanitize(entry.email)}">${sanitize(
      entry.email
    )}</a></td><td>${sanitize(entry.message)}</td>
    
    <td><button class="delete-btn" data-id="${id}" aria-label="Delete submission">Delete</button></td>`;
    tableBody.appendChild(row);
  }

  function renderAll() {
    tableBody.innerHTML = "";
    const entries = loadEntries();
    if (entries.length === 0) {
      const emptyRow = document.createElement("tr");
      emptyRow.innerHTML = `<td colspan="4" style="text-align: center; color: var(--muted); padding: 32px;">No submissions yet. Submit a report using the form above.</td>`;
      tableBody.appendChild(emptyRow);
    } else {
      entries.forEach((entry, index) => addRow(entry, index));
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();

    if (!name || !email || !message) {
      statusEl.textContent = "Please complete all fields.";
      statusEl.style.color = "var(--muted)";
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      statusEl.textContent = "Please enter a valid email address.";
      statusEl.style.color = "#dc2626";
      return;
    }

    const entry = {
      name,
      email,
      message,
      createdAt: new Date().toISOString(),
    };

    const entries = loadEntries();
    entries.push(entry);
    saveEntries(entries);
    renderAll(); // Re-render to clear empty state if needed

    statusEl.textContent = "✓ Submission saved locally";
    statusEl.style.color = "#16a34a";

    setTimeout(() => {
      statusEl.textContent = "";
      statusEl.style.color = "var(--muted)";
    }, 3000);
    form.reset();
  });

  tableBody.addEventListener("click", (e) => {
    if (e.target.matches(".delete-btn")) {
      const id = Number(e.target.dataset.id);
      if (isNaN(id)) {
        console.error("Invalid ID for deletion");
        return;
      }
      const entries = loadEntries();
      if (id >= 0 && id < entries.length) {
        entries.splice(id, 1);
        saveEntries(entries);
        renderAll();
        statusEl.textContent = "✓ Submission deleted";
        statusEl.style.color = "#16a34a";
        setTimeout(() => {
          statusEl.textContent = "";
          statusEl.style.color = "var(--muted)";
        }, 2000);
      }
    }
  });

  clearBtn.addEventListener("click", () => {
    if (!confirm("Clear all submissions? This cannot be undone")) return;
    localStorage.removeItem("submissions");
    renderAll();
    statusEl.textContent = "✓ All submissions cleared";
    statusEl.style.color = "#16a34a";
    setTimeout(() => {
      statusEl.textContent = "";
      statusEl.style.color = "var(--muted)";
    }, 2000);
  });

  // Initialize by rendering all entries
  renderAll();
});
