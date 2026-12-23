const languageSelector = document.getElementById("user-lang");

fetch("/static/translations/en/home.json")
    .then(response => response.json())
    .then(data => {
        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.getAttribute("data-i18n");
            element.textContent = data[key];

        });
    });


languageSelector.addEventListener('change', function(){
    
    if (languageSelector.value === 'rw') {
        fetch("/static/translations/rw/home.json")
            .then(response => response.json())
            .then(data => {
                 document.querySelectorAll("[data-i18n]").forEach(element => {
                    const key = element.getAttribute("data-i18n");
                    element.textContent=data[key];

                });
            });
    }
    else if(languageSelector.value === 'en') {
        fetch("/static/translations/en/home.json")
            .then(response => response.json())
            .then(data => {
                document.querySelectorAll("[data-i18n]").forEach(element => {
                    const key = element.getAttribute("data-i18n");
                    element.textContent=data[key];

                });
                
            });
    }

})


