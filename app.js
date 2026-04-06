function changecolor(color) {
            let a = document.getElementById('body')
            a.style.backgroundColor = color;

            let b = document.getElementById('text')
            b.innerText = "This is " + color + " background";
        }