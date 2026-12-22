
console.log("CloudHost website loaded successfully!");

document.querySelectorAll('nav a').forEach(function(link) {
    link.addEventListener('click', function() {
        console.log("Navigation: " + link.textContent);
    });
});
