document.addEventListener('DOMContentLoaded', () => {
    // --- Mock Data for Students ---
    const studentsData = [
        { name: "Emma Watson", id: "#ST-0021", class: "10th Grade - A", date: "24 Jun 2026", status: "Active", avatar: "https://ui-avatars.com/api/?name=Emma+Watson&background=random" },
        { name: "James Anderson", id: "#ST-0022", class: "9th Grade - B", date: "23 Jun 2026", status: "Pending", avatar: "https://ui-avatars.com/api/?name=James+Anderson&background=random" },
        { name: "Sophia Martinez", id: "#ST-0023", class: "11th Grade - Sci", date: "22 Jun 2026", status: "Active", avatar: "https://ui-avatars.com/api/?name=Sophia+Martinez&background=random" },
        { name: "Oliver Twist", id: "#ST-0024", class: "8th Grade - C", date: "20 Jun 2026", status: "Active", avatar: "https://ui-avatars.com/api/?name=Oliver+Twist&background=random" },
        { name: "Isabella Rossi", id: "#ST-0025", class: "12th Grade - Arts", date: "18 Jun 2026", status: "Pending", avatar: "https://ui-avatars.com/api/?name=Isabella+Rossi&background=random" },
    ];

    const tableBody = document.querySelector('#admissions-table tbody');

    // --- Populate Table ---
    studentsData.forEach(student => {
        const row = document.createElement('tr');
        
        const statusClass = student.status === 'Active' ? 'active' : 'pending';

        row.innerHTML = `
            <td>
                <div class="student-info">
                    <img src="${student.avatar}" alt="${student.name}">
                    <span>${student.name}</span>
                </div>
            </td>
            <td><strong>${student.id}</strong></td>
            <td>${student.class}</td>
            <td>${student.date}</td>
            <td><span class="status-badge ${statusClass}">${student.status}</span></td>
        `;
        tableBody.appendChild(row);
    });

    // --- Navigation Active State ---
    const navItems = document.querySelectorAll('.sidebar-nav ul li');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // --- Dark Mode Toggle ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const themeIcon = themeToggleBtn.querySelector('i');

    // Check saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        htmlElement.setAttribute('data-theme', 'dark');
        themeIcon.classList.replace('ph-moon', 'ph-sun');
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            htmlElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeIcon.classList.replace('ph-sun', 'ph-moon');
        } else {
            htmlElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeIcon.classList.replace('ph-moon', 'ph-sun');
        }
    });

    // --- Search Interaction ---
    const searchInput = document.querySelector('.search-bar input');
    searchInput.addEventListener('focus', () => {
        document.querySelector('.search-bar').style.boxShadow = '0 0 0 2px var(--primary-light)';
        document.querySelector('.search-bar').style.borderColor = 'var(--primary)';
    });
    
    searchInput.addEventListener('blur', () => {
        document.querySelector('.search-bar').style.boxShadow = 'var(--shadow-sm)';
        document.querySelector('.search-bar').style.borderColor = 'var(--border)';
    });
});
