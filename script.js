// Artist Data with more details
const artists = [
    { name: "METALLICA", genre: "Heavy Metal", day: "friday", description: "Heavy textures, memorable solos" },
    { name: "ALICE IN CHAINS", genre: "Grunge Metal", day: "saturday", description: "Operatic vocals with gritty guitars" },
    { name: "DEFTONES", genre: "Alternative Metal", day: "sunday", description: "Dreamy, dark, and sexual" },
    { name: "PANTERA", genre: "Groove Metal", day: "friday", description: "Menacing vocals and chugging rhythms" },
    { name: "SYSTEM OF A DOWN", genre: "Progressive Metal", day: "saturday", description: "Chaotic riffs with impactful undertones" },
    { name: "THREE DAYS GRACE", genre: "Post-Grunge Metal", day: "sunday", description: "Emotionally charged, and angst-ridden" },
    { name: "BLACK LABEL SOCIETY", genre: "Heavy Metal", day: "friday", description: "Crushingly heavy, yet melodic" },
    { name: "SLAYER", genre: "Thrash Metal", day: "saturday", description: "Technical brutality combined with extreme speeds" },
    { name: "KORN", genre: "Nu Metal", day: "sunday", description: "Cathartic vocals, raw and aggressive" }
];

// Schedule Data
const scheduleData = [
    { time: "19:30", artist: "METALLICA", stage: "War", day: "Day 1" },
    { time: "21:30", artist: "PANTERA", stage: "Pestilance", day: "Day 1" },
    { time: "22:30", artist: "BLACK LABEL SOCIETY", stage: "Famine", day: "Day 1" },
    { time: "21:00", artist: "ALICE IN CHAINS", stage: "Pestilance", day: "Day 2" },
    { time: "22:30", artist: "SYSTEM OF A DOWN", stage: "Famine", day: "Day 2" },
    { time: "23:00", artist: "SLAYER", stage: "Death", day: "Day 2" },
    { time: "20:00", artist: "KORN", stage: "War", day: "Day 3" },
    { time: "21:30", artist: "THREE DAYS GRACE", stage: "Famine", day: "Day 3" },
    { time: "23:00", artist: "DEFTONES", stage: "Death", day: "Day 3" }
];

// Display Lineup with Filter
function displayLineup() {
    const lineup = document.getElementById('lineup');
    if (!lineup) return;

    lineup.innerHTML = artists.map((artist, index) => `
        <div class="lineup-card">
            <div class="card-header">
                <h3>${artist.name}</h3>
                <span class="genre-badge">${artist.genre}</span>
            </div>
            <p class="artist-description">${artist.description}</p>
            <div class="artist-day">${artist.day.charAt(0).toUpperCase() + artist.day.slice(1)}</div>
        </div>
    `).join('');
}

// Filter Artists by Day
function filterArtists(day) {
    const lineup = document.getElementById('lineup');
    if (!lineup) return;

    let filtered = artists;
    if (day !== 'all') {
        filtered = artists.filter(a => a.day === day);
    }

    lineup.innerHTML = filtered.map(artist => `
        <div class="lineup-card">
            <div class="card-header">
                <h3>${artist.name}</h3>
                <span class="genre-badge">${artist.genre}</span>
            </div>
            <p class="artist-description">${artist.description}</p>
            <div class="artist-day">${artist.day.charAt(0).toUpperCase() + artist.day.slice(1)}</div>
        </div>
    `).join('');

    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

// Display Schedule
function displaySchedule(day) {
    const body = document.getElementById('schedule-body');
    if (!body) return;

    let filtered = scheduleData;
    if (day !== 'all') {
        filtered = scheduleData.filter(s => s.day === day);
    }

    body.innerHTML = filtered.map(item => `
        <tr>
            <td class="time-cell">${item.time}</td>
            <td class="artist-cell">${item.artist}</td>
            <td class="stage-cell">${item.stage}</td>
        </tr>
    `).join('');
}

// Show Day Schedule
function showDay(day) {
    displaySchedule(day);
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

// Submit Booking Form
function submitForm(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const ticketType = document.getElementById('ticket-type').value;
    const quantity = document.getElementById('quantity').value;
    const terms = document.getElementById('terms').checked;

    if (!name || !email || !phone || !ticketType || !quantity || !terms) {
        alert('Please fill all required fields');
        return;
    }

    // Hide form and show success
    document.getElementById('form').style.display = 'none';
    document.getElementById('success').style.display = 'block';

    // Populate confirmation details
    document.getElementById('confirm-email').textContent = email;
    document.getElementById('confirm-type').textContent = ticketType.toUpperCase();
    document.getElementById('confirm-qty').textContent = quantity;
}

// Reset Form
function resetForm() {
    document.getElementById('form').reset();
    document.getElementById('form').style.display = 'block';
    document.getElementById('success').style.display = 'none';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    displayLineup();
    displaySchedule('Day 1');
});
