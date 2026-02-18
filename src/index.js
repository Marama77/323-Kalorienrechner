// -------- State --------
let entries = [];

// -------- Pure Functions --------
const addEntry = (list, entry) => [...list, entry];

const deleteEntry = (list, index) =>
    list.filter((_, i) => i !== index);

const calculateTotal = list =>
    list.reduce((sum, item) => sum + item.calories, 0);

// -------- DOM Update --------
const updateTable = () => {
    const tableBody = document.getElementById("tableBody");
    tableBody.innerHTML = "";

    entries.forEach((entry, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td class="p-2">${entry.name}</td>
            <td class="p-2">${entry.calories}</td>
            <td class="p-2 text-center">
                <button data-index="${index}"
                    class="delete bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">
                    Löschen
                </button>
            </td>
        `;

        tableBody.appendChild(row);
    });

    document.getElementById("totalCalories").textContent =
        calculateTotal(entries);
};

// -------- Event Handler --------
document.getElementById("add").addEventListener("click", () => {
    const nameInput = document.getElementById("name");
    const caloriesInput = document.getElementById("calories");

    const name = nameInput.value.trim();
    const calories = parseInt(caloriesInput.value);

    if (!name || isNaN(calories)) return;

    const newEntry = { name, calories };

    entries = addEntry(entries, newEntry);
    updateTable();

    nameInput.value = "";
    caloriesInput.value = "";
});

// Event Delegation für Löschen
document.getElementById("tableBody").addEventListener("click", e => {
    if (e.target.classList.contains("delete")) {
        const index = parseInt(e.target.dataset.index);
        entries = deleteEntry(entries, index);
        updateTable();
    }
});