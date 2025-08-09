const containerButtons = document.getElementById('container-buttons'),
    containerToast = document.getElementById('container-toast');


//When the user clicks the button, call to addToast function
containerButtons.addEventListener('click', (e) => {
    e.preventDefault();
    const tipo = e.target.dataset.tipo;

    switch (tipo) {
        case "great":
            const toastGreat = { tipo: tipo, titulo: "Éxito", descripcion: "This toast was created for JuanDavilaDev" }
            addToast(toastGreat)
            break
        case "error":
            const toastError = { tipo: tipo, titulo: "Error", descripcion: "This toast was created for JuanDavilaDev"}
            addToast(toastError)
            break
        case "warning":
            const toastWarning = {tipo: tipo, titulo: "Warning", descripcion: "This toast was created for JuanDavilaDev"}
            addToast(toastWarning)
            break
        case "info":
            const toastInfo = {tipo : tipo, titulo: "Info", descripcion: "This toast was created for JuanDavilaDev"}
            addToast(toastInfo)
            break
    }
})

//Close toast manually
containerToast.addEventListener('click', (e) => {
    if(e.target.closest('.btn.btn-cerrar')){
        e.target.parentNode.parentNode.classList.add('cerrando');
        // e.target.parentNode.parentNode.remove();
    }

})


//Make the alert toast type
const addToast = (toastInfo) => {
    // This function, make the nodo with their classNames
    const toast = document.createElement('div');
    toast.classList.add(`toast`)
    toast.classList.add(`${toastInfo.tipo}`)
    toast.classList.add(`auto-cierre`)

    //Add id for each toast
    const numberRandom = Math.floor(Math.random() * 100);
    const fecha = Date.now()
    const id = numberRandom + fecha;
    toast.id = id

    //Icon for each toast
    const icons = {
        great: `<i class="bi bi-check-square-fill"></i>`,
        warning: `<i class="bi bi-exclamation-triangle"></i>`,
        error: `<i class="bi bi-exclamation-octagon-fill"></i>`,
        info: `<i class="bi bi-info-circle"></i>`
    }

    //Toast estructure
    toast.innerHTML = `
                    <div class="main-toast">
                    <div class="toast-icon">
                        ${icons[toastInfo.tipo]}
                    </div>
                    <div class="toast-text">
                        <div class="tittle-toast">${toastInfo.titulo}</div>
                        <div class="description-toast">${toastInfo.descripcion}</div>
                    </div>
                </div>
                <button class="btn btn-cerrar">
                    <i class="bi bi-x"></i>
                </button>
    `

    containerToast.appendChild(toast);

    const handleCloseAnimation = (e) => {
        if(e.animationName === "cierre" || e.animationName === "autoCierre"){
            toast.removeEventListener('animationend', handleCloseAnimation)
            toast.remove()
        }
    }
    toast.addEventListener('animationend', handleCloseAnimation)
}