// toggle class active //
const menu = document.querySelector ('.menu')
// ketika barr diklik //
document.querySelector('#hamburgermenu').onclick = () => {
    menu.classlist.toggle('active');
};