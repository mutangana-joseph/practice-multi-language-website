const languageSelector = document.getElementById("user-lang");
const overlay =document.getElementById('overlay')
const loadMessage = document.getElementById("load-message");
const loading = document.getElementById("loading")
const errorCircle = document.getElementById('error-circle');

overlay.style.display='flex';
loadMessage.textContent='Loading contents';
loading.style.display='flex';
fetch("/static/translations/en/home.json")
    .then(response => {
        
        if (!response.ok) {
            throw new Error("Loading contents failed.")
        }
        return response.json()
    })
    .then(data => {

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.getAttribute("data-i18n");
                element.textContent = data[key];
        });
        overlay.style.display = 'none';

    })
    .catch(error => {
        setTimeout(function () {
            loading.style.display = 'none';
            errorCircle.style.display = 'flex';
            loadMessage.textContent = error;
            setTimeout(function () {
                overlay.style.display = 'none';
                loading.style.display = 'none';
                errorCircle.style.display = 'none';
                languageSelector.value = selectedLanguage;

            }, 2000)

        }, 2000)


    });
let selectedLanguage=languageSelector.value;

languageSelector.addEventListener('change', function(){
    
    if (languageSelector.value === 'rw') {
       
        overlay.style.display = 'flex';
        loading.style.display = 'flex';
        loadMessage.textContent = 'Guhindura ururimi...';
        fetch("/static/translations/rw/home.json")
            .then(response =>{
                if(!response.ok){
                    throw new Error("Mwihangane guhindura mukinyarwanda ntibyagenze neza.")
                }
                return response.json()
            })
            .then(data => {
                 document.querySelectorAll("[data-i18n]").forEach(element => {
                    const key = element.getAttribute("data-i18n");
                     
                                       
                    element.textContent = data[key];
                    selectedLanguage = 'rw';
                });
                overlay.style.display = 'none';
            })
            .catch(error =>{
                setTimeout(function(){
                    languageSelector.value = selectedLanguage;
                    loading.style.display = 'none';
                    errorCircle.style.display = 'flex';
                    loadMessage.textContent = error;
                    setTimeout(function(){
                        overlay.style.display = 'none';
                        loading.style.display = 'none';
                        errorCircle.style.display = 'none';
                        
                        
                    },2000)

                },2000)
                
                
            })
            
    }
    else if(languageSelector.value === 'en') {
        
        overlay.style.display = 'flex';
        loading.style.display = 'flex';
        loadMessage.textContent = 'Please wait...';
        fetch("/static/translations/en/home.json")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Changing language to English failed.")
                }
                return response.json()
            })
            .then(data => {
                document.querySelectorAll("[data-i18n]").forEach(element => {
                    const key = element.getAttribute("data-i18n");
                    
                    element.textContent = data[key];
                    selectedLanguage = 'en';

                    

                });
                overlay.style.display = 'none';
            })
            .catch(error => {
                setTimeout(function () {
                    languageSelector.value = selectedLanguage;
                    loading.style.display = 'none';
                    errorCircle.style.display = 'flex';
                    loadMessage.textContent = error;
                    setTimeout(function () {
                        overlay.style.display = 'none';
                        loading.style.display = 'none';
                        errorCircle.style.display = 'none';
                        

                    }, 2000)

                }, 2000)


            })
    }

})


