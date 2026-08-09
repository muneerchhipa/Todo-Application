var getul = document.getElementById('ul');
var editLi = null; // jis li ko edit karna hai
// ye bahar is liye hai kiunke agr function ke andr hoga tou
//  ul bhi bar bar create hogi hame sirf li bar bar create krna hai


function addTodo(){
var a = document.getElementById('inp');
var li = document.createElement('li')
var liText = document.createTextNode(a.value)
li.appendChild(liText)
getul.appendChild(li)
a.value = ''

var deleteBtn = document.createElement('button')
var deleteBtnTxt = document.createTextNode('delete')
deleteBtn.appendChild(deleteBtnTxt)
li.appendChild(deleteBtn)
deleteBtn.setAttribute('onclick', 'delBtn(this)')

var editBtn = document.createElement('button')
var editBtnTxt = document.createTextNode('Edit')
editBtn.appendChild(editBtnTxt)
li.appendChild(editBtn)
editBtn.setAttribute('onclick', 'edtBtn(this)')


}

function deleteAll(){
    getul.innerHTML = ''
}

function delBtn(e){
    e.parentNode.remove()
}

function edtBtn(e){
 editLi = e.parentNode; // jis li ko edit karna hai save karo
    document.getElementById('inp').value = editLi.firstChild.nodeValue; // input me text daalo
}

function updateTodo(){
     if(editLi){
        editLi.firstChild.nodeValue = document.getElementById('inp').value;
        document.getElementById('inp').value = "";
        editLi = null;
    }
}

