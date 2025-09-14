/* Lampa plugin: Українське онлайн Автор: chatgpt Опис: Кнопка синьо-жовта для перегляду фільмів/серіалів українською. Спочатку підключено джерела: ahdi, uaFlix. Можна додавати інші. */ (function(){ 'use strict';

var plugin = {
    name: 'uk_online',
    title: '🇺🇦 Українське онлайн',
    version: '1.0',
    author: 'chatgpt',
    type: 'online',
    icon: 'https://upload.wikimedia.org/wikipedia/commons/4/49/Flag_of_Ukraine.svg' // іконка для меню
};

var sources = [
    {
        name: 'AHDi',
        url: 'https://ahdi.to/api/ukr_films.json', // приклад відкритого JSON
    },
    {
        name: 'uaFlix',
        url: 'https://uaflix.site/api/uk_films.json', // приклад відкритого JSON
    }
];

function fetchList(source, callback){
    var net = new Lampa.Reguest();
    net.silent(source.url, function(result){
        try{
            var data = JSON.parse(result);
            var items = data.map(function(film){
                return {
                    title: film.title,
                    year: film.year || '',
                    info: film.description || '',
                    posters: [{url: film.poster || ''}],
                    url: film.link, // пряма ссылка на m3u8/mp4
                    type: 'video',
                    id: film.id || film.link
                };
            });
            callback(items);
        }catch(e){
            console.error('Error parsing source', source.name, e);
            callback([]);
        }
    }, function(){
        console.error('Network error for', source.name);
        callback([]);
    });
}

function component(object){
    var scroll = new Lampa.Scroll({mask:true, over:true});
    var files = new Lampa.Ex

