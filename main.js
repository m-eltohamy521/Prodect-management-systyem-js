
var productName = document.getElementById("productName");
var productPrice = document.getElementById("productPrice");
var producCategory = document.getElementById("producCategory");
var productdesc = document.getElementById("productdesc");
var productImage = document.getElementById("productImage");
var tbody = document.getElementById("tbody");
var addBtn = document.getElementById("add-btn");
var updateBtn = document.getElementById("update-btn");
var productSearch = document.getElementById("productsearch");
var c_name = document.getElementById("c-name");


var productList;

if (localStorage.getItem("productList")) {
    productList = JSON.parse(localStorage.getItem("productList"));
    displayProduct(productList);
} else {
    productList = [];
}


function addProduct() {

    if (validateName()) {
        var product = {
            Name: productName.value,
            Price: productPrice.value,
            Category: producCategory.value,
            Desc: productdesc.value,
            Imag: productImage.files[0].name
        }
        productList.push(product);
        displayProduct(productList)
        saveToLocalStorage(productList)
        clearForm()
    } else {
        c_name.style.display = "block"
        setTimeout(() => {
            c_name.style.display = "none"
            
        }, 2000);
    }
    
}

function displayProduct(pList, term = "") {
    if (pList.length > 0) {
        var box = "";
        for (let i = 0; i < pList.length; i++) {
        
        box += `
            <tr>
                        <td>${i+1}</td>
                        <td><img src="${pList[i].Imag}" alt=""></td>
                        <td>${term? pList[i].Name.toLowerCase().replace(term, `<span class='span-search' >${term}</span>`):pList[i].Name}</td>
                        <td>${term? pList[i].Price.replace(term, `<span class='span-search' >${term}</span>`):pList[i].Price} EGP</td>
                        <td>${term? pList[i].Category.toLowerCase().replace(term, `<span class='span-search' >${term}</span>`):pList[i].Category}</td>
                        <td>${pList[i].Desc}</td>
                        <td>
                            <span onclick = "setFormToDelete(${i})" >D</span>
                            <span onclick = "setFormToUpdate(${i})" >U</span>
                        </td>
                    </tr>
        `
        }
        tbody.innerHTML = box;
    } else {
        tbody.innerHTML = `<tr><td colspan = "7" class = "not-result">No result</td></tr>`
    }
    
    
}

function clearForm() {
    productName.value = "";
    productPrice.value = "";
    producCategory.value = "";
    productdesc.value = "";
    productImage.value = "";
}

function saveToLocalStorage(Plist) {
    localStorage.setItem("productList", JSON.stringify(Plist))
}

// set form to update

function setFormToUpdate(index) {
    productName.value = productList[index].Name;
    productPrice.value = productList[index].Price;
    producCategory.value = productList[index].Category;
    productdesc.value = productList[index].Desc;

    addBtn.style.display = "none";
    updateBtn.style.display = "block";

    updateBtn.setAttribute("data-index", index);
}

function updateProduct() {
    var index = updateBtn.getAttribute("data-index");
    productList[index].Name = productName.value;
    productList[index].Price = productPrice.value;
    productList[index].Category = producCategory.value;
    productList[index].Desc = productdesc.value;

    addBtn.style.display = "block";
    updateBtn.style.display = "none";
    
    displayProduct(productList)
    saveToLocalStorage(productList)
    clearForm()

}


function setFormToDelete(index) {
    productList.splice(index, 1);
    displayProduct(productList);
    saveToLocalStorage(productList)
    
}


// function to search on products

function searchProducts() {
    var searchValue = productSearch.value.toLowerCase();
    var seachList = [];
    
    for(var i = 0; i < productList.length; i++) {
        if (productList[i].Name.toLowerCase().includes(searchValue) ||
            productList[i].Price.includes(searchValue) ||
            productList[i].Category.toLowerCase().includes(searchValue)) {
            seachList.push(productList[i]);            
        }
    }
    displayProduct(seachList, searchValue)
    
    
}




function validateName() {
    var regex = /^[A-Z][a-z]{3,}$/
    if (regex.test(productName.value)) {
        return true
    } else {
        return false
    }
}
