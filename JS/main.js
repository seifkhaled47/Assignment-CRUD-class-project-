var Product_Name_Input = document.getElementById("ProductName")
var Product_Price_Input = document.getElementById("ProductPrice")
var Product_Category_Input = document.getElementById("ProductCategory")
var Product_Description_Input = document.getElementById("ProductDescription")
var Product_Image_Input = document.getElementById("ProductImage")
var Product_Search_Input = document.getElementById("ProductSearch")
var addbtn = document.getElementById("addbtn")
var updateBtn = document.getElementById("updateBtn")
var Products = []
var temp
var elementInput
var element
var regex = {
    ProductName: {
        value: /^[A-Z][a-z]{2,}$/,
        isValid: false
    },
    ProductPrice: {
        value: /^([1-9][0-9]|100)$/,
        isValid: false
    },
    ProductCategory: {
        value: /^(mobile|tv|camera)$/i,
        isValid: false
    },
    ProductDescription: {
        value: /.{2,50}/,
        isValid: false
    },
    ProductImage: {
        value: /\.(jpe?g|png|webp|svg)$/i,
        // /\.(jpe?g|png|webp|svg)$/i
        isValid: false
    },
}
if (localStorage.getItem("productList") !== null) {
    Products = JSON.parse(localStorage.getItem("productList"))
    displayProducts(Products)
}
function addProduct() {
    var Product = {
        id: Products.length,
        name: Product_Name_Input.value,
        price: Product_Price_Input.value,
        category: Product_Category_Input.value,
        descreiption: Product_Description_Input.value,
        image: Product_Image_Input.files[0]?.name,
    }
    Products.push(Product)
    displayProducts(Products)
    localStorage.setItem("productList", JSON.stringify(Products))
    clear_Form()
}
function displayProducts(list) {
    var container = ``
    for (var i = 0; i < list.length; i++) {
        if (list[i] == null) {
            continue
        }
        if (Product_Search_Input.value == "") {
            list[i].newName = null
        }
        container += `
        <tr>
                    <th scope="row">${i + 1}</th>
                    <td><img src="images/${list[i].image ? list[i].image : "image-not-found.jpg"}" alt="" style="width: 60px;"></td>
                    <td>${list[i].newName ? list[i].newName : list[i].name}</td>
                    <td>${list[i].price}</td>
                    <td>${list[i].category}</td>
                    <td>${list[i].descreiption}</td>
                    <td>
                        <button class="btn btn-danger mb-1 mb-md-0" onclick="delete_Btn(${list[i].id})">Delete</button>
                        <button class="btn btn-success" onclick="fill_update_inputs(${i})">Update</button>
                    </td>
                </tr>
        `
    }
    document.getElementById("tableBody").innerHTML = container
}

function clear_Form() {
    Product_Name_Input.value = "";
    Product_Price_Input.value = "";
    Product_Category_Input.value = "";
    Product_Description_Input.value = "";
    Product_Image_Input.value = "";
    Product_Name_Input.classList.remove("is-valid")
    Product_Price_Input.classList.remove("is-valid")
    Product_Category_Input.classList.remove("is-valid")
    Product_Description_Input.classList.remove("is-valid")
    Product_Description_Input.classList.remove("is-valid")
    Product_Image_Input.classList.remove("is-valid")
    regex.ProductName.isValid = false
    regex.ProductPrice.isValid = false
    regex.ProductCategory.isValid = false
    regex.ProductDescription.isValid = false
    regex.ProductImage.isValid = false
    toggleBtn()
}

function delete_Btn(id) {
    // Products.splice(index,1)
    // displayProducts(Products)
    // localStorage.setItem("productList", JSON.stringify(Products))
    // for (let i = 0; i < Products.length; i++) {
    //     if (id == Products[i].id) {
    //         Products.splice(i,1)
    //         displayProducts(Products)
    //         localStorage.setItem("productList", JSON.stringify(Products))
    //         break
    //     }

    // }
    Products[id] = null
    displayProducts(Products)
    localStorage.setItem("productList", JSON.stringify(Products))
}
function fill_update_inputs(index) {
    temp = index
    Product_Name_Input.value = Products[index]?.name
    Product_Price_Input.value = Products[index]?.price
    Product_Category_Input.value = Products[index]?.category
    Product_Description_Input.value = Products[index]?.descreiption
    addbtn.classList.replace("d-block", "d-none")
    updateBtn.classList.replace("d-none", "d-block")
}
function update_product() {
    Products[temp].name = Product_Name_Input.value
    Products[temp].price = Product_Price_Input.value
    Products[temp].category = Product_Category_Input.value
    Products[temp].descreiption = Product_Description_Input.value
    Products[temp].image = Product_Image_Input.files[0]?.name
    displayProducts(Products)
    localStorage.setItem("productList", JSON.stringify(Products))
    updateBtn.classList.replace("d-block", "d-none")
    addbtn.classList.replace("d-none", "d-block")
    clear_Form()
}

function search_Products(term) {
    if (term == "") {
        displayProducts(Products)
        return
    }
    var searchItems = []
    for (let i = 0; i < Products.length; i++) {
        if (Products[i]?.name.toLowerCase().includes(term.toLowerCase())) {
            Products[i].newName = Products[i]?.name.replace(term, `<span class  = "text-danger">${term}</span>`)
            searchItems.push(Products[i])
        }
    }
    displayProducts(searchItems)
}


function validateInputs(element) {
    elementInput = element
    if (regex[element.id].value.test(element.value)) {

        element.classList.add("is-valid")
        element.classList.remove("is-invalid")
        regex[element.id].isValid = true
    } else {
        element.classList.add("is-invalid")
        element.classList.remove("is-valid")
        regex[element.id].isValid = false
    }
    if (element.value == "") {
        element.classList.remove("is-invalid")
        element.classList.remove("is-valid")
    }
    toggleBtn()
}
function toggleBtn() {
    if (regex.ProductName.isValid &&
        regex.ProductCategory.isValid &&
        regex.ProductDescription.isValid &&
        regex.ProductPrice.isValid&&
        regex.ProductImage.isValid) {
        addbtn.disabled = false
    } else {
        addbtn.disabled = true
    }
}