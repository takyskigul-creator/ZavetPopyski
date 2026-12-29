const form = document.querySelector("#registration");
        const setErr = (id, msg) => {
            const el = document.querySelector("#err-" + id);
            if (el) el.textContent = msg;
        };

        if (form) form.addEventListener("submit", function(e) {
            e.preventDefault();
            let valid = true;

            const fields = ["lastName", "firstName", "birthDate", "country", "city", "email", "phone", "password", "confirmPassword", "nickname", "hours", "category", "mentor"];
            fields.forEach(f => setErr(f, ""));
            setErr("agree", "");

            const firstName = document.querySelector("#firstName").value.trim();
            const lastName = document.querySelector("#lastName").value.trim();
            const email = document.querySelector("#email").value.trim();
            const password = document.querySelector("#password").value;
            const confirmPassword = document.querySelector("#confirmPassword").value;
            const category = document.querySelector("#category").value;
            const agree = document.querySelector("#agree").checked;

            if (!lastName) { setErr("lastName", "Поле обязательно для заполнения"); valid = false; }
            if (!firstName || firstName.length < 2) { setErr("firstName", "Поле обязательно для заполнения (мин. 2 символа)"); valid = false; }
            if (!document.querySelector("#birthDate").value) { setErr("birthDate", "Поле обязательно для заполнения"); valid = false; }
            if (!document.querySelector("#country").value) { setErr("country", "Выберите страну"); valid = false; }
            if (!document.querySelector("#city").value.trim()) { setErr("city", "Поле обязательно для заполнения"); valid = false; }

            if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                setErr("email", "Введите корректный email");
                valid = false;
            }
            if (!document.querySelector("#phone").value.trim()) {
                setErr("phone", "Поле обязательно для заполнения");
                valid = false;
            }
            if (password.length < 8) {
                setErr("password", "Минимальная длина – 8 символов");
                valid = false;
            } else if (!/[A-ZА-Я]/.test(password) || !/[0-9]/.test(password)) {
                setErr("password", "Нужны заглавная буква и цифра");
                valid = false;
            }
            if (password !== confirmPassword) {
                setErr("confirmPassword", "Пароли не совпадают");
                valid = false;
            }
            if (!document.querySelector("#nickname").value.trim()) { setErr("nickname", "Поле обязательно для заполнения"); valid = false; }
            if (!document.querySelector("#hours").value) { setErr("hours", "Поле обязательно для заполнения"); valid = false; }
            if (!document.querySelector("#mentor").value) { setErr("mentor", "Выберите персонажа"); valid = false; }
            if (!category) { setErr("category", "Выберите отряд"); valid = false; }
            if (!agree) { setErr("agree", "Необходимо согласие с правилами"); valid = false; }

            if (!form.checkValidity()) { form.reportValidity(); valid = false; }

            if (valid) {
                document.querySelector("#resName").textContent = firstName + " " + lastName;
                document.querySelector("#resEmail").textContent = email;
                document.querySelector("#resCategory").textContent = category;
                form.style.display = "none";
                document.querySelector("#successBox").style.display = "block";
            }
        });
