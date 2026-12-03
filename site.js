document.getElementById('year').textContent=new Date().getFullYear();
const galleries={
 sala:{title:'Sala integrada',photos:[['IMG_2996.jpeg','Espelho oval iluminado e painel ripado na sala'],['IMG_2995.jpeg','Painel amadeirado de TV e balcão suspenso'],['IMG_2994.jpeg','Vista lateral do painel amadeirado'],['IMG_2997.jpeg','Aparador amadeirado e espelho oval'],['IMG_3002.jpeg','Móvel suspenso cinza com ripado'],['IMG_3001.jpeg','Vista da entrada com ripado e prateleiras']]},
 ripado:{title:'Cozinha e lavanderia',photos:[['IMG_2985.jpeg','Portas ripadas fechadas junto à geladeira'],['IMG_2984.jpeg','Portas ripadas e geladeira vistas de outro ângulo'],['IMG_2986.jpeg','Lavanderia integrada atrás das portas'],['IMG_2987.jpeg','Ilha com bancada clara e portas ripadas ao fundo']]},
 cristaleira:{title:'Armário e cristaleira',photos:[['IMG_2990.jpeg','Armário cinza e cristaleira iluminada'],['IMG_2988.jpeg','Vista frontal do armário e da cristaleira'],['IMG_2989.jpeg','Cristaleira aberta com iluminação interna'],['IMG_2991.jpeg','Detalhe das portas de vidro e prateleiras']]},
 verde:{title:'Cozinha verde',photos:[['IMG_2998.jpeg','Cozinha verde com portas molduradas e detalhes dourados'],['IMG_2999.jpeg','Detalhe da pia e dos armários superiores verdes']]}
};
const dialog=document.querySelector('.gallery-dialog'),photo=document.getElementById('gallery-photo'),title=document.getElementById('gallery-title'),counter=document.getElementById('gallery-count');
let current,position=0;
function render(){const item=galleries[current].photos[position];photo.src='images/'+item[0];photo.alt=item[1];title.textContent=galleries[current].title;counter.textContent=String(position+1).padStart(2,'0')+' / '+String(galleries[current].photos.length).padStart(2,'0')}
function navigate(delta){position=(position+delta+galleries[current].photos.length)%galleries[current].photos.length;render()}
document.querySelectorAll('[data-gallery]').forEach(button=>button.addEventListener('click',()=>{current=button.dataset.gallery;position=0;render();dialog.showModal()}));
document.querySelector('.gallery-close').addEventListener('click',()=>dialog.close());
document.querySelector('.gallery-nav.previous').addEventListener('click',()=>navigate(-1));
document.querySelector('.gallery-nav.next').addEventListener('click',()=>navigate(1));
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
dialog.addEventListener('keydown',event=>{if(event.key==='ArrowRight')navigate(1);if(event.key==='ArrowLeft')navigate(-1)});
