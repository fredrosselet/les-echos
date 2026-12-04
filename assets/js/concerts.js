// Sorts concerts into Upcoming and Past based on today's date in California.
// A concert stays "upcoming" through the end of its day, then moves to "past".
(function () {
    var upcomingSection = document.getElementById('concerts-upcoming');
    var pastSection = document.getElementById('concerts-past');
    if (!upcomingSection || !pastSection) return;

    var upcomingList = upcomingSection.querySelector('.concert-list');
    var pastList = pastSection.querySelector('.concert-list');
    var emptyMessage = upcomingSection.querySelector('.concert-empty');

    // Today's date as YYYY-MM-DD in Pacific time (en-CA formats as YYYY-MM-DD).
    var today = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Los_Angeles',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).format(new Date());

    var concerts = Array.prototype.slice.call(document.querySelectorAll('.concert'));

    // Add a calendar tile (month + day) to each concert, built from data-date.
    var isFrench = document.documentElement.lang === 'fr';
    var months = isFrench
        ? ['JANV', 'FÉVR', 'MARS', 'AVR', 'MAI', 'JUIN', 'JUIL', 'AOÛT', 'SEPT', 'OCT', 'NOV', 'DÉC']
        : ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    concerts.forEach(function (c) {
        var parts = c.dataset.date.split('-');
        var tile = document.createElement('div');
        tile.className = 'concert-calendar';
        tile.setAttribute('aria-hidden', 'true');
        tile.innerHTML = '<span class="concert-calendar-month">' + months[parseInt(parts[1], 10) - 1] +
            '</span><span class="concert-calendar-day">' + parseInt(parts[2], 10) + '</span>';
        var details = document.createElement('div');
        details.className = 'concert-details';
        while (c.firstChild) details.appendChild(c.firstChild);
        c.appendChild(tile);
        c.appendChild(details);
    });
    var upcoming = concerts.filter(function (c) { return c.dataset.date >= today; });
    var past = concerts.filter(function (c) { return c.dataset.date < today; });

    // Upcoming: soonest first. Past: most recent first.
    upcoming.sort(function (a, b) { return a.dataset.date.localeCompare(b.dataset.date); });
    past.sort(function (a, b) { return b.dataset.date.localeCompare(a.dataset.date); });

    upcoming.forEach(function (c) { upcomingList.appendChild(c); });
    past.forEach(function (c) {
        c.classList.add('concert-past');
        pastList.appendChild(c);
    });

    // If every upcoming concert has the same program, show it once above the dates.
    var programs = upcoming.map(function (c) {
        var p = c.querySelector('.concert-program');
        return p ? p.innerHTML.trim() : '';
    });
    var shared = upcoming.length > 1 && programs[0] !== '' &&
        programs.every(function (html) { return html === programs[0]; });
    if (shared) {
        var sharedProgram = document.createElement('p');
        sharedProgram.className = 'concert-program upcoming-program';
        sharedProgram.innerHTML = programs[0];
        upcomingList.parentNode.insertBefore(sharedProgram, upcomingList);
        upcoming.forEach(function (c) {
            c.querySelector('.concert-program').hidden = true;
        });

        // Same for the concert title, if every upcoming concert has the same one.
        var titles = upcoming.map(function (c) {
            var t = c.querySelector('.concert-title');
            return t ? t.innerHTML.trim() : '';
        });
        if (titles[0] !== '' && titles.every(function (html) { return html === titles[0]; })) {
            var sharedTitle = document.createElement('p');
            sharedTitle.className = 'concert-title upcoming-title';
            sharedTitle.innerHTML = titles[0];
            upcomingList.parentNode.insertBefore(sharedTitle, sharedProgram);
            upcoming.forEach(function (c) {
                c.querySelector('.concert-title').hidden = true;
            });
        }
    }

    emptyMessage.hidden = upcoming.length > 0;
    pastSection.hidden = past.length === 0;
})();
