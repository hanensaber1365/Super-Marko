var products=localStorage.getItem("List");
//check to convert list
if (products) {
    products = JSON.parse(products);
} else {
    products = []; 
}
//start All Functions in Invoices
var invoices = JSON.parse(localStorage.getItem('invoiceL') || '[]');
var customerName=document.getElementById("CustomerName");
var customerPhone=document.getElementById("CustomerPhone");
var searchCode=document.getElementById("productCode");
var quantity=document.getElementById("Quantity");
var purchaseBtn=document.getElementById("Purchase-Btn");
var orders=[];
var j=invoices.length+1;
var updateO;
var inCaseO="createO";

//Function add customer Details
function addCustomer() {
        customer={
        Name:customerName.value,
        Phone:customerPhone.value
    }
    clearCustomer();
    displayCustomer();
}
//Function clear customer Details
function clearCustomer() {
    customerName.value="";
    customerPhone.value="";
}
//Function display customer Details
function displayCustomer() {
    var customerDetails=`
                <div class="client-data my-3">
                    <h5 class="text-center"> <span class="text-info fs-3 my-3">Invoice </span>#${j++}</h5>
                    <h5>Customer Name: <span class="fs-6 text-info">${customer.Name} </span></h5>
                    <h5 class="mt-2">Phone Number: <span class="fs-6 text-info">${customer.Phone} </span></h5>
                </div>`;
                document.getElementById("header-invoice").innerHTML=customerDetails;
}
//Function add order
function addOrders() {
    var findOrder;
    var find=false;
    for(var i=0;i<products.length;i++)
    {
        if(searchCode.value==products[i].code)
        {
            findOrder=products[i];
            find=true;
            break;
        }
    }
    if(find==false)
    {
        document.getElementById("not-find").classList.remove("d-none");
    }
    else{
        var order={
                productOrder:findOrder,
                quant:Number(quantity.value)
        }
        if(inCaseO=="createO")
        {
            orders.push(order);
        }
        else if(inCaseO=="updateO")
        {
            orders[updateO]=order;
            purchaseBtn.innerText="Add Purchase Details";
            inCaseO="createO";
        }
        clearOrders();
        displayOrders();
        document.getElementById("not-find").classList.add("d-none");
    }
}
//Function clear orders
function clearOrders() {
    searchCode.value="";
    quantity.value="";
}
//Function display orders
function displayOrders() 
{
    var displayOrder=``;
    var sum=0;
    for(var i=0;i<orders.length;i++)
    {
        displayOrder+=` <tr>
                        <td>${i+1}</td>
                        <td>${orders[i].productOrder.name}</td>
                        <td>${orders[i].productOrder.price}</td>
                        <td>${orders[i].productOrder.category}</td>
                        <td>${orders[i].productOrder.desc}</td>
                        <td>${orders[i].productOrder.code}</td>
                        <td>${orders[i].quant}</td>
                        <td>${orders[i].productOrder.price*orders[i].quant}</td>
                        <td><button onclick="updateOrder(${i})" class="btn btn-outline-warning">Update</button></td>
                        <td><button onclick="deleteOrder(${i})" class="btn btn-outline-danger">Delete</button></td>
                    </tr> `;
                    sum+=orders[i].productOrder.price*orders[i].quant;
    }
    document.getElementById("Invoice").innerHTML=displayOrder;
    var displayFooterInvoices=`<button class="btn btn-outline-info" onclick="addInvoices()" id="purchase">Complete Purchase</button>
                <h5 class="ms-auto">Amount Due:<span class="fs-6 text-info">${sum}LE</span></h5>`;
    document.getElementById("footer-invoices").innerHTML=displayFooterInvoices;
}
//delete Function  in order
function deleteOrder(index) 
{
    orders.splice(index,1);
    displayOrders();
}
//update Function in order
function updateOrder(index){
searchCode.value= orders[index].productOrder.code;
quantity.value=orders[index].quant;
purchaseBtn.innerText="Update Order";
updateO=index;
inCaseO="updateO";
}
//Function Add invoices
function addInvoices() {
    var invoice={
        customers:customer,
        totalOrder:orders
    }
    invoices.push(invoice);
    localStorage.setItem("invoiceL",JSON.stringify(invoices));
    orders=[];
    clearInvoice();
}
//Function clear invoice
function clearInvoice() {
    var customerDetails=``;
                document.getElementById("header-invoice").innerHTML=customerDetails;
                var displayOrder=``;
    var sum=0;
    document.getElementById("Invoice").innerHTML=displayOrder;
    var displayFooterInvoices=`<button class="btn btn-outline-info" onclick="addInvoices()" id="purchase">Complete Purchase</button>
                <h5 class="ms-auto">Amount Due:<span class="fs-6 text-info">${sum}LE</span></h5>`;
    document.getElementById("footer-invoices").innerHTML=displayFooterInvoices;
}
//Function validation customer name
function validationCustomerName() {
    var regex=/^[A-Z][a-z]{2,15}\s+[A-Z][a-z]{2,15}\s+[A-Z][a-z]{2,15}\s*$/;
    if (regex.test(customerName.value)) {
        document.getElementById("Customername-error").classList.add("d-none");
    }
    else{
        document.getElementById("Customername-error").classList.remove("d-none");
    }
}
//Function validation customer Phone
function validationCustomerPhone() {
    var regex=/^(002){0,1}01[1250][0-9]{8}$/;
    if (regex.test(customerPhone.value)) {
        document.getElementById("phone-error").classList.add("d-none");
    }
    else{
        document.getElementById("phone-error").classList.remove("d-none");
    }
}