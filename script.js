document.addEventListener('DOMContentLoaded', () => {

    // --- State Management ---
    let petData = [
        { name: 'Buddy', breed: 'Golden Retriever', age: '2 years', gender: 'Male', img: 'https://placehold.co/300x300/F472B6/FFFFFF?text=Buddy' },
        { name: 'Lucy', breed: 'Tabby Cat', age: '1 year', gender: 'Female', img: 'https://placehold.co/300x300/8B5CF6/FFFFFF?text=Lucy' },
        { name: 'Max', breed: 'German Shepherd', age: '3 years', gender: 'Male', img: 'https://placehold.co/300x300/F59E0B/FFFFFF?text=Max' },
        { name: 'Daisy', breed: 'Beagle', age: '5 years', gender: 'Female', img: 'https://placehold.co/300x300/10B981/FFFFFF?text=Daisy' },
        { name: 'Charlie', breed: 'Labrador', age: '8 months', gender: 'Male', img: 'https://placehold.co/300x300/3B82F6/FFFFFF?text=Charlie' },
        { name: 'Luna', breed: 'Siamese Cat', age: '2 years', gender: 'Female', img: 'https://placehold.co/300x300/EC4899/FFFFFF?text=Luna' },
        { name: 'Rocky', breed: 'Boxer', age: '4 years', gender: 'Male', img: 'https://placehold.co/300x300/EF4444/FFFFFF?text=Rocky' },
        { name: 'Sadie', breed: 'Poodle', age: '6 years', gender: 'Female', img: 'https://placehold.co/300x300/6366F1/FFFFFF?text=Sadie' },
    ];
    // Now stores full adoption details
    let adoptions = []; 

    // --- Element Selectors ---
    const petGrid = document.getElementById('pet-grid');
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    // Modals
    const donateModal = document.getElementById('donate-modal');
    const adoptionModal = document.getElementById('adoption-modal');
    const confirmationModal = document.getElementById('confirmation-modal');

    // Forms
    const donateForm = document.getElementById('donate-form');
    const adoptionForm = document.getElementById('adoption-form');

    // Modal Triggers
    const openDonateModalButtons = document.querySelectorAll('.open-donate-modal');
    const closeModalButtons = document.querySelectorAll('.close-modal');

    // Other UI Elements
    const orderNumberEl = document.getElementById('order-number');
    const petToAdoptInfo = document.getElementById('pet-to-adopt-info');
    const cancelOrderInput = document.getElementById('cancel-order-input');
    const cancelOrderBtn = document.getElementById('cancel-order-btn');
    const cancelMessage = document.getElementById('cancel-message');

    // --- Functions ---
    const renderPetGrid = () => {
        if (!petGrid) return;
        petGrid.innerHTML = '';
        const adoptedPetNames = adoptions.map(a => a.petName);

        petData.forEach(pet => {
            const isAdopted = adoptedPetNames.includes(pet.name);
            petGrid.insertAdjacentHTML('beforeend', createPetCard(pet, isAdopted));
        });
    };

    const createPetCard = (pet, isAdopted) => {
        const buttonHtml = isAdopted
            ? `<button class="w-full mt-5 bg-gray-400 text-white font-semibold py-2 rounded-lg cursor-not-allowed" disabled>Adopted</button>`
            : `<button class="w-full mt-5 bg-brand-secondary text-white font-semibold py-2 rounded-lg hover:bg-opacity-90 transition duration-300 adopt-btn" data-pet-name="${pet.name}">Adopt Me (Free)</button>`;

        return `
            <div class="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
                <img src="${pet.img}" alt="A photo of ${pet.name}" class="w-full h-56 object-cover" onerror="this.onerror=null;this.src='https://placehold.co/300x300/ccc/FFFFFF?text=Image+Error';">
                <div class="p-6 text-left">
                    <h3 class="text-2xl font-bold text-brand-primary">${pet.name}</h3>
                    <p class="text-gray-700">${pet.breed}</p>
                    <div class="flex justify-between items-center mt-4 text-sm text-gray-600">
                       <span>${pet.age}</span>
                       <span>${pet.gender}</span>
                    </div>
                    ${buttonHtml}
                </div>
            </div>`;
    };

    const generateUniqueId = () => `PH-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    // --- Event Handlers ---
    const handleOpenAdoptionForm = (e) => {
        const adoptBtn = e.target.closest('.adopt-btn');
        if (!adoptBtn) return;

        const petName = adoptBtn.dataset.petName;
        const pet = petData.find(p => p.name === petName);
        if (!pet) return;

        petToAdoptInfo.textContent = `${pet.name} (${pet.breed})`;
        adoptionForm.dataset.petName = pet.name; // Store pet name for submission
        adoptionModal.classList.remove('hidden');
    };
    
    const handleAdoptionSubmit = (e) => {
        e.preventDefault();
        const petName = e.target.dataset.petName;
        const pet = petData.find(p => p.name === petName);

        const adoptionDetails = {
            petName: pet.name,
            breed: pet.breed,
            orderId: generateUniqueId(),
            adopterName: e.target.elements['adopter-name'].value,
            adopterPhone: e.target.elements['adopter-phone'].value,
            adopterAddress: e.target.elements['adopter-address'].value,
        };

        adoptions.push(adoptionDetails);
        
        adoptionForm.reset();
        adoptionModal.classList.add('hidden');

        orderNumberEl.textContent = adoptionDetails.orderId;
        confirmationModal.classList.remove('hidden');
        
        renderPetGrid();
    };

    const handleDonateSubmit = (e) => {
        e.preventDefault();
        const newPet = {
            name: e.target.elements['pet-name'].value,
            breed: e.target.elements['pet-breed'].value,
            age: e.target.elements['pet-age'].value,
            gender: e.target.elements['pet-gender'].value,
            img: e.target.elements['pet-img'].value,
        };

        if (petData.some(p => p.name.toLowerCase() === newPet.name.toLowerCase())) {
            alert('A pet with this name already exists. Please choose a different name.');
            return;
        }

        petData.push(newPet);
        renderPetGrid();
        donateForm.reset();
        donateModal.classList.add('hidden');
    };

    const handleCancelOrder = () => {
        const orderIdToCancel = cancelOrderInput.value.trim();
        if (!orderIdToCancel) {
            cancelMessage.textContent = 'Please enter an order number.';
            cancelMessage.className = 'mt-4 text-red-500';
            return;
        }

        const adoptionIndex = adoptions.findIndex(a => a.orderId === orderIdToCancel);

        if (adoptionIndex > -1) {
            adoptions.splice(adoptionIndex, 1);
            renderPetGrid();
            cancelMessage.textContent = 'Adoption successfully cancelled!';
            cancelMessage.className = 'mt-4 text-green-600';
            cancelOrderInput.value = '';
        } else {
            cancelMessage.textContent = 'Order number not found.';
            cancelMessage.className = 'mt-4 text-red-500';
        }
    };

    // --- Event Listeners Setup ---
    mobileMenuButton.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });

    openDonateModalButtons.forEach(btn => btn.addEventListener('click', (e) => {
        e.preventDefault();
        donateModal.classList.remove('hidden');
    }));

    closeModalButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            donateModal.classList.add('hidden');
            adoptionModal.classList.add('hidden');
            confirmationModal.classList.add('hidden');
        });
    });

    donateForm.addEventListener('submit', handleDonateSubmit);
    adoptionForm.addEventListener('submit', handleAdoptionSubmit);
    petGrid.addEventListener('click', handleOpenAdoptionForm);
    cancelOrderBtn.addEventListener('click', handleCancelOrder);

    // --- Initial Load ---
    renderPetGrid();
});

