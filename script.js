//  artists data
const artists = [
    { 
    name: "METALLICA", genre: "Heavy Metal", day: "friday",
    description: "Heavy textures, memorable solos",
    image: "https://i.pinimg.com/736x/61/45/34/61453419e45be0347680501d626bfb60.jpg"
    },
    { 
    name: "ALICE IN CHAINS", genre: "Grunge Metal", day: "saturday",
    description: "Operatic vocals with gritty guitars",
    image: "https://bandlogos.wordpress.com/wp-content/uploads/2011/09/alice_in_chains_wallpaper.jpg"
    },
    { 
    name: "DEFTONES", genre: "Alternative Metal", day: "sunday",
    description: "Dreamy, dark, and sexual",
    image: "https://band-logos.com/wp-content/uploads/2024/09/deftones-band-logo-script-1.jpg"
    },
    { 
    name: "PANTERA", genre: "Groove Metal", day: "friday",
    description: "Menacing vocals and chugging rhythms",
    image: "https://i.pinimg.com/736x/f6/49/ee/f649eef9bebb437f1f533523305c14af.jpg"
    },
    { 
    name: "SYSTEM OF A DOWN", genre: "Progressive Metal", day: "saturday",
    description: "Chaotic riffs with impactful undertones",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcq0TBnC1r7zLEm5DIYhWcVdNEnoUcuWYmYA&s"
    },
    { 
    name: "THREE DAYS GRACE", genre: "Post-Grunge Metal", day: "sunday",
    description: "Emotionally charged, and angst-ridden",
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/97c27026-bc79-47ff-83f4-2c1fc51399e5/dkm8bp6-f8527869-9bab-457d-80ef-d92072ac9423.png/v1/fill/w_894,h_894,q_70,strp/three_days_grace_logo__by_mitchellthelegend_dkm8bp6-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTAyNCIsInBhdGgiOiIvZi85N2MyNzAyNi1iYzc5LTQ3ZmYtODNmNC0yYzFmYzUxMzk5ZTUvZGttOGJwNi1mODUyNzg2OS05YmFiLTQ1N2QtODBlZi1kOTIwNzJhYzk0MjMucG5nIiwid2lkdGgiOiI8PTEwMjQifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.5c_qUatCY8dUNXI2GjedJg8EWEmqamBtSYPF1Vjs2BM"
    },
    { 
    name: "BLACK LABEL SOCIETY", genre: "Heavy Metal", day: "friday",
    description: "Crushingly heavy, yet melodic",
    image: "https://janemperadorsmetalarchives.rocks/wp-content/uploads/2023/04/7-Black-Label-Society-new-logo.png"
    },
    {
    name: "SLAYER", genre: "Thrash Metal", day: "saturday",
    description: "Technical brutality combined with extreme speeds",
    image: "https://1000logos.net/wp-content/uploads/2017/06/Slayer-emblem.jpg"
    },
    { name: "KORN", genre: "Nu Metal", day: "sunday",
    description: "Cathartic vocals, raw and aggressive",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQckAIXS-KwAIizdimMqeHS5tfyaWrWlO7I-g&s"
    }
];

//  schedule data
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

//  lineup boxes
function displayLineup() {
    const lineup = document.getElementById('lineup');
    if (!lineup) return;

    lineup.innerHTML = artists.map((artist, index) => `
        <div class="lineup-card">
            <div class="card-image-wrapper">
                <img src="${artist.image}" alt="${artist.name}" class="card-image">
            </div>
            <div class="card-header">
                <h3>${artist.name}</h3>
                <span class="genre-badge">${artist.genre}</span>
            </div>
            <p class="artist-description">${artist.description}</p>
            <div class="artist-day">${artist.day.charAt(0).toUpperCase() + artist.day.slice(1)}</div>
        </div>
    `).join('');
}

//  filter artists by day
function filterArtists(day) {
    const lineup = document.getElementById('lineup');
    if (!lineup) return;

    let filtered = artists;
    if (day !== 'all') {
        filtered = artists.filter(a => a.day === day);
    }

    lineup.innerHTML = filtered.map(artist => `
        <div class="lineup-card">
            <div class="card-image-wrapper">
                <img src="${artist.image}" alt="${artist.name}" class="card-image">
            </div>
            <div class="card-header">
                <h3>${artist.name}</h3>
                <span class="genre-badge">${artist.genre}</span>
            </div>
            <p class="artist-description">${artist.description}</p>
            <div class="artist-day">${artist.day.charAt(0).toUpperCase() + artist.day.slice(1)}</div>
        </div>
    `).join('');

    //  update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

//  display schedule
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


//  show day schedule
function showDay(day) {
    displaySchedule(day);
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

//  submit booking form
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

    //  hide form and show success
    document.getElementById('form').style.display = 'none';
    document.getElementById('success').style.display = 'block';

    //  populate confirmation details
    document.getElementById('confirm-email').textContent = email;
    document.getElementById('confirm-type').textContent = ticketType.toUpperCase();
    document.getElementById('confirm-qty').textContent = quantity;
}

//  reset form
function resetForm() {
    document.getElementById('form').reset();
    document.getElementById('form').style.display = 'block';
    document.getElementById('success').style.display = 'none';
}

//  initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    displayLineup();
    displaySchedule('Day 1');
});
