const resultEl = document.getElementById('result');
const generateBtn = document.getElementById('generate');
const clipboardBtn = document.getElementById('clipboard');

// حروف، اعداد و سیمبل‌ها برای ساخت رمز
const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';

function generatePassword() {
    let password = '';
    const length = 12; // طول رمز عبور
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }
    resultEl.innerText = password;
}

// کپی کردن رمز در کلیپ‌بورد
clipboardBtn.addEventListener('click', () => {
    const password = resultEl.innerText;
    if (!password) return;
    navigator.clipboard.writeText(password);
    alert('رمز عبور کپی شد!');
});

// تولید رمز هنگام کلیک روی دکمه
generateBtn.addEventListener('click', generatePassword);

// تولید یک رمز اولیه هنگام باز شدن صفحه
generatePassword();