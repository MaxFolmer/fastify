async function addTask() {
    const nameInput = document.getElementById('newTaskName');
    const name = nameInput.value;
    if (!name) return alert('Введите название');

    const response = await fetch('/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name })
    });

    if (response.ok) {
        location.reload();
    }
}

async function deleteTask(id) {
    if (!confirm('Удалить эту задачу?')) return;
    const response = await fetch(`/items/${id}`, { method: 'DELETE' });
    if (response.status === 204) {
        document.getElementById(`task-${id}`).remove();
    }
}

async function editTask(id) {
    const oldName = document.getElementById(`name-${id}`).innerText;
    const newName = prompt('Введите новое название:', oldName);
    if (newName && newName !== oldName) {
        const response = await fetch(`/items/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: newName })
        });
        if (response.ok) {
            document.getElementById(`name-${id}`).innerText = newName;
        }
    }
}