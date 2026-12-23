const users = [
    { width: 50, height: 30 },
    { width: 60, height: 30 },
    { width: 80, height: 80 }
];

const root = document.getElementById('wrapper');

function objToHTML(user) {
    const div = document.createElement('div');

    div.classList.add('user');
    div.style.width = user.width + 'px';
    div.style.height = user.height + 'px';

    return div;
}

for (let i = 0; i < users.length; i++) {
    root.appendChild(objToHTML(users[i]));
}