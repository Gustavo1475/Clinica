// Lista de tratamentos
const TREATMENTS = [
  "Avaliação de procedimentos","Beleza","Cabelo","Coloração pessoal",
  "Cursos","Cílios","Depilação","Despigmentação a laser","Makeup",
  "Manicure e pedicure","Micropigmentação","Sobrancelhas",
  "Tratamentos corporais","Tratamentos faciais"
];

// Renderiza botões de especialidades
const treatmentsEl = document.getElementById("treatments");
const selectEl = document.getElementById("bookingTreatment");
TREATMENTS.forEach(t => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = t;
  b.addEventListener("click", () => openBooking(t));
  treatmentsEl.appendChild(b);

  const opt = document.createElement("option");
  opt.value = t; opt.textContent = t;
  selectEl.appendChild(opt);
});

// Carrossel genérico
function setupCarousel(name){
  const imgs = document.querySelectorAll(`[data-carousel="${name}"] .carousel-img`);
  let i = 0;
  const show = (n) => {
    imgs[i].classList.remove("active");
    i = (n + imgs.length) % imgs.length;
    imgs[i].classList.add("active");
  };
  document.querySelector(`[data-carousel-prev="${name}"]`).addEventListener("click", () => show(i-1));
  document.querySelector(`[data-carousel-next="${name}"]`).addEventListener("click", () => show(i+1));
}
setupCarousel("about");

// Depoimentos
const TESTIMONIALS = [
  {quote:"A experiência na clínica da Graça transformou não apenas minha pele, mas minha relação com o espelho.",author:"Mariana S.",treatment:"Harmonização facial"},
  {quote:"Profissionalismo e sensibilidade em cada detalhe. Resultados naturais e me sinto respeitada como paciente.",author:"Carolina M.",treatment:"Bioestimuladores"},
  {quote:"Encontrei o equilíbrio perfeito entre ciência e cuidado humano. Cada consulta é uma experiência de confiança.",author:"Fernanda L.",treatment:"Skincare avançado"}
];
let tIdx = 0;
const tQuote = document.getElementById("testQuote");
const tAuthor = document.getElementById("testAuthor");
const tTreatment = document.getElementById("testTreatment");
function renderTestimonial(){
  const t = TESTIMONIALS[tIdx];
  tQuote.textContent = `"${t.quote}"`;
  tAuthor.textContent = t.author;
  tTreatment.textContent = t.treatment;
}
document.getElementById("testPrev").addEventListener("click", () => { tIdx = (tIdx-1+TESTIMONIALS.length)%TESTIMONIALS.length; renderTestimonial(); });
document.getElementById("testNext").addEventListener("click", () => { tIdx = (tIdx+1)%TESTIMONIALS.length; renderTestimonial(); });
renderTestimonial();

// Modal de agendamento
const modal = document.getElementById("bookingModal");
function openBooking(treatment){
  if(treatment) selectEl.value = treatment;
  modal.hidden = false;
}
function closeBooking(){ modal.hidden = true; }
document.querySelectorAll("[data-open-booking]").forEach(b => b.addEventListener("click", () => openBooking()));
document.querySelectorAll("[data-close-booking]").forEach(b => b.addEventListener("click", closeBooking));
document.addEventListener("keydown", e => { if(e.key === "Escape") closeBooking(); });

document.getElementById("bookingForm").addEventListener("submit", e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target).entries());
  alert(`Agendamento recebido!\n\nNome: ${data.nome}\nTratamento: ${data.tratamento}\nData: ${data.data}`);
  e.target.reset();
  closeBooking();
});

// Ano do rodapé
document.getElementById("year").textContent = new Date().getFullYear();
