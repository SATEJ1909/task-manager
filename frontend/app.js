const API_URL = 'http://localhost:3000/api/v1/task';

// State variables to track application data
let tasks = [];
let isEditing = false;
let currentEditingTitle = null;

// DOM Element references for easy access
const taskForm = document.getElementById('task-form');
const taskList = document.getElementById('task-list');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const formTitle = document.querySelector('.form-card h2');

// Initialize the application when the DOM is ready
document.addEventListener('DOMContentLoaded', fetchTasks);

// Register event handlers
taskForm.addEventListener('submit', handleFormSubmit);
cancelBtn.addEventListener('click', resetForm);

/**
 * Fetches all tasks from the backend and updates the UI.
 * Handles network errors gracefully.
 */
async function fetchTasks() {
    try {
        const response = await fetch(`${API_URL}/view`);

        if (!response.ok) {
            throw new Error(`Server returned ${response.status} ${response.statusText}`);
        }

        const data = await response.json();

        if (data.success) {
            tasks = data.tasks;
            renderTasks();
        } else {
            showError(data.message || 'Failed to load tasks from server.');
        }
    } catch (error) {
        console.error('Fetch error:', error);
        showError('Could not connect to the server. Please check if the backend is running.');
    }
}

/**
 * Sends a new task to the backend.
 */
async function createTask(taskData) {
    try {
        const response = await fetch(`${API_URL}/create`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(taskData)
        });

        const data = await response.json();

        if (response.ok && data.success) {
            await fetchTasks();
            resetForm();
        } else {
            // Display specific error message from server if available
            alert(data.message || 'Failed to create task. Please try again.');
        }
    } catch (error) {
        console.error('Create error:', error);
        alert('A network error occurred while creating the task.');
    }
}

/**
 * Updates an existing task.
 * Note: The backend uses 'title' as the unique identifier, so we pass the 
 * original title to identify the task, and the data to update description/status.
 */
async function updateTask(originalTitle, taskData) {
    // Construct payload with original title to identify the resource
    const payload = {
        title: originalTitle,
        description: taskData.description,
        status: taskData.status
    };

    try {
        const response = await fetch(`${API_URL}/update`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (response.ok && data.success) {
            await fetchTasks();
            resetForm();
        } else {
            alert(data.message || 'Failed to update task.');
        }
    } catch (error) {
        console.error('Update error:', error);
        alert('A network error occurred while updating the task.');
    }
}

/**
 * Deletes a task by its title.
 */
async function deleteTask(title) {
    // Confirm intent with user before destructive action
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return;

    try {
        const response = await fetch(`${API_URL}/delete`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title })
        });

        const data = await response.json();

        if (response.ok && data.success) {
            fetchTasks(); // Refresh list to remove deleted item
        } else {
            alert(data.message || 'Failed to delete task.');
        }
    } catch (error) {
        console.error('Delete error:', error);
        alert('A network error occurred while deleting the task.');
    }
}

/**
 * Renders the list of tasks to the DOM.
 */
function renderTasks() {
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        taskList.innerHTML = `
            <div class="empty-state">
                <h3>No tasks yet</h3>
                <p>Create your first task to get started.</p>
            </div>
        `;
        return;
    }

    tasks.forEach(task => {
        const card = document.createElement('div');
        card.className = 'task-card';
        // Use safer innerHTML injection with escaped content to prevent XSS
        card.innerHTML = `
            <div class="task-header">
                <h3 class="task-title">${escapeHtml(task.title)}</h3>
                <span class="status-badge status-${task.status}">${formatStatus(task.status)}</span>
            </div>
            <p class="task-desc">${escapeHtml(task.description)}</p>
            <div class="task-actions">
                <button class="btn btn-sm btn-edit" onclick="startEdit('${escapeHtml(task.title)}')">Edit</button>
                <button class="btn btn-sm btn-delete" onclick="deleteTask('${escapeHtml(task.title)}')">Delete</button>
            </div>
        `;
        taskList.appendChild(card);
    });
}

function handleFormSubmit(e) {
    e.preventDefault();

    // Gather form data
    const formData = {
        title: document.getElementById('title').value.trim(),
        description: document.getElementById('description').value.trim(),
        status: document.getElementById('status').value
    };

    if (!formData.title || !formData.description) {
        alert('Please fill in all required fields.');
        return;
    }

    if (isEditing) {
        // In edit mode, we pass the original title to identify the task
        updateTask(currentEditingTitle, formData);
    } else {
        createTask(formData);
    }
}

/**
 * Prepares the form for editing a task.
 */
function startEdit(title) {
    const task = tasks.find(t => t.title === title);
    if (!task) return;

    // Fill form with existing data
    document.getElementById('title').value = task.title;
    // Disable title field as it's the unique ID in this backend implementation
    document.getElementById('title').disabled = true;
    document.getElementById('description').value = task.description;
    document.getElementById('status').value = task.status;

    // Update UI state to "Editing" mode
    isEditing = true;
    currentEditingTitle = title;
    submitBtn.textContent = 'Update Task';
    cancelBtn.classList.remove('hidden');
    formTitle.textContent = 'Edit Task';

    // Smooth scroll to form so user sees context
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetForm() {
    taskForm.reset();
    isEditing = false;
    currentEditingTitle = null;
    document.getElementById('title').disabled = false;
    submitBtn.textContent = 'Add Task';
    cancelBtn.classList.add('hidden');
    formTitle.textContent = 'Add New Task';
}

// --- Helper Functions ---

function formatStatus(status) {
    // Converts "in_progress" to "In Progress"
    return status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showError(msg) {
    taskList.innerHTML = `
        <div class="error-state" style="text-align: center; color: var(--danger-color); padding: 2rem;">
            <p>${msg}</p>
        </div>
    `;
}

// Make functions globally available for inline onclick handlers
window.deleteTask = deleteTask;
window.startEdit = startEdit;
