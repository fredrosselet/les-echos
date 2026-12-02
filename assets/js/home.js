// Shows the next upcoming concert on the home page, read from the Concerts page
// so the concert list only needs to be maintained in one place.
(function () {
    var section = document.querySelector('.home-next');
    if (!section || !window.fetch || !window.DOMParser) return;

    var isFrench = document.documentElement.lang === 'fr';
    var months = isFrench
        ? ['JANV', 'FÉVR', 'MARS', 'AVR', 'MAI', 'JUIN', 'JUIL', 'AOÛT', 'SEPT', 'OCT', 'NOV', 'DÉC']
        : ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

    var today = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Los_Angeles',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).format(new Date());

    fetch(section.dataset.source)
        .then(function (response) { return response.text(); })
        .then(function (html) {
            var doc = new DOMParser().parseFromString(html, 'text/html');
            var upcoming = Array.prototype.slice.call(doc.querySelectorAll('.concert'))
                .filter(function (c) { return c.dataset.date >= today; })
                .sort(function (a, b) { return a.dataset.date.localeCompare(b.dataset.date); });
            if (!upcoming.length) return;

            var concert = document.importNode(upcoming[0], true);
            // Keep the home page short: no program (composers and pieces).
            var program = concert.querySelector('.concert-program');
            if (program) program.remove();
            var parts = concert.dataset.date.split('-');

            var tile = document.createElement('div');
            tile.className = 'concert-calendar';
            tile.setAttribute('aria-hidden', 'true');
            tile.innerHTML = '<span class="concert-calendar-month">' + months[parseInt(parts[1], 10) - 1] +
                '</span><span class="concert-calendar-day">' + parseInt(parts[2], 10) + '</span>';

            var details = document.createElement('div');
            details.className = 'concert-details';
            while (concert.firstChild) details.appendChild(concert.firstChild);
            concert.appendChild(tile);
            concert.appendChild(details);

            section.querySelector('.concert-list').appendChild(concert);
            section.hidden = false;
        })
        .catch(function () { /* leave the section hidden */ });
})();
