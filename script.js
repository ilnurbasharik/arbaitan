document.addEventListener('DOMContentLoaded', function() {
    // Элементы модального окна
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const purchaseForm = document.getElementById('purchaseForm');
    const modalTitle = document.getElementById('modalTitle');
    const selectedPlanName = document.getElementById('selectedPlanName');
    const selectedPrice = document.getElementById('selectedPrice');
    const finalPrice = document.getElementById('finalPrice');
    
    // Кнопки выбора тарифов
    const planButtons = document.querySelectorAll('.btn-plan');
    
    // Открытие модального окна при клике на кнопку тарифа
    planButtons.forEach(button => {
        button.addEventListener('click', function() {
            const planName = this.getAttribute('data-plan');
            const planPrice = this.getAttribute('data-price');
            
            // Обновляем информацию в модальном окне
            modalTitle.textContent = `Оформление подписки: ${planName}`;
            selectedPlanName.textContent = planName;
            selectedPrice.textContent = planPrice;
            finalPrice.textContent = planPrice;
            
            // Показываем модальное окно
            modalOverlay.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Блокируем скролл страницы
        });
    });
    
    // Закрытие модального окна
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });
    
    // Закрытие по Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
    
    // Обработка формы оплаты
    purchaseForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // В реальном приложении здесь будет отправка данных на сервер
        const email = document.getElementById('email').value;
        const card = document.getElementById('card').value;
        
        // Имитация успешной оплаты
        simulatePayment(email, card);
    });
    
    // Валидация номера карты (базовая)
    document.getElementById('card').addEventListener('input', function(e) {
        let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        let formatted = value.match(/.{1,4}/g)?.join(' ') || '';
        e.target.value = formatted.substring(0, 19);
    });
    
    // Валидация срока действия
    document.getElementById('expiry').addEventListener('input', function(e) {
        let value = e.target.value.replace(/[^0-9]/g, '');
        if (value.length >= 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        e.target.value = value.substring(0, 5);
    });
    
    // Валидация CVC
    document.getElementById('cvc').addEventListener('input', function(e) {
        e.target.value = e.target.value.replace(/[^0-9]/g, '').substring(0, 3);
    });
    
    // Функции
    function closeModal() {
        modalOverlay.style.display = 'none';
        document.body.style.overflow = 'auto'; // Возвращаем скролл
    }
    
    function simulatePayment(email, card) {
        // Показываем индикатор загрузки
        const submitBtn = purchaseForm.querySelector('.btn-submit');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Обработка платежа...';
        submitBtn.disabled = true;
        
        // Имитация задержки платежа
        setTimeout(() => {
            // Успешная оплата
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Оплата успешна!';
            submitBtn.style.background = 'linear-gradient(45deg, #4cd964, #2ecc71)';
            
            setTimeout(() => {
                // Закрываем модальное окно
                closeModal();
                
                // Сброс формы
                purchaseForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = 'linear-gradient(45deg, #4cd964, #5ac8fa)';
                
                // Показываем уведомление об успехе
                showSuccessNotification();
            }, 1500);
        }, 2000);
    }
    
    function showSuccessNotification() {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <div style="
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(45deg, #4cd964, #2ecc71);
                color: white;
                padding: 20px 30px;
                border-radius: 15px;
                box-shadow: 0 10px 25px rgba(76, 217, 100, 0.3);
                z-index: 1001;
                animation: slideIn 0.3s ease;
            ">
                <i class="fas fa-check-circle" style="font-size: 1.5rem; margin-right: 10px;"></i>
                <strong>Подписка оформлена!</strong><br>
                Чек отправлен на вашу почту
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 5000);
    }
    
    // Добавляем стили для анимации уведомления
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
});