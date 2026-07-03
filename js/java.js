//start All Functions in product system
var ProductName=document.getElementById("ProductName");
var ProductPrice=document.getElementById("ProductPrice");
var ProductCate=document.getElementById("ProductCate");
var ProductDesc=document.getElementById("ProductDesc");
var ProductList =[];
var Btn=document.getElementById("mainBtn")
var update;
var inCase="create";
if (localStorage.getItem("List")!=null) {
    ProductList=JSON.parse(localStorage.getItem("List"))
    displayProduct()
}else{
ProductList=[]
}
var invoices=localStorage.getItem("invoiceL");
//check to convert list
if (invoices) {
    invoices = JSON.parse(invoices);
} else {
    invoices = []; 
}
var view=false;
var viewBtn=document.getElementById("view-btn");
// Function Add Product
function addProduct() {
var Product={
    name:ProductName.value,
    price:ProductPrice.value,
    category:ProductCate.value,
    desc:ProductDesc.value,
    code:Math.floor(Math.random() * 1000) + 1
}    
if (inCase=='create') {
    ProductList.push(Product)
localStorage.setItem("List",JSON.stringify(ProductList))
console.log(ProductList);
displayProduct();
clearForm();
}else{
ProductList[update]=Product;
Btn.innerText="Add Product";
inCase="create"
localStorage.setItem("List",JSON.stringify(ProductList))
displayProduct();
clearForm();

}
}


// Function Display Product
function displayProduct() {
    var cartona=``;
    for (var i = 0; i < ProductList.length; i++) {
cartona+=`   <tr>
        <td class="text-info">${i+1}</td>
        <td>${ProductList[i].name}</td>
        <td>${ProductList[i].price}</td>
        <td>${ProductList[i].category}</td>
        <td >${ProductList[i].desc}</td>
        <td>${ProductList[i].code}</td>
        <td><button onclick="updateProduct(${i})" class="btn btn-outline-warning">Update</button></td>
       <td><button onclick="deleteProduct(${i})" class="btn btn-outline-danger">Delete</button></td>

    </tr>`        
    }
    document.getElementById("MYRow").innerHTML=cartona;
}
// Function ClearForm
function clearForm() {
    ProductName.value="";
    ProductPrice.value="";
    ProductCate.value="";
    ProductDesc.value="";
}
// Function Delete
function deleteProduct(index) {
    ProductList.splice(index,1)
    displayProduct();
    localStorage.setItem("List",JSON.stringify(ProductList))

}
// Function Update
function updateProduct(index) {
      ProductName.value=ProductList[index].name;
    ProductPrice.value=ProductList[index].price;
    ProductCate.value=ProductList[index].category;
    ProductDesc.value=ProductList[index].desc;
    Btn.innerText="Update Product";
    update=index;
    inCase="update"
}
//Function search
function searchProduct(key) {
    var cartona=``;
    for (var i= 0; i <ProductList.length; i++) {
        if(ProductList[i].name.toLowerCase().includes(key.toLowerCase()))
        {
            ProductList[i].newName=ProductList[i].name.replace(key,`<span class="text-info text-bold">${key}</span>`);
            cartona+=`   <tr>
        <td>${i+1}</td>
        <td>${ProductList[i].newName?ProductList[i].newName:ProductList[i].name}</td>
        <td>${ProductList[i].price}</td>
        <td>${ProductList[i].category}</td>
        <td>${ProductList[i].desc}</td>
        <td>${ProductList[i].code}</td>
        <td><button onclick="updateProduct(${i})" class="btn btn-outline-warning">Update</button></td>
       <td><button onclick="deleteProduct(${i})" class="btn btn-outline-danger">Delete</button></td>

    </tr>`        
    }
}
    document.getElementById("MYRow").innerHTML=cartona;
        }
