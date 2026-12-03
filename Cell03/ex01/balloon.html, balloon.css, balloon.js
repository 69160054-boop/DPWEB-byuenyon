<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Balloon</title>
    <style>
        body {
            margin: 0;
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            background-color: #f4f4f9;
        }

        #balloon {
            width: 200px;
            height: 200px;
            background-color: red;
            border-radius: 50%;
            cursor: pointer;
            transition: width 0.1s ease, height 0.1s ease, background-color 0.1s ease;
        }
    </style>
</head>
<body>

    <div id="balloon"></div>

    <script>
        const balloon = document.getElementById('balloon');
        const colors = ['red', 'green', 'blue'];
        let colorIndex = 0;
        let size = 200;

        function updateBalloon() {
            balloon.style.width = size + 'px';
            balloon.style.height = size + 'px';
            balloon.style.backgroundColor = colors[colorIndex];
        }

        // Grow by 10px and cycle colors forward (red -> green -> blue) on click
        balloon.addEventListener('click', () => {
            size += 10;
            colorIndex = (colorIndex + 1) % colors.length;

            // Explode if size exceeds 420px
            if (size > 420) {
                size = 200;
                colorIndex = 0;
            }

            updateBalloon();
        });

        // Shrink by 5px (min 200px) and cycle colors in reverse on mouse leave
        balloon.addEventListener('mouseleave', () => {
            if (size > 200) {
                size -= 5;
            }
            colorIndex = (colorIndex - 1 + colors.length) % colors.length;

            updateBalloon();
        });
    </script>

</body>
</html>
