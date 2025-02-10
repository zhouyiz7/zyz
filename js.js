//Filter 功能
// Function to filter projects based on category
function filterSelection(category) {
    var elements = document.getElementsByClassName('filterDiv');
    if (category == 'all') category = ''; // Show all if 'all' is selected
    for (var i = 0; i < elements.length; i++) {
        // Display elements that match the category, hide others
        elements[i].style.display = elements[i].className.indexOf(category) > -1 ? 'block' : 'none';
    }
}

// Filter 选中反馈和默认效果
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.filter-menu .btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            buttons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });
});