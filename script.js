const form = document.getElementById('adoptionForm');
if (form) {
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent the default form submission

        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const address = document.getElementById('address').value;
        const catChoice = document.getElementById('cat-choice').value;

        if (Cat=== "Josie") {
            const message = `Thank you, ${fullName}, for your interest in adopting ${catChoice}. We will contact you at ${email} or ${phone} to discuss the next steps.`;
            document.getElementById('idformMessage').textContent = message;
        } else if (Cat=== "Nacho") {
            const message = `Thank you, ${fullName}, for your interest in adopting ${catChoice}. We will contact you at ${email} or ${phone} to discuss the next steps.`;
            document.getElementById('idformMessage').textContent = message;
        } else if (Cat=== "Sweetie") {
            const message = `Thank you, ${fullName}, for your interest in adopting ${catChoice}. We will contact you at ${email} or ${phone} to discuss the next steps.`;
            document.getElementById('idformMessage').textContent = message;
        } else {
            messageBox.style.color = rgb(239, 152, 210);
            messaageBox.textContent = 'Yay, ${name}! You have successfully submitted your adoption application for ${catChoice}. We will contact you at ${email} or ${phone} to discuss the next steps.';
        }
    });
}