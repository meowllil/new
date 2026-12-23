import { createServer } from 'node:http';

const host = '127.0.0.1';
const port = 3000;

const server = createServer((request, response) => { //запрос от пользователя и ответ сервера

    const menu = '<a href="/">Main</a> | <a href="/second">Second Page</a>';

    if (request.url === '/') {
        response.end(menu + '<div>Main Page</div>');
    }
    else if (request.url === '/second') {
        response.end(menu + '<div>Second Page</div>');
    }
    else {
        response.statusCode = 404;
        response.end(menu + '<div>Error 404: Page not found</div>');
    }
});

server.listen(port, host, () => { //запуск сервера
    console.log(`Сервер запущен по следующему адресу: http://${host}:${port}/`);
});