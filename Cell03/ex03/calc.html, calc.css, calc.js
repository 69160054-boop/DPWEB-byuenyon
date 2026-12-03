<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Calculator</title>
    <style>
        body {
            font-family: sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            background-color: #f4f4f9;
        }
        form {
            display: flex;
            gap: 10px;
            background: white;
            padding: 25px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        input, select {
            padding: 10px;
            font-size: 1rem;
        }
    </style>
</head>
<body>

    <form id="calcForm">
        <!-- ช่องกรอกตัวเลขฝั่งซ้าย -->
        <input type="text" id="leftMember" placeholder="Left member">

        <!-- ตัวเลือกเครื่องหมายคำนวณ -->
        <select id="operator">
            <option value="+">+</option>
            <option value="-">-</option>
            <option value="*">*</option>
            <option value="/">/</option>
            <option value="%">%</option>
        </select>

        <!-- ช่องกรอกตัวเลขฝั่งขวา -->
        <input type="text" id="rightMember" placeholder="Right member">

        <!-- ปุ่ม Submit ตามโจทย์ -->
        <input type="submit" value="Try me!">
    </form>

    <script>
        const form = document.getElementById('calcForm');

        // ฟังก์ชันตรวจสอบว่าเป็นจำนวนเต็มบวกหรือศูนย์ (>= 0) เท่านั้น (ไม่รับทศนิยม, ค่าว่าง, หรือตัวอักษร)
        function isPositiveInteger(value) {
            return /^\d+$/.test(value.trim());
        }

        form.addEventListener('submit', function(event) {
            event.preventDefault(); // ป้องกันการรีเฟรชหน้าเว็บเมื่อกด submit

            const leftRaw = document.getElementById('leftMember').value;
            const rightRaw = document.getElementById('rightMember').value;
            const operator = document.getElementById('operator').value;

            // ตรวจสอบความถูกต้องของค่าที่กรอกทั้ง 2 ช่อง
            if (!isPositiveInteger(leftRaw) || !isPositiveInteger(rightRaw)) {
                alert('Error :(');
                return;
            }

            const left = parseInt(leftRaw.trim(), 10);
            const right = parseInt(rightRaw.trim(), 10);

            // ตรวจสอบการหารหรือหารเอาเศษด้วยศูนย์
            if ((operator === '/' || operator === '%') && right === 0) {
                alert("It's over 9000!");
                console.log("It's over 9000!");
                return;
            }

            let result;
            switch (operator) {
                case '+':
                    result = left + right;
                    break;
                case '-':
                    result = left - right;
                    break;
                case '*':
                    result = left * right;
                    break;
                case '/':
                    result = left / right;
                    break;
                case '%':
                    result = left % right;
                    break;
            }

            // แสดงผลลัพธ์ทั้งใน alert และ console
            alert(result);
            console.log(result);
        });
    </script>

</body>
</html>
