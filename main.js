let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');

let mood = 'create';
let tmp ;
// ==============================================================

//get total
function getTotal()
{
    if(price.value != ''){
        let result = (+price.value + +taxes.value + +ads.value ) - +discount.value ;

        total.innerHTML = result ;
        total.style.backgroundColor ='#040' ;
    }else{
        total.innerHTML = '' ;
        total.style.backgroundColor ='red' ;        
    }
}
// ==============================================================

//create 
let pro_data ; 
    if (localStorage.product != null){
        pro_data = JSON.parse(localStorage.product)
    }
    else{
         pro_data = [] ;
    }
submit.onclick = function(){


    let new_pro = {
        title : title.value.toLowerCase(),
        price : price.value,
        taxes : taxes.value,
        ads : ads.value,
        discount : discount.value,
        total : total.innerHTML,
        count : count.value,
        category : category.value.toLowerCase(),
    }


    if(title.value != '' && price.value != '' && category.value != '' && new_pro.count < 100){
      if(mood === 'create'){
        if(new_pro.count > 1){
          for(let i=0 ;i < new_pro.count ; i++){
            pro_data.push(new_pro);
          }
        }else{
          pro_data.push(new_pro);
        }
      }else{
        pro_data[tmp] = new_pro;
        count.style.display = 'block';
        submit.innerHTML = 'Create';
        mood = 'create';
        
      }
      clearData()
    }


    localStorage.setItem('product' , JSON.stringify(pro_data))

    
    showData()
}
// ===============================================================

//clear 
function clearData() {
  title.value = '';
  price.value = '';
  taxes.value = '';
  ads.value = '';
  discount.value = '';
  total.innerHTML = '';
  count.value = '';
  category.value = '';
}
// ==============================================================

//read
function showData() {

  getTotal();

  let table = '';
  for (let i = 0; i < pro_data.length; i++) {
    table += `
      <tr>
        <td>${i +1}</td>
        <td>${pro_data[i].title}</td>
        <td>${pro_data[i].price}</td>
        <td>${pro_data[i].taxes}</td>
        <td>${pro_data[i].ads}</td>
        <td>${pro_data[i].discount}</td>
        <td>${pro_data[i].total}</td>
        <td>${pro_data[i].category}</td>
        <td><button onclick="updateData(${i})">Update</button></td>
        <td><button onclick="delItem(${i})">Delete</button></td>
      </tr>
    `;
  }

  document.getElementById('tbody').innerHTML = table;

  let btnDel = document.getElementById('deleteAll');
  if(pro_data.length > 0){
    btnDel.innerHTML = `
    <button onclick="deleteAll()">Delete All (${pro_data.length})</button>
    `
  }else{
    btnDel.innerHTML = ''
  }
}
showData()
// ==================================================================

//del
function delItem(i){
    pro_data.splice(i , 1);
    localStorage.product = JSON.stringify(pro_data);
    showData()
}
// ==================================================================

//del all
function deleteAll(){
    localStorage.clear();
    pro_data.splice(0);
    showData()
}

// ==================================================================

//update 
function updateData(i){
    title.value = pro_data[i].title ;
    price.value = pro_data[i].price ;
    taxes.value = pro_data[i].taxes ;
    ads.value = pro_data[i].ads ;
    discount.value = pro_data[i].discount ;
    getTotal();
    count.style.display = 'none'
    category.value = pro_data[i].category ;
    submit.innerHTML = 'Update';

    mood = 'update' ;
    tmp = i;
    scroll({
      top :0,
      behavior : "smooth",
    });
}
// ==================================================================

//search
let Smood = 'title';

function getSmoode(id)
{
    let search = document.getElementById('search');

    if(id === 'Bytitle'){
      Smood = 'Title';
    }else{
      Smood = 'Category';
    }
    search.placeholder = 'Search By ' + Smood;
    search.focus();
    search.value = '';
    showData();
}

function serData(value)
{
  let table ='' ;
  for(let i = 0 ; i < pro_data.length ; i++){
    if(Smood == 'title'){     
              if (pro_data[i].title.includes(value.toLowerCase())  ){
                     table += `
                          <tr>
                            <td>${i }</td>
                            <td>${pro_data[i].title}</td>
                            <td>${pro_data[i].price}</td>
                            <td>${pro_data[i].taxes}</td>
                            <td>${pro_data[i].ads}</td>
                            <td>${pro_data[i].discount}</td>
                            <td>${pro_data[i].total}</td>
                            <td>${pro_data[i].category}</td>
                            <td><button onclick="updateData(${i})">Update</button></td>
                            <td><button onclick="delItem(${i})">Delete</button></td>
                          </tr>
                        `; 

          }
    }else{
              if (pro_data[i].category.includes(value.toLowerCase()) ){

                     table += `
                          <tr>
                            <td>${i }</td>
                            <td>${pro_data[i].title}</td>
                            <td>${pro_data[i].price}</td>
                            <td>${pro_data[i].taxes}</td>
                            <td>${pro_data[i].ads}</td>
                            <td>${pro_data[i].discount}</td>
                            <td>${pro_data[i].total}</td>
                            <td>${pro_data[i].category}</td>
                            <td><button onclick="updateData(${i})">Update</button></td>
                            <td><button onclick="delItem(${i})">Delete</button></td>
                          </tr>
                        `;
          }
    }
  }
    document.getElementById('tbody').innerHTML = table;
}
// ==================================================================



