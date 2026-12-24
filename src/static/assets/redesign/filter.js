document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
  const filter=button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  document.querySelectorAll('#project-grid [data-category]').forEach(tile=>{tile.hidden=filter!=='all'&&tile.dataset.category!==filter;});
}));
