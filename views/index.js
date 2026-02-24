async function addTask() {
    const nameInput = document.getElementById('newTaskName');
    const name = nameInput.value;
    if (!name) return alert('Введите название');
    try {
        const response = await fetch('/items', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name })
        });

        if (response.ok) {
            location.reload();
        } else {
            const errorData = await response.json();
            alert('Ошибка при добавлении задачи: ' + (errorData.error || 'Unknown error'));
        }
    } catch (err) {
        console.error('Ошибка при добавлении задачи:', err);
        alert('Не удалось добавить задачу');
    }
}

async function deleteTask(id) {
    if (!confirm('Удалить эту задачу?')) return;
    try {
        const response = await fetch(`/items/${id}`, { method: 'DELETE' });
    if (response.status === 204) {
        document.getElementById(`task-${id}`).remove();
    }
    }
    catch (err) {
        console.error('Ошибка при удалении задачи:', err);
        alert('Не удалось удалить задачу');
        return;
    }
}

async function editTask(id) {
    const oldName = document.getElementById(`name-${id}`).innerText;
    const newName = prompt('Введите новое название:', oldName);
    try {
        if (newName === null) return;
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
    catch (err) {
        console.error('Ошибка при редактировании задачи:', err);
        alert('Не удалось отредактировать задачу');
        return;
    }
}
