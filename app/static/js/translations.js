const languageSelector = document.getElementById("user-lang");
const pageHeader = document.getElementById("page-header")
fetch("/static/translations/en/header.json")
    .then(response => response.json())
    .then(data => {
        pageHeader.innerHTML = ` ${data['page-header']}`;
    });


languageSelector.addEventListener('input', function(){
    
    if (languageSelector.value === 'rw') {
        fetch("/static/translations/rw/header.json")
            .then(response => response.json())
            .then(data => {
                pageHeader.innerHTML =` ${data['page-header']}`;
            });
    }
    else if(languageSelector.value === 'en') {
        fetch("/static/translations/en/header.json")
            .then(response => response.json())
            .then(data => {
                pageHeader.innerHTML = ` ${data['page-header']}`;
            });
    }

})


