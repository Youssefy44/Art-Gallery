        // 1. Make the dynamic portfolio data available to client-side JS
        // const portfolioData = <%- JSON.stringify(data.portfolio) %>;
        let currentIndex = 0;
        const totalSlides = portfolioData.length;
        const modalElement = document.getElementById('imageModal');
        const modal = new bootstrap.Modal(modalElement);
        const modalImage = document.getElementById('modalImage');
        const modalTitle = document.getElementById('modalTitle');
        const modalMedium = document.getElementById('modalMedium');
        const prevButton = document.getElementById('prevButton');
        const nextButton = document.getElementById('nextButton');
        
        // Toggle logic variables
        let isArchiveVisible = false;
        const toggleButton = document.getElementById('toggleArchiveButton');
        const hiddenItems = document.querySelectorAll('.hidden-artwork');
        const portfolioSection = document.getElementById('portfolio');


        // Handles the "See Full Archive" / "Hide Archive" button click
        function toggleArchive() {
            if (isArchiveVisible) {
                // Hide the archive
                hiddenItems.forEach(item => {
                    item.classList.add('d-none'); // Re-add Bootstrap's hidden class
                });
                if (toggleButton) {
                    toggleButton.textContent = 'See Full Archive';
                }
                
                // Scroll smoothly back up to the portfolio section start
                portfolioSection.scrollIntoView({ behavior: 'smooth' });
                
            } else {
                // Show the archive
                hiddenItems.forEach(item => {
                    item.classList.remove('d-none'); // Remove Bootstrap's hidden class
                });
                if (toggleButton) {
                    toggleButton.textContent = 'Hide Archive';
                }
            }
            
            isArchiveVisible = !isArchiveVisible;
        }

        // 2. Function to update the modal content based on the current index
        function updateModalContent() {
            const artwork = portfolioData[currentIndex];
            modalImage.src = artwork.img;
            modalImage.alt = artwork.title + ' detail view';
            modalTitle.textContent = artwork.title;
            modalMedium.textContent = artwork.medium;

            // Update navigation button visibility
            prevButton.style.visibility = (currentIndex === 0) ? 'hidden' : 'visible';
            nextButton.style.visibility = (currentIndex === totalSlides - 1) ? 'hidden' : 'visible';
        }

        // 3. Function to open the modal and set the initial image
        function openModal(index) {
            currentIndex = parseInt(index);
            updateModalContent();
            modal.show();
        }

        // 4. Function to change the slide (next or previous)
        function changeSlide(direction) {
            currentIndex += direction;
            if (currentIndex < 0) {
                currentIndex = 0; // Should be prevented by visibility check, but good guard
            } else if (currentIndex >= totalSlides) {
                currentIndex = totalSlides - 1; // Good guard
            }
            updateModalContent();
        }

        // Custom JavaScript for form validation (Bootstrap requirement)
        (function () {
            'use strict'
            const forms = document.querySelectorAll('.needs-validation')
            Array.prototype.slice.call(forms).forEach(function (form) {
                form.addEventListener('submit', function (event) {
                    if (!form.checkValidity()) {
                        event.preventDefault()
                        event.stopPropagation()
                    }
                    form.classList.add('was-validated')
                }, false)
            })
        })()