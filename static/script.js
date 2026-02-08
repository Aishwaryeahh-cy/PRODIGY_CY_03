document.addEventListener('DOMContentLoaded', () => {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.getElementById('togglePassword');
    const eyeIcon = toggleBtn.querySelector('i');
    const strengthBar = document.getElementById('strength-bar');
    const strengthLabel = document.getElementById('strength-label');
    const suggestionsList = document.getElementById('suggestions');

    // Toggle Password Visibility
    toggleBtn.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);

        // Update Icon
        eyeIcon.classList.toggle('fa-eye');
        eyeIcon.classList.toggle('fa-eye-slash');
    });

    // Real-time checking
    passwordInput.addEventListener('input', async (e) => {
        const password = e.target.value;

        if (!password) {
            updateUI(0, 'N/A', ['Type a password to see suggestions...']);
            return;
        }

        try {
            const response = await fetch('/analyze', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ password })
            });

            if (!response.ok) throw new Error('Network response was not ok');

            const data = await response.json();
            updateUI(data.score, data.level, data.suggestions);
        } catch (error) {
            console.error('Error analyzing password:', error);
        }
    });

    function updateUI(score, level, suggestions) {
        // Calculate width percentage (max score is 6)
        const percentage = (score / 6) * 100;
        strengthBar.style.width = `${percentage}%`;

        // Update Color and Label
        let color = '#ff4d4d'; // Weak
        if (level === 'Medium') color = '#ffa64d';
        if (level === 'Strong') color = '#4dff88';
        if (level === 'Very Strong') color = '#00f2ff';

        strengthBar.style.backgroundColor = color;
        strengthLabel.innerText = level;
        strengthLabel.style.color = color;

        // Update Suggestions
        suggestionsList.innerHTML = '';
        if (suggestions.length === 0) {
            const li = document.createElement('li');
            li.innerHTML = '<i class="fas fa-check-circle" style="color: #4dff88"></i> Password meets all security requirements.';
            suggestionsList.appendChild(li);
        } else {
            suggestions.forEach(suggestion => {
                const li = document.createElement('li');
                li.innerHTML = `<i class="fas fa-triangle-exclamation" style="color: #ffa64d"></i> ${suggestion}`;
                suggestionsList.appendChild(li);
            });
        }
    }
});
