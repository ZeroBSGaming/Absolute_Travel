document.addEventListener('click', async e => {
    // Check if the clicked element or any of its parents is a link
    const link = e.target.closest('a');

    if (link) {
        e.preventDefault();

        const url = link.href;
        console.log(url);
        startTransition(url);
        const pathname = new URL(url).pathname;
        history.pushState(null, '', pathname);
    }
});


const main = document.querySelector('main');
const transitionDiv = document.querySelector('.transition__div');

window.addEventListener('popstate', e => {
    const url = window.location.pathname;
    startTransition(url);
});

async function startTransition(url) {
    const html = await fetch(url);
    const htmlString = await html.text();
    const parser = new DOMParser();
    const parsedhtml = parser.parseFromString(htmlString, 'text/html').querySelector('main');

    main.classList.add('hidden');

    main.addEventListener('transitionend', () => {
        main.innerHTML = parsedhtml.innerHTML;
        main.classList.remove('hidden');
    }, {once: true});
}



