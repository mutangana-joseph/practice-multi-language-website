const languageSelector = document.getElementById("user-lang");
const overlay =document.getElementById('overlay')
const loadMessage = document.getElementById("load-message");
const loading = document.getElementById("loading")
const errorCircle = document.getElementById('error-circle');


fetch("/static/translations/en/home.json")
    .then(response => response.json())
    .then(data => {
        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.getAttribute("data-i18n");
            element.textContent = data[key];

        });
    });
let selectedLanguage=languageSelector.value;

languageSelector.addEventListener('change', function(){
    
    if (languageSelector.value === 'rw') {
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
                     overlay.style.display='flex';
                     loading.style.display='flex';
                     loadMessage.textContent ='Guhindura ururimi...';
                     selectedLanguage=languageSelector.value;
                     setTimeout(function () {
                         overlay.style.display = 'none';
                         element.textContent = data[key];
                     }, 2000)

                });
            })
            .catch(error =>{
                overlay.style.display='flex';
                loading.style.display='flex';
                loadMessage.textContent = 'Guhindura ururimi...';
                setTimeout(function(){
                    loading.style.display = 'none';
                    errorCircle.style.display = 'flex';
                    loadMessage.textContent = error;
                    setTimeout(function(){
                        overlay.style.display = 'none';
                        loading.style.display = 'none';
                        errorCircle.style.display = 'none';
                        languageSelector.value=selectedLanguage;
                        
                    },2000)

                },2000)
                
                
            })
            
    }
    else if(languageSelector.value === 'en') {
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
                    overlay.style.display = 'flex';
                    loading.style.display = 'flex';
                    loadMessage.textContent = 'Please wait...';
                    selectedLanguage=languageSelector.value;
                    setTimeout(function () {
                        overlay.style.display = 'none';
                        element.textContent = data[key];
                    }, 2000)

                });
            })
            .catch(error => {
                overlay.style.display = 'flex';
                loading.style.display = 'flex';
                loadMessage.textContent = 'Please wait...';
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


            })
    }

})


