import re
import math
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

def evaluate_password(password):
    """
    Evaluates password strength based on several criteria.
    Returns a dictionary with score, level, and suggestions.
    """
    if not password:
        return {
            "score": 0,
            "level": "N/A",
            "suggestions": ["Please enter a password."]
        }

    score = 0
    suggestions = []

    # 1. Length Check
    if len(password) >= 12:
        score += 2
    elif len(password) >= 8:
        score += 1
    else:
        suggestions.append("Increase password length (minimum 8 characters).")

    # 2. Uppercase Check
    if re.search(r'[A-Z]', password):
        score += 1
    else:
        suggestions.append("Add uppercase characters.")

    # 3. Lowercase Check
    if re.search(r'[a-z]', password):
        score += 1
    else:
        suggestions.append("Add lowercase characters.")

    # 4. Numbers Check
    if re.search(r'[0-9]', password):
        score += 1
    else:
        suggestions.append("Add numbers.")

    # 5. Special Characters Check
    if re.search(r'[!@#$%^&*(),.?":{}|<>]', password):
        score += 1
    else:
        suggestions.append("Add special characters (e.g., @, #, $).")

    # Determine Strength Level
    if score >= 6:
        level = "Very Strong"
    elif score >= 4:
        level = "Strong"
    elif score >= 2:
        level = "Medium"
    else:
        level = "Weak"

    return {
        "score": score,
        "level": level,
        "suggestions": suggestions
    }

@app.route('/')
def index():
    """Renders the main dashboard page."""
    return render_template('index.html')

@app.route('/analyze', methods=['POST'])
def analyze():
    """Handles real-time password analysis requests via AJAX."""
    data = request.get_json()
    password = data.get('password', '')
    
    analysis = evaluate_password(password)
    return jsonify(analysis)

if __name__ == '__main__':
    # Running on default port 5000
    app.run(debug=True)
