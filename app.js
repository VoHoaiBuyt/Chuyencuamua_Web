document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. RAIN SIMULATION PARTICLE ENGINE
       ========================================================================== */
    const rainContainer = document.getElementById('rain-container');
    const dropCount = 60; // Moderate amount for a premium, non-cluttered feel

    function createRain() {
        if (!rainContainer) return;
        for (let i = 0; i < dropCount; i++) {
            const drop = document.createElement('div');
            drop.classList.add('rain-drop');
            
            // Randomize position, delay and duration of drops
            drop.style.left = `${Math.random() * 100}%`;
            drop.style.top = `${Math.random() * -50}px`;
            drop.style.animationDelay = `${Math.random() * 5}s`;
            drop.style.animationDuration = `${1.2 + Math.random() * 0.8}s`;
            
            // Randomize drop size slightly for depth
            const height = 25 + Math.random() * 20;
            drop.style.height = `${height}px`;
            drop.style.opacity = `${0.3 + Math.random() * 0.5}`;
            
            rainContainer.appendChild(drop);
        }
    }
    createRain();

    /* ==========================================================================
       2. NAVIGATION MENU (SCROLL EFFECT & MOBILE TOGGLE)
       ========================================================================== */
    const header = document.getElementById('main-header');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Header background change on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu on nav link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileToggle) mobileToggle.classList.remove('active');
            if (navMenu) navMenu.classList.remove('active');
        });
    });

    // Active Section Tracking via Scroll / IntersectionObserver
    const sections = document.querySelectorAll('section');
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));

    /* ==========================================================================
       3. DYNAMIC MENU FILTERING
       ========================================================================== */
    const menuGrid = document.getElementById('menu-grid');
    const tabBtns = document.querySelectorAll('.tab-btn');

    // Complete menu items database matching doc_image.jpg
    const menuItems = [
        // Cà phê
        { name: 'Cà phê muối', price: '29.000đ', category: 'caphe', desc: 'Hương vị béo ngậy quyện cùng vị đắng đậm đà của cà phê phin truyền thống.', tag: 'Món nổi bật' },
        { name: 'Bạc xỉu', price: '29.000đ', category: 'caphe', desc: 'Đậm vị sữa thơm ngon, thoảng hương cà phê phin nhẹ nhàng ấm áp.' },
        { name: 'Cà phê sữa', price: '25.000đ', category: 'caphe', desc: 'Cà phê phin truyền thống thơm nồng kết hợp sữa đặc ngọt ngào.' },
        { name: 'Cà phê đen', price: '20.000đ', category: 'caphe', desc: 'Đậm đặc nguyên chất, dành cho những ai yêu thích hương vị thuần khiết.' },
        { name: 'Cà phê dừa', price: '29.000đ', category: 'caphe', desc: 'Sự hòa quyện mát lành giữa cốt dừa béo ngậy và vị cà phê thơm đắng.' },
        { name: 'Cacao', price: '25.000đ', category: 'caphe', desc: 'Cacao nóng ấm thơm ngào ngạt, hoàn hảo cho những chiều Nha Trang mưa bay.' },
        
        // Kem Trứng
        { name: 'Trà sữa kem trứng nướng', price: '29.000đ', category: 'kemtrung', desc: 'Trà sữa đậm vị kem trứng nướng vàng rực, ngậy thơm béo mịn.', tag: 'Món đặc sắc' },
        { name: 'Sữa tươi kem trứng nướng', price: '29.000đ', category: 'kemtrung', desc: 'Sữa tươi thanh mát quyện cùng lớp kem trứng nướng giòn ngọt, béo ngậy.' },
        { name: 'Cà phê kem trứng nướng', price: '29.000đ', category: 'kemtrung', desc: 'Cà phê đắng nhẹ hòa cùng lớp kem trứng nướng béo bùi thơm phức.', tag: 'Nên thử' },
        
        // Trà sữa
        { name: 'Trà sữa truyền thống', price: '25.000đ', category: 'trasua', desc: 'Hương vị trà sữa quen thuộc thơm mát đậm đà tinh tế.' },
        { name: 'Trà sữa Socola', price: '29.000đ', category: 'trasua', desc: 'Vị đắng nhẹ của Socola thượng hạng quyện cùng trà sữa ngọt ngào.' },
        { name: 'Trà sữa Matcha', price: '29.000đ', category: 'trasua', desc: 'Trà xanh Matcha Nhật Bản thơm dịu mát kết hợp lớp sữa béo ngon.' },
        { name: 'Trà sữa Khoai môn', price: '29.000đ', category: 'trasua', desc: 'Bùi ngậy vị khoai môn đặc trưng thơm lừng khó cưỡng.' },
        { name: 'Trà sữa Thái xanh/đỏ', price: '29.000đ', category: 'trasua', desc: 'Hương vị Thái đặc trưng thanh mát nhẹ nhàng cuốn hút.' },
        { name: 'Trà ô long kem cheese', price: '29.000đ', category: 'trasua', desc: 'Trà ô long đậm vị thanh khiết, kết hợp lớp kem phô mai mặn béo ngậy.', tag: 'Được yêu thích' },
        
        // Trà trái cây
        { name: 'Trà đào cam sả', price: '29.000đ', category: 'traquatraicay', desc: 'Sả thơm ấm nồng, nước cam chua thanh và những lát đào tươi mọng nước.' },
        { name: 'Trà dâu tằm', price: '29.000đ', category: 'traquatraicay', desc: 'Hương vị dâu tằm chín mọng chua ngọt thanh tao tốt cho sức khỏe.' },
        { name: 'Trà quất mật ong', price: '29.000đ', category: 'traquatraicay', desc: 'Quất chua mát, mật ong ngọt thanh ấm cổ họng ngày mưa Nha Trang.' },
        { name: 'Trà vải nhiệt đới', price: '29.000đ', category: 'traquatraicay', desc: 'Trà thanh ngọt ngào hương vải chín ngậy và thạch vải giòn sần sật.' },
        { name: 'Trà dâu nhiệt đới', price: '29.000đ', category: 'traquatraicay', desc: 'Vị chua ngọt thanh thanh từ dâu tây tươi mát ngập tràn năng lượng.' },
        { name: 'Trà xoài nhiệt đới', price: '29.000đ', category: 'traquatraicay', desc: 'Trà ô long thơm thanh khiết kết hợp sốt xoài cát chín thơm đậm vị.' },
        
        // Sinh tố & Nước ép
        { name: 'Sinh tố bơ', price: '39.000đ', category: 'sinhtonuocep', desc: 'Quả bơ sáp tươi Nha Trang xay mịn ngậy béo thơm lừng dưỡng chất.', tag: 'Cao cấp' },
        { name: 'Sinh tố xoài', price: '39.000đ', category: 'sinhtonuocep', desc: 'Xoài cát chín ngọt thơm xay sánh mịn cùng sữa chua dịu nhẹ.' },
        { name: 'Sinh tố dâu', price: '39.000đ', category: 'sinhtonuocep', desc: 'Dâu tây đỏ mọng chua ngọt thanh mát cực kỳ cuốn hút.' },
        { name: 'Nước ép cam', price: '29.000đ', category: 'sinhtonuocep', desc: 'Nước ép cam nguyên chất 100% giàu vitamin C tốt cho sức khỏe.' },
        { name: 'Nước ép dưa hấu', price: '29.000đ', category: 'sinhtonuocep', desc: 'Giải nhiệt thanh ngọt tự nhiên mát rượi từng ngụm.' },
        { name: 'Nước ép thơm', price: '29.000đ', category: 'sinhtonuocep', desc: 'Dứa chua ngọt nhẹ, hương thơm lôi cuốn sảng khoái tinh thần.' },
        { name: 'Nước ép táo', price: '29.000đ', category: 'sinhtonuocep', desc: 'Nước ép táo ngọt thanh mát nhẹ giúp thanh lọc cơ thể.' },
        
        // Sữa chua & khác
        { name: 'Sữa chua nếp cẩm', price: '29.000đ', category: 'khac', desc: 'Nếp cẩm dẻo thơm ngậy quyện cùng sữa chua mát lành lên men tự nhiên.' },
        { name: 'Sữa chua trái cây', price: '29.000đ', category: 'khac', desc: 'Các loại trái cây tươi ngon xắt hạt lựu ăn kèm sữa chua bổ dưỡng.' },
        { name: 'Sữa chua dẻo', price: '29.000đ', category: 'khac', desc: 'Sữa chua cắt viên dẻo mịn xốp rắc bột cacao đắng nhẹ tinh tế.' }
    ];

    // Function to render menu cards
    function renderMenu(category) {
        if (!menuGrid) return;
        menuGrid.innerHTML = ''; // Clear existing cards
        
        const filteredItems = category === 'all' 
            ? menuItems 
            : menuItems.filter(item => item.category === category);
            
        filteredItems.forEach(item => {
            const card = document.createElement('div');
            card.className = 'menu-item fade-in';
            card.setAttribute('data-category', item.category);
            
            const tagHTML = item.tag ? `<span class="menu-item-tag">${item.tag}</span>` : '';
            
            card.innerHTML = `
                <div class="menu-item-info">
                    <div class="menu-item-header">
                        <h3 class="menu-item-name">${item.name}</h3>
                        <span class="menu-item-price">${item.price}</span>
                    </div>
                    <p class="menu-item-desc">${item.desc}</p>
                    ${tagHTML}
                </div>
            `;
            menuGrid.appendChild(card);
        });
    }

    // Set initial render to All
    renderMenu('all');

    // Handle tab filtering clicks
    tabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const selectedCategory = btn.getAttribute('data-category');
            renderMenu(selectedCategory);
        });
    });

    /* ==========================================================================
       4. LIGHTBOX MODAL FOR ORIGINAL MENU IMAGE
       ========================================================================== */
    const viewOriginalBtn = document.getElementById('view-original-menu-btn');
    const menuModal = document.getElementById('menu-modal');
    const menuModalClose = document.getElementById('menu-modal-close');
    const modalMenuImg = document.getElementById('modal-menu-img');

    if (viewOriginalBtn && menuModal && menuModalClose) {
        viewOriginalBtn.addEventListener('click', () => {
            menuModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Lock body scroll
        });

        const closeModal = () => {
            menuModal.classList.remove('active');
            if (modalMenuImg) modalMenuImg.classList.remove('zoomed'); // Reset zoom
            document.body.style.overflow = ''; // Unlock body scroll
        };

        menuModalClose.addEventListener('click', closeModal);

        // Close when clicking overlay backdrop
        menuModal.addEventListener('click', (e) => {
            if (e.target === menuModal) {
                closeModal();
            }
        });

        // Zoom image inside modal toggle
        if (modalMenuImg) {
            modalMenuImg.addEventListener('click', (e) => {
                e.stopPropagation();
                modalMenuImg.classList.toggle('zoomed');
            });
        }
    }

    /* ==========================================================================
       5. TABLE RESERVATION BOOKING SYSTEM
       ========================================================================== */
    const bookingForm = document.getElementById('booking-form');
    const ticketModal = document.getElementById('ticket-modal');
    const ticketModalClose = document.getElementById('ticket-modal-close');

    // Set default date for booking (today)
    const bookingDateInput = document.getElementById('booking-date');
    if (bookingDateInput) {
        const today = new Date().toISOString().split('T')[0];
        bookingDateInput.value = today;
        bookingDateInput.min = today; // Prevent booking past dates
    }

    if (bookingForm && ticketModal && ticketModalClose) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Extract values
            const name = document.getElementById('booking-name').value;
            const phone = document.getElementById('booking-phone').value;
            const date = document.getElementById('booking-date').value;
            const time = document.getElementById('booking-time').value;
            const guests = document.getElementById('booking-guests').value;
            const areaSelect = document.getElementById('booking-area');
            const areaText = areaSelect.options[areaSelect.selectedIndex].text;
            const notes = document.getElementById('booking-notes').value;

            // Generate ticket code
            const randomNum = Math.floor(1000 + Math.random() * 9000);
            const ticketCode = `CCM-${randomNum}`;

            // Save booking to localStorage simulating database
            const bookingDetails = {
                code: ticketCode,
                name,
                phone,
                date,
                time,
                guests,
                area: areaText,
                notes,
                bookedAt: new Date().toISOString()
            };

            const existingBookings = JSON.parse(localStorage.getItem('ccm_bookings') || '[]');
            existingBookings.push(bookingDetails);
            localStorage.setItem('ccm_bookings', JSON.stringify(existingBookings));

            // Format date for ticket (DD/MM/YYYY)
            const formattedDate = date.split('-').reverse().join('/');

            // Populate ticket modal content
            document.getElementById('ticket-customer-name').textContent = name;
            document.getElementById('ticket-customer-phone').textContent = phone;
            document.getElementById('ticket-datetime').textContent = `${time} - ${formattedDate}`;
            document.getElementById('ticket-guests-count').textContent = `${guests} Người`;
            document.getElementById('ticket-seating-area').textContent = areaText;
            document.getElementById('ticket-code').textContent = ticketCode;

            // Show confirmation ticket
            ticketModal.classList.add('active');
            document.body.style.overflow = 'hidden';

            // Reset Form
            bookingForm.reset();
            if (bookingDateInput) {
                bookingDateInput.value = new Date().toISOString().split('T')[0];
            }
        });

        const closeTicketModal = () => {
            ticketModal.classList.remove('active');
            document.body.style.overflow = '';
        };

        ticketModalClose.addEventListener('click', closeTicketModal);

        ticketModal.addEventListener('click', (e) => {
            if (e.target === ticketModal) {
                closeTicketModal();
            }
        });
    }
});
