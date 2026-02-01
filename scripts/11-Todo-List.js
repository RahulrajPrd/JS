const toDoLists = [];

function addToDo() {
    let input = document.querySelector('.js-input')
    let name = input.value

    if(name === '') {
        alert('Please enter a value first')
        return
    }

    toDoLists.push(name)
    console.log(toDoLists)

    input.value = ''
}

function renderToDoList() {
    let toDoHTML = ''
    for(let i = 0; i < toDoLists.length; i ++){
        const value = toDoLists[i];
        let elem = `<p>

            ${value}

            <button>Delete</button>
        
        </p>`
        toDoHTML += elem;
    }
    document.querySelector('.js-show-list').innerHTML = toDoHTML
}

function addToDoTwo() {
    let inputElement = document.querySelector('.js-input-two')
    let value = inputElement.value

    if(value === '') {
        alert('Please add a item first')
        return
    }

    toDoLists.push(value)

    renderToDoList()

    inputElement.value = ''
}