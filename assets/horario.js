{
/* Situação do atendimento, no horário de São Paulo */
/* Para o próximo recesso, troque as duas datas e o texto "voltamos em" */
const RECESSO=['2026-12-24','2027-01-04'], VOLTA='05/01';
const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const dia=`${p.year}-${p.month}-${p.day}`, m=p.hour*60+ +p.minute, util=!/Sat|Sun/.test(p.weekday);
const st=dia>=RECESSO[0]&&dia<=RECESSO[1]?'Em recesso, voltamos em '+VOLTA:!util?'Fechado agora, voltamos na segunda às 8h30':m<510?'Fechado agora, abrimos às 8h30':m<720?'Aberto agora':m<810?'Pausa para almoço, voltamos às 13h30':m<1020?'Aberto agora':p.weekday==='Fri'?'Fechado agora, voltamos na segunda às 8h30':'Fechado agora, voltamos amanhã às 8h30';
document.querySelectorAll('[data-status]').forEach(e=>e.textContent=st);
}
