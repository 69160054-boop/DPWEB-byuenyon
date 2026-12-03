<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Change Background</title>
    <link rel="stylesheet" href="backgroound.css">
</head>
<body>

    <button id="colorBtn">Click me!</button>

    <script src="backgroound.js"></script>
</body>
</html>

body {
    margin: 0;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: background-color 0.3s ease;
}

button {
    padding: 15px 30px;
    font-size: 1.2rem;
    font-family: sans-serif;
    font-weight: bold;
    cursor: pointer;
    border: 2px solid #333;
    border-radius: 8px;
    background-color: white;
    color: #333;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
}

button:active {
    transform: scale(0.97);
}

const button = document.getElementById('colorBtn');

function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

button.addEventListener('click', () => {
    document.body.style.backgroundColor = getRandomColor();
});
