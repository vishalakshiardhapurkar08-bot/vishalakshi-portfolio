document.getElementById('year').textContent=new Date().getFullYear();
const nav=document.getElementById('nav');document.getElementById('menu').onclick=()=>nav.classList.toggle('open');nav.querySelectorAll('a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));
document.getElementById('theme').onclick=()=>{document.body.classList.toggle('light');document.getElementById('theme').textContent=document.body.classList.contains('light')?'☀':'☾'};
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('.project').forEach(c=>c.style.display=b.dataset.filter==='all'||c.dataset.tags.split(' ').includes(b.dataset.filter)?'':'none')});
const data={
quiz:['Smart Quiz Generator','A web application for practising quizzes with topic selection, a timer and automatic result calculation.',['Topic and difficulty selection','Timed quizzes','Automatic scoring and result review','Result history and question management']],
notes:['Online Notes Management System','A notes-sharing app to upload, organise, search and download study material.',['Student and admin login','Upload study documents','Search and subject filters','Download and manage notes']],
chatbot:['AI Chatbot for College','A college-assistance chatbot concept for common campus questions.',['Chat-style question and answer','College information categories','Extendable knowledge base']],
analyzer:['Handwritten Answer Analyzer','An educational prototype that analyses answer text using concept similarity and provides an indicative result for teacher review.',['Enter or upload an answer','Compare concepts and terms','Indicative similarity score','Teacher-review notice']],
study:['AI Study Buddy','A study helper for quizzes, flashcards, study plans and revision tips.',['Quick quiz practice','Revision flashcards','Study plan','Revision tips and history']],
sudoku:['AI Sudoku Solver','An interactive Sudoku puzzle with answer checking and a backtracking solver.',['Interactive 9×9 grid','Check and reset puzzle','Generate a new puzzle','Automatic backtracking solution']],
journal:['Digital Practical Journal Generator','A web form for preparing a structured practical journal and exporting it as a PDF.',['Student and practical details','Aim, theory, steps, code and result','Journal preview','PDF generation']]
};
const back=document.getElementById('backdrop');document.querySelectorAll('.details').forEach(btn=>btn.onclick=()=>{let d=data[btn.dataset.key];document.getElementById('mtitle').textContent=d[0];document.getElementById('mdesc').textContent=d[1];let ul=document.getElementById('mfeatures');ul.innerHTML='';d[2].forEach(x=>{let li=document.createElement('li');li.textContent=x;ul.appendChild(li)});back.classList.add('open')});
document.getElementById('close').onclick=()=>back.classList.remove('open');back.onclick=e=>{if(e.target===back)back.classList.remove('open')};document.onkeydown=e=>{if(e.key==='Escape')back.classList.remove('open')};
// Live Demo links open only when a real deployment URL is added in project-links.js.
document.querySelectorAll('.demo-link').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const key = link.dataset.demo;
    const url = (window.PROJECT_LINKS && window.PROJECT_LINKS[key]) || '';
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      alert('This project is not live yet. Deploy the app, then add its URL in project-links.js.');
    }
  });
});
