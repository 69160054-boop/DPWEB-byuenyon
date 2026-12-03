<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>To do or not to do</title>
    <style>
        body {
            font-family: sans-serif;
            background-color: #f4f4f9;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding-top: 50px;
            margin: 0;
        }

        button#newBtn {
            padding: 12px 28px;
            font-size: 1rem;
            font-weight: bold;
            background-color: #2b2d42;
            color: white;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            margin-bottom: 20px;
        }

        button#newBtn:hover {
            background-color: #d90429;
        }

        #ft_list {
            width: 350px;
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        #ft_list div {
            background-color: white;
            padding: 15px;
            border-radius: 6px;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
            cursor: pointer;
            word-wrap: break-word;
            transition: background-color 0.2s ease;
        }

        #ft_list div:hover {
            background-color: #ffe5ec;
            text-decoration: line-through;
        }
    </style>
</head>
<body>

    <button id="newBtn">New</button>
    <div id="ft_list"></div>

    <script src="todo.js"></script>
</body>
</html>

const ftList = document.getElementById('ft_list');
const newBtn = document.getElementById('newBtn');
const COOKIE_NAME = 'ft_todo_list';

// Save current DOM list items into a browser cookie
function saveCookies() {
    const items = [];
    const divs = ftList.querySelectorAll('div');
    divs.forEach(div => {
        items.push(div.textContent);
    });

    const jsonStr = encodeURIComponent(JSON.stringify(items));
    // Set cookie expiration for 7 days
    const date = new Date();
    date.setTime(date.getTime() + (7 * 24 * 60 * 60 * 1000));
    document.cookie = `${COOKIE_NAME}=${jsonStr}; expires=${date.toUTCString()}; path=/; SameSite=Lax`;
}

// Read the cookie value by name
function getCookie(name) {
    const cookies = document.cookie.split('; ');
    for (let i = 0; i < cookies.length; i++) {
        const parts = cookies[i].split('=');
        if (parts[0] === name) {
            return decodeURIComponent(parts.slice(1).join('='));
        }
    }
    return null;
}

// Create a TO DO div and insert it at the top of #ft_list
function addTodoElement(text, save = true) {
    const div = document.createElement('div');
    div.textContent = text;

    // Click to confirm and permanently remove from DOM
    div.addEventListener('click', function () {
        if (confirm('Do you want to remove this TO DO?')) {
            div.remove();
            saveCookies();
        }
    });

    // Insert at the top of the list
    ftList.insertBefore(div, ftList.firstChild);

    if (save) {
        saveCookies();
    }
}

// Load saved tasks from cookie on page load
window.addEventListener('DOMContentLoaded', () => {
    const savedData = getCookie(COOKIE_NAME);
    if (savedData) {
        try {
            const items = JSON.parse(savedData);
            // Iterate in reverse so insertBefore preserves the exact top-to-bottom order
            for (let i = items.length - 1; i >= 0; i--) {
                addTodoElement(items[i], false);
            }
        } catch (e) {
            console.error('Failed to parse cookie data', e);
        }
    }
});

// Prompt user when clicking 'New'
newBtn.addEventListener('click', () => {
    const task = prompt('Enter a new TO DO:');
    if (task !== null && task.trim() !== '') {
        addTodoElement(task.trim(), true);
    }
});
