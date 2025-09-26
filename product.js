function fixNumbers(str) {
  return str.toString().replace(/[۰-۹]/g, d => "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(d)]);
}



const arr_bass = [];
let count_product_bas = 0;

function add(t) {
  const card = t.closest(".bg-body");
  const namep = card.querySelector("span.matn").innerText;
  const pricep = card.querySelector(".bg-white h5:last-of-type").innerText;
  const img = card.querySelector("img").getAttribute("src");

  const index = arr_bass.findIndex((item) => item.name === namep && item.imgsrc === img);

  if (index !== -1) {
    arr_bass[index].count++;
  } else {
    arr_bass.push({ name: namep, price: pricep, imgsrc: img, count: 1 });
  }

  count_product_bas++;
  document.getElementById("counter").style.opacity = "1";
  document.getElementById("counter").innerText = count_product_bas.toLocaleString("en-US");
  document.getElementById("cart-count").innerText = count_product_bas.toLocaleString("en-US");
}



function show_bas() {
  const listp = document.getElementById("listp");
  listp.innerHTML = "";

  if (arr_bass.length === 0) {
    document.getElementById("emptybas").style.display = "block";
    return;
  }
  document.getElementById("emptybas").style.display = "none";

  arr_bass.forEach((item, i) => {
    const row = document.createElement("div");
    row.classList.add("row_product_basket");
    row.setAttribute("id", "item_" + i);

    const img = document.createElement("img");
    img.src = item.imgsrc;



    const price = document.createElement("span");
    price.innerText = item.price;

    const plus = document.createElement("button");
    plus.innerText = "+";
    plus.className = "pmt_btn";
    plus.onclick = () => {
      item.count++;
      count_product_bas++;
      document.getElementById("counter").innerText = count_product_bas;
      document.getElementById("cart-count").innerText = count_product_bas;
      quantity.innerText = item.count;
    };

    const quantity = document.createElement("span");
    quantity.className = "quantity";
    quantity.innerText = item.count;

    const trash = document.createElement("i");
    trash.className = "fa fa-trash-o";
    trash.style.cursor = "pointer";
    trash.onclick = () => {
      arr_bass.splice(i, 1);
      count_product_bas -= item.count;
      document.getElementById("counter").innerText = count_product_bas;
      document.getElementById("cart-count").innerText = count_product_bas;
      show_bas();
    };

    row.append(img, name, price, plus, quantity, trash);
    listp.appendChild(row);
  });
}

function show_fav() {
  const fav = document.getElementById("d-favproducts");
  if (fav) fav.style.opacity = "1";
  console.log("fav opened");
}

window.add = add;
window.show_bas = show_bas;
window.show_fav = show_fav;
