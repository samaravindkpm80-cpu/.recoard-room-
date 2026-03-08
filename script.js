async function searchFile(){

let query = document.getElementById("searchBox").value;

document.getElementById("status").innerText = "Searching...";

let url = "https://script.google.com/macros/s/AKfycbxVleJ5XCgwrEHUM0zLpLiiR2kiOStm-r_LbFy2CkoJ6tFTR_TpuTAarbqltZlZDbzj/exec?q=" + query;

let response = await fetch(url);

let data = await response.json();

let list = document.getElementById("resultList");
list.innerHTML = "";

if(data.length > 0){

document.getElementById("status").innerText = data.length + " Files Found";

data.forEach(item => {

let li = document.createElement("li");

li.innerText =
"Name: " + item.Name +
" | Age: " + item.Age +
" | Work: " + item.Work +
" | Folder: " + item.Folder +
" | Sheet: " + item.Sheet +
" | Row: " + item.Row;

list.appendChild(li);

});

}else{

document.getElementById("status").innerText = "NO FILES";

}

}