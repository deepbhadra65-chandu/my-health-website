// Check if user is logged in when page loads
window.addEventListener('DOMContentLoaded', function() {
    const currentUser = localStorage.getItem('currentUser');
    
    // If not logged in, go to login page
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }
    
    // Load user data
    loadUserData();
});

// Load existing user data
function loadUserData() {
    const username = localStorage.getItem('currentUser');
    const userString = localStorage.getItem('user_' + username);
    
    if (!userString) {
        alert('Error loading user data');
        return;
    }
    
    const user = JSON.parse(userString);
    
    // If profile exists, fill in the form
    if (user.profile) {
        document.getElementById('name').value = user.profile.name || '';
        document.getElementById('age').value = user.profile.age || '';
        document.getElementById('gender').value = user.profile.gender || '';
        document.getElementById('height').value = user.profile.height || '';
        document.getElementById('weight').value = user.profile.weight || '';
        document.getElementById('bpm').value = user.profile.bpm || '';
        
        // Show health metrics and routine
        displayMetrics(user.profile);
        displayRoutine(user.profile);
    }
}

// Save profile and calculate BMI
function saveProfile() {
    // Get all form values
    const name = document.getElementById('name').value;
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const bpm = parseInt(document.getElementById('bpm').value);
    
    // Validate - make sure all fields are filled
    if (!name || !age || !gender || !height || !weight || !bpm) {
        alert('Please fill all fields');
        return;
    }
    
    // Validate age
    if (age < 1 || age > 120) {
        alert('Please enter a valid age');
        return;
    }
    
    // Validate height
    if (height < 50 || height > 250) {
        alert('Please enter a valid height (50-250 cm)');
        return;
    }
    
    // Validate weight
    if (weight < 20 || weight > 300) {
        alert('Please enter a valid weight (20-300 kg)');
        return;
    }
    
    // Validate BPM
    if (bpm < 40 || bpm > 200) {
        alert('Please enter a valid heart rate (40-200 BPM)');
        return;
    }
    
    // Calculate BMI
    // Formula: BMI = weight (kg) / height (m)²
    const heightInMeters = height / 100;  // Convert cm to meters
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);
    
    // Create profile object
    const profile = {
        name: name,
        age: age,
        gender: gender,
        height: height,
        weight: weight,
        bpm: bpm,
        bmi: bmi,
        lastUpdated: new Date().toISOString()
    };
    
    // Get current user and update profile
    const username = localStorage.getItem('currentUser');
    const userString = localStorage.getItem('user_' + username);
    const user = JSON.parse(userString);
    
    user.profile = profile;
    user.profileComplete = true;
    
    // Save back to localStorage
    localStorage.setItem('user_' + username, JSON.stringify(user));
    
    alert('Profile saved successfully!');
    
    // Display metrics and routine
    displayMetrics(profile);
    displayRoutine(profile);
}

// Display health metrics with color coding
function displayMetrics(profile) {
    const metricsSection = document.getElementById('metrics-section');
    const metricsDisplay = document.getElementById('metrics-display');
    
    // Determine BMI category
    let bmiStatus, bmiColor, bmiAdvice;
    if (profile.bmi < 18.5) {
        bmiStatus = 'Underweight';
        bmiColor = 'status-warning';
        bmiAdvice = 'Consider increasing caloric intake with nutritious foods';
    } else if (profile.bmi < 25) {
        bmiStatus = 'Normal';
        bmiColor = 'status-normal';
        bmiAdvice = 'Maintain your healthy lifestyle!';
    } else if (profile.bmi < 30) {
        bmiStatus = 'Overweight';
        bmiColor = 'status-warning';
        bmiAdvice = 'Consider moderate exercise and balanced diet';
    } else {
        bmiStatus = 'Obese';
        bmiColor = 'status-danger';
        bmiAdvice = 'Consult healthcare provider for personalized plan';
    }
    
    // Determine heart rate status
    let bpmStatus, bpmColor;
    if (profile.bpm < 60) {
        bpmStatus = 'Below Normal';
        bpmColor = 'status-warning';
    } else if (profile.bpm <= 100) {
        bpmStatus = 'Normal';
        bpmColor = 'status-normal';
    } else {
        bpmStatus = 'Above Normal';
        bpmColor = 'status-warning';
    }
    
    // Create HTML for metrics display
    metricsDisplay.innerHTML = `
        <div class="metric-card">
            <h3>Body Mass Index (BMI)</h3>
            <div class="metric-value">${profile.bmi}</div>
            <div class="metric-status ${bmiColor}">${bmiStatus}</div>
            <p style="margin-top: 10px;">${bmiAdvice}</p>
        </div>
        
        <div class="metric-card">
            <h3>Heart Rate (BPM)</h3>
            <div class="metric-value">${profile.bpm} BPM</div>
            <div class="metric-status ${bpmColor}">${bpmStatus}</div>
        </div>
        
        <div class="metric-card">
            <h3>Profile Information</h3>
            <p><strong>Name:</strong> ${profile.name}</p>
            <p><strong>Age:</strong> ${profile.age} years</p>
            <p><strong>Gender:</strong> ${profile.gender}</p>
            <p><strong>Height:</strong> ${profile.height} cm</p>
            <p><strong>Weight:</strong> ${profile.weight} kg</p>
        </div>
    `;
    
    // Show the metrics section
    metricsSection.style.display = 'block';
}

// Generate personalized routine based on profile
function displayRoutine(profile) {
    const routineSection = document.getElementById('routine-section');
    const routineDisplay = document.getElementById('routine-display');
    
    // Choose exercises based on BMI
    let exercises = [];
    
    if (profile.bmi < 18.5) {
        exercises = ['Light yoga (15 min)', 'Walking (20 min)', 'Strength training (20 min)'];
    } else if (profile.bmi < 25) {
        exercises = ['Morning jog (30 min)', 'Strength training (30 min)', 'Stretching (15 min)'];
    } else if (profile.bmi < 30) {
        exercises = ['Brisk walking (40 min)', 'Swimming (30 min)', 'Light cardio (25 min)'];
    } else {
        exercises = ['Walking (30 min)', 'Water aerobics (30 min)', 'Light exercises (20 min)'];
    }
    
    // Create daily routine
    const routine = [
        { time: '06:00', activity: 'Wake up and drink water' },
        { time: '06:30', activity: exercises[0] },
        { time: '07:30', activity: 'Healthy breakfast' },
        { time: '08:00', activity: 'Start daily activities' },
        { time: '12:30', activity: 'Nutritious lunch' },
        { time: '13:00', activity: 'Short walk (10 min)' },
        { time: '18:00', activity: exercises[1] },
        { time: '19:00', activity: 'Dinner' },
        { time: '21:00', activity: exercises[2] },
        { time: '22:00', activity: 'Prepare for bed' },
        { time: '22:30', activity: 'Sleep' }
    ];
    
    // Create HTML for routine
    let routineHTML = '<div class="routine-timeline">';
    routine.forEach(item => {
        routineHTML += `
            <div class="routine-item">
                <div class="routine-time">${item.time}</div>
                <div class="routine-activity">${item.activity}</div>
            </div>
        `;
    });
    routineHTML += '</div>';
    
    routineDisplay.innerHTML = routineHTML;
    routineSection.style.display = 'block';
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('currentUser');
        window.location.href = 'login.html';
    }
}
