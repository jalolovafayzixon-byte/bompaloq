let hozir = new Date();

let soat = hozir.getHours();
let minut = hozir.getMinutes();
let sekund = hozir.getSeconds();

let vaqt = soat + minut;

let dokon = new Promise((resolve, reject) => {

  if ((vaqt >= 8.5 && vaqt < 12.5) || (vaqt >= 13.5 && vaqt < 21)) {
    resolve("Do'kon ochiq");
  } 
  else if (vaqt >= 12.5 && vaqt < 13.5) {
    reject("Hozir abet vaqti");
  } 
  else {
    reject("Do'kon yopiq");
  }

});

console.log("Hozirgi vaqt:", soat + ":" + minut + ":" + sekund);

dokon
  .then(res => console.log(res))
  .catch(err => console.log(err));