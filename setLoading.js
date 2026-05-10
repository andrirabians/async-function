const setLoading =(isTrue) => {
    const loadingContainer = document.getElementById("loading")
    const submitButton = document.getElementById("submitted")
    if(isTrue){
        loadingContainer.innerHTML= ("Loading...")
        submitButton.disabled = true
    }else{
        loadingContainer.innerHTML= ("")
        submitButton.disabled = false
    }
}

export default setLoading