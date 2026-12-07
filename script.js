
function updateDateTime() {
    const now = new Date();

    // Display current date
    const date = now.toLocaleDateString('en-MY', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'Asia/Kuala_Lumpur'
    });

    // Display current time
    const time = now.toLocaleTimeString('en-MY', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
        timeZone: 'Asia/Kuala_Lumpur'
    });

    document.getElementById('date').textContent = date;
    document.getElementById('time').textContent = time;
}

// Update immediately
updateDateTime();

// Refresh every second
setInterval(updateDateTime, 1000);