//Function validation productName
function validationProductName() {
    var regex=/^[A-Z][a-z]{2,7}$/;
    if(regex.test(ProductName.value))
    {
        document.getElementById("name-error").classList.add("d-none");
    }
    else{
        document.getElementById("name-error").classList.remove("d-none");
    }
    
}
//Function validation productPrice
function validationProductPrice() {
    var regex=/^[1-9][0-9]{2,8}/;
    if (regex.test(ProductPrice.value)) {
        document.getElementById("price-error").classList.add("d-none");
    }
    else{
        document.getElementById("price-error").classList.remove("d-none");
    }
}
//end All Functions in product system
//start invoices Functions
//Function view
function viewInvoices() {
    if(view==false)
    {
        viewBtn.innerText="Not View Invoices";
        viewBtn.classList.replace("btn-outline-info","btn-outline-danger");
        document.getElementById("display-invoices").classList.remove("d-none");
        document.getElementById("search-invoice").classList.remove("d-none");
        invoiceDisplay();
        view=true;
    }
    else if(view==true)
    {
        viewBtn.innerText="View Invoices";
        viewBtn.classList.replace("btn-outline-danger","btn-outline-info");
        document.getElementById("display-invoices").classList.add("d-none");
        document.getElementById("search-invoice").classList.add("d-none");
        view=false;
    }
}
//Function Display invoice
function invoiceDisplay() {
    var displayInvoice=``;
    for(var i=0;i<invoices.length;i++)
    {
        displayInvoice+=`
                <div class="invoice  border-bottom py-5 my-3">
        <div class="customer-details" id="header-invoice">
            <div class="client-data my-3">
                <h5 class="text-center"> <span class="text-info fs-3 my-3">Invoice </span>#${i+1}</h5>
                <h5>Customer Name: <span class="fs-6 text-info">${invoices[i].customers.Name} </span></h5>
                <h5 class="mt-2">Phone Number: <span class="fs-6 text-info">${invoices[i].customers.Phone}</span></h5>
            </div>
        </div>
        <div class="invoice-table table-responsive">
        <table class="table my-5 ">
            <thead>
                <th >ID</th>
                <th >ProductName</th>
                <th >ProductPrice</th>
                <th >ProductCate</th>
                <th >ProductDesc</th>
                <th >Code</th>
                <th >Quantity</th>
                <th >TotalPrice</th>
                </thead>
                <tbody id="Invoice">
                `;
                var sum=0;
                for(var j=0;j<invoices[i].totalOrder.length;j++)
                {
                    displayInvoice+=`
                        <tr>
                            <td>${j+1}</td>
                            <td>${invoices[i].totalOrder[j].productOrder.name}</td>
                            <td>${invoices[i].totalOrder[j].productOrder.price}</td>
                            <td>${invoices[i].totalOrder[j].productOrder.category}</td>
                            <td>${invoices[i].totalOrder[j].productOrder.desc}</td>
                            <td>${invoices[i].totalOrder[j].productOrder.code}</td>
                            <td>${invoices[i].totalOrder[j].quant}</td>
                            <td>${invoices[i].totalOrder[j].quant*invoices[i].totalOrder[j].productOrder.price}</td>
                        </tr>
                    `;
                    sum+=invoices[i].totalOrder[j].quant*invoices[i].totalOrder[j].productOrder.price;
                }
                displayInvoice+=`
                        </tbody>
                    </table>
                    </div>
                    <div class="d-flex align-items-center " id="footer-invoices">
                        <button class="btn btn-outline-danger px-4" onclick="deleteInvoice(${i})" id="Delete-invoice">Delete Invoice</button>
                        <h5 class="ms-auto">Amount Due:<span class="fs-6 text-info">${sum}LE</span></h5>
                    </div>
                </div>`;
    }
    document.getElementById("display-invoices").innerHTML=displayInvoice;
}
//Function Delete invoice
function deleteInvoice(index){
    invoices.splice(index,1);
    invoiceDisplay();
    localStorage.setItem("invoiceL",JSON.stringify(invoices));
} 
//Function search invoices
function searchInvoice(key){
    var displayInvoice=``;
    for(var i=0;i<invoices.length;i++)
    {
        if(invoices[i].customers.Phone.includes(key))
        {
            invoices[i].customers.newPhone=invoices[i].customers.Phone.replace(key,`<span class="text-danger text-bold">${key}</span>`);
            displayInvoice+=`
                <div class="invoice  border-bottom py-5 my-3">
        <div class="customer-details" id="header-invoice">
            <div class="client-data my-3">
                <h5 class="text-center"> <span class="text-info fs-3 my-3">Invoice </span>#${i+1}</h5>
                <h5>Customer Name: <span class="fs-6 text-info">${invoices[i].customers.Name} </span></h5>
                <h5 class="mt-2">Phone Number: <span class="fs-6 text-info">${invoices[i].customers.newPhone?invoices[i].customers.newPhone:invoices[i].customers.Phone}</span></h5>
            </div>
        </div>
        <div class="invoice-table table-responsive">
        <table class="table my-5 ">
            <thead>
                <th >ID</th>
                <th >ProductName</th>
                <th >ProductPrice</th>
                <th >ProductCate</th>
                <th >ProductDesc</th>
                <th >Code</th>
                <th >Quantity</th>
                <th >TotalPrice</th>
                </thead>
                <tbody id="Invoice">
                `;
                var sum=0;
                for(var j=0;j<invoices[i].totalOrder.length;j++)
                {
                    displayInvoice+=`
                        <tr>
                            <td>${j+1}</td>
                            <td>${invoices[i].totalOrder[j].productOrder.name}</td>
                            <td>${invoices[i].totalOrder[j].productOrder.price}</td>
                            <td>${invoices[i].totalOrder[j].productOrder.category}</td>
                            <td>${invoices[i].totalOrder[j].productOrder.desc}</td>
                            <td>${invoices[i].totalOrder[j].productOrder.code}</td>
                            <td>${invoices[i].totalOrder[j].quant}</td>
                            <td>${invoices[i].totalOrder[j].quant*invoices[i].totalOrder[j].productOrder.price}</td>
                        </tr>
                    `;
                    sum+=invoices[i].totalOrder[j].quant*invoices[i].totalOrder[j].productOrder.price;
                }
                displayInvoice+=`
                        </tbody>
                    </table>
                    </div>
                    <div class="d-flex align-items-center " id="footer-invoices">
                        <button class="btn btn-outline-danger px-4" onclick="deleteInvoice(${i})" id="Delete-invoice">Delete Invoice</button>
                        <h5 class="ms-auto">Amount Due:<span class="fs-6 text-info">${sum}LE</span></h5>
                    </div>
                </div>`;
    }
    document.getElementById("display-invoices").innerHTML=displayInvoice;
    }
}
//try add event (focus)
var searchByPhone=document.getElementById("Searchinvoices");
searchByPhone.addEventListener("keyup",function(){
document.getElementById("search-comment").classList.remove("d-none");
})