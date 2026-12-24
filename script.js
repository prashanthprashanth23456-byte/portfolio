const filters = [...document.querySelectorAll('.filter')];
const projects = [...document.querySelectorAll('.project')];
filters.forEach(button => button.addEventListener('click', () => {
 const filter = button.dataset.filter;
 filters.forEach(item => {
   const selected = item === button;
   item.classList.toggle('active', selected);
   item.setAttribute('aria-pressed', String(selected));
 });
 let shown = 0;
 projects.forEach(project => {
   const visible = filter === 'all' || project.dataset.cat.split(' ').includes(filter);
   project.hidden = !visible;
   if(visible) shown++;
 });
 document.querySelector('#result-count').textContent = `${shown} project${shown === 1 ? '' : 's'} shown.`;
}));
