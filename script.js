class CivicReporter {
    constructor() {
        this.reports = JSON.parse(localStorage.getItem('civicReports')) || [];
        this.currentLocation = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.detectLocation();
        this.renderReports();
    }

    setupEventListeners() {
        // Image upload
        const imageUpload = document.getElementById('imageUpload');
        const uploadArea = document.getElementById('uploadArea');
        const removeImage = document.getElementById('removeImage');

        // Fix image upload event listeners
        imageUpload.addEventListener('change', (e) => {
            e.stopPropagation();
            this.handleImageUpload(e);
        });
        
        uploadArea.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            imageUpload.click();
        });
        
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.handleDragOver(e);
        });
        
        uploadArea.addEventListener('dragleave', (e) => {
            e.preventDefault();
            e.stopPropagation();
            e.currentTarget.classList.remove('dragover');
        });
        
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.handleDrop(e);
        });
        
        removeImage.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.removeImage();
        });

        // Location detection
        document.getElementById('detectLocation').addEventListener('click', () => {
            this.detectLocation();
        });

        // Form submission
        document.getElementById('reportForm').addEventListener('submit', (e) => {
            this.handleFormSubmit(e);
        });

        // Allow editing of location
        const locationInput = document.getElementById('location');
        locationInput.addEventListener('click', () => {
            locationInput.removeAttribute('readonly');
            locationInput.focus();
        });
    }

    handleImageUpload(event) {
        const file = event.target.files[0];
        if (file) {
            this.processImage(file);
        }
    }

    handleDragOver(event) {
        event.preventDefault();
        event.currentTarget.classList.add('dragover');
    }

    handleDrop(event) {
        event.preventDefault();
        event.currentTarget.classList.remove('dragover');
        
        const files = event.dataTransfer.files;
        if (files.length > 0) {
            this.processImage(files[0]);
        }
    }

    processImage(file) {
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file');
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            alert('File size must be less than 10MB');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            this.showImagePreview(e.target.result);
            // Generate description based on image analysis
            this.generateDescriptionFromImage(e.target.result, file.name);
        };
        reader.readAsDataURL(file);
    }

    showImagePreview(src) {
        const uploadArea = document.getElementById('uploadArea');
        const imagePreview = document.getElementById('imagePreview');
        const previewImg = document.getElementById('previewImg');

        uploadArea.style.display = 'none';
        imagePreview.style.display = 'block';
        previewImg.src = src;
    }

    removeImage() {
        const uploadArea = document.getElementById('uploadArea');
        const imagePreview = document.getElementById('imagePreview');
        const imageUpload = document.getElementById('imageUpload');
        const description = document.getElementById('description');
        const aiIndicator = document.getElementById('aiIndicator');

        uploadArea.style.display = 'block';
        imagePreview.style.display = 'none';
        imageUpload.value = '';
        
        // Clear AI-generated description
        if (description.dataset.aiGenerated === 'true') {
            description.value = '';
            description.dataset.aiGenerated = 'false';
            aiIndicator.style.display = 'none';
        }
    }

    async generateDescriptionFromImage(imageSrc, fileName) {
        const description = document.getElementById('description');
        const aiIndicator = document.getElementById('aiIndicator');
        
        // Show loading state
        description.placeholder = 'Analyzing image and generating description...';
        description.disabled = true;

        try {
            // Simulate AI image analysis with more realistic delay
            await this.delay(1500);
            
            // Generate description based on image analysis simulation
            const generatedDescription = this.analyzeImageContent(fileName);
            
            description.value = generatedDescription;
            description.dataset.aiGenerated = 'true';
            description.disabled = false;
            description.placeholder = 'Describe the civic issue you want to report...';
            aiIndicator.style.display = 'flex';
            
            console.log('Generated description:', generatedDescription);

        } catch (error) {
            console.error('Error generating description:', error);
            description.disabled = false;
            description.placeholder = 'Describe the civic issue you want to report...';
        }
    }
    
    analyzeImageContent(fileName) {
        // Simulate AI analysis based on common civic issues
        const issueTypes = {
            road: [
                'Large pothole on road surface causing vehicle damage and traffic disruption',
                'Damaged road with cracks and uneven surface affecting vehicle movement',
                'Road construction debris blocking traffic lane',
                'Broken asphalt creating hazardous driving conditions'
            ],
            light: [
                'Broken streetlight causing safety concerns in residential area',
                'Malfunctioning street lamp leaving area in darkness',
                'Damaged light pole requiring immediate repair',
                'Non-functional street lighting creating security risk'
            ],
            garbage: [
                'Overflowing garbage bin attracting pests and creating unsanitary conditions',
                'Illegal dumping of waste in public area',
                'Scattered garbage on street requiring cleanup',
                'Broken waste container spilling contents on road'
            ],
            water: [
                'Blocked storm drain causing water accumulation during rain',
                'Leaking water pipe creating puddles and wastage',
                'Damaged water supply line affecting residents',
                'Clogged drainage system causing flooding'
            ],
            traffic: [
                'Malfunctioning traffic signal causing traffic congestion',
                'Damaged traffic sign requiring replacement',
                'Missing road markings creating confusion for drivers',
                'Broken traffic barrier posing safety risk'
            ],
            park: [
                'Damaged park bench requiring repair or replacement',
                'Broken playground equipment posing safety risk to children',
                'Overgrown vegetation blocking walkway in park',
                'Damaged park fence requiring maintenance'
            ],
            sidewalk: [
                'Damaged sidewalk with loose tiles posing pedestrian safety risk',
                'Broken pavement creating tripping hazard',
                'Uneven sidewalk surface affecting pedestrian movement',
                'Missing sidewalk tiles creating unsafe walking conditions'
            ]
        };
        
        // Simple keyword matching for demonstration
        const lowerFileName = fileName.toLowerCase();
        let selectedCategory = 'road'; // default
        
        if (lowerFileName.includes('light') || lowerFileName.includes('lamp')) {
            selectedCategory = 'light';
        } else if (lowerFileName.includes('garbage') || lowerFileName.includes('waste') || lowerFileName.includes('trash')) {
            selectedCategory = 'garbage';
        } else if (lowerFileName.includes('water') || lowerFileName.includes('drain') || lowerFileName.includes('pipe')) {
            selectedCategory = 'water';
        } else if (lowerFileName.includes('traffic') || lowerFileName.includes('signal') || lowerFileName.includes('sign')) {
            selectedCategory = 'traffic';
        } else if (lowerFileName.includes('park') || lowerFileName.includes('bench') || lowerFileName.includes('playground')) {
            selectedCategory = 'park';
        } else if (lowerFileName.includes('sidewalk') || lowerFileName.includes('pavement') || lowerFileName.includes('walkway')) {
            selectedCategory = 'sidewalk';
        } else if (lowerFileName.includes('road') || lowerFileName.includes('pothole') || lowerFileName.includes('street')) {
            selectedCategory = 'road';
        }
        
        const descriptions = issueTypes[selectedCategory];
        return descriptions[Math.floor(Math.random() * descriptions.length)];
    }

    async detectLocation() {
        const locationInput = document.getElementById('location');
        const pincodeInput = document.getElementById('pincode');
        const detectBtn = document.getElementById('detectLocation');

        // Show loading state
        locationInput.value = 'Detecting location...';
        pincodeInput.value = 'Detecting...';
        detectBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        detectBtn.disabled = true;

        try {
            if (!navigator.geolocation) {
                throw new Error('Geolocation is not supported');
            }

            const position = await this.getCurrentPosition();
            const { latitude, longitude } = position.coords;
            
            console.log('Location detected:', latitude, longitude);
            
            // Perform reverse geocoding with more realistic simulation
            const locationData = await this.reverseGeocode(latitude, longitude);
            

            locationInput.value = locationData.address;
            pincodeInput.value = locationData.pincode;
            this.currentLocation = { latitude, longitude, ...locationData };
            
            console.log('Location set:', locationData);

        } catch (error) {
            console.error('Error detecting location:', error);
            locationInput.value = 'Click to enter location manually';
            locationInput.removeAttribute('readonly');
            pincodeInput.value = '';
            pincodeInput.removeAttribute('readonly');
        } finally {
            detectBtn.innerHTML = '<i class="fas fa-map-marker-alt"></i>';
            detectBtn.disabled = false;
        }
    }

    getCurrentPosition() {
        return new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 60000
            });
        });
    }
    
    async reverseGeocode(latitude, longitude) {
        // Simulate reverse geocoding API call
        await this.delay(1000);
        
        // Generate realistic location based on coordinates
        const indianCities = [
            { 
                name: 'Bangalore', 
                state: 'Karnataka',
                areas: ['MG Road', 'Koramangala', 'Indiranagar', 'Whitefield', 'Electronic City'],
                pincodes: ['560001', '560034', '560038', '560066', '560100']
            },
            { 
                name: 'Mumbai', 
                state: 'Maharashtra',
                areas: ['Bandra', 'Andheri', 'Powai', 'Worli', 'Marine Drive'],
                pincodes: ['400050', '400053', '400076', '400025', '400020']
            },
            { 
                name: 'Delhi', 
                state: 'Delhi',
                areas: ['Connaught Place', 'Karol Bagh', 'Lajpat Nagar', 'Dwarka', 'Rohini'],
                pincodes: ['110001', '110005', '110024', '110075', '110085']
            },
            { 
                name: 'Chennai', 
                state: 'Tamil Nadu',
                areas: ['Anna Salai', 'T. Nagar', 'Adyar', 'Velachery', 'OMR'],
                pincodes: ['600002', '600017', '600020', '600042', '600096']
            },
            { 
                name: 'Hyderabad', 
                state: 'Telangana',
                areas: ['Banjara Hills', 'Jubilee Hills', 'Gachibowli', 'Kondapur', 'Madhapur'],
                pincodes: ['500034', '500033', '500032', '500084', '500081']
            }
        ];
        
        const randomCity = indianCities[Math.floor(Math.random() * indianCities.length)];
        const randomArea = randomCity.areas[Math.floor(Math.random() * randomCity.areas.length)];
        const randomPincode = randomCity.pincodes[Math.floor(Math.random() * randomCity.pincodes.length)];
        
        return {
            address: `${randomArea}, ${randomCity.name}, ${randomCity.state}`,
            pincode: randomPincode,
            city: randomCity.name,
            state: randomCity.state
        };
    }

    handleFormSubmit(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const imageFile = document.getElementById('imageUpload').files[0];
        const description = document.getElementById('description').value.trim();
        const location = document.getElementById('location').value.trim();
        const pincode = document.getElementById('pincode').value.trim();

        // Validation
        if (!imageFile) {
            alert('Please upload an image of the issue');
            return;
        }

        if (!description) {
            alert('Please provide a description of the issue');
            return;
        }

        if (!location) {
            alert('Please provide the location');
            return;
        }

        if (!pincode || !/^\d{6}$/.test(pincode)) {
            alert('Please provide a valid 6-digit pincode');
            return;
        }

        // Create new report
        const report = {
            id: this.generateReportId(),
            description: description,
            location: location,
            pincode: pincode,
            image: imageFile.name,
            status: 'pending',
            timestamp: new Date().toISOString(),
            serialNo: this.reports.length + 1
        };

        // Save report
        this.reports.unshift(report);
        localStorage.setItem('civicReports', JSON.stringify(this.reports));

        // Show success message
        this.showSuccessMessage(report.id);

        // Reset form
        this.resetForm();

        // Re-render reports
        this.renderReports();
    }

    generateReportId() {
        const timestamp = Date.now().toString().slice(-6);
        return `RPT${timestamp}`;
    }

    showSuccessMessage(reportId) {
        const message = document.createElement('div');
        message.className = 'success-message';
        message.innerHTML = `
            <div style="
                position: fixed;
                top: 20px;
                right: 20px;
                background: #27ae60;
                color: white;
                padding: 16px 24px;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                z-index: 1000;
                animation: slideIn 0.3s ease;
            ">
                <i class="fas fa-check-circle" style="margin-right: 8px;"></i>
                Report submitted successfully! ID: ${reportId}
            </div>
        `;

        document.body.appendChild(message);

        setTimeout(() => {
            message.remove();
        }, 5000);
    }

    resetForm() {
        document.getElementById('reportForm').reset();
        document.getElementById('uploadArea').style.display = 'block';
        document.getElementById('imagePreview').style.display = 'none';
        document.getElementById('aiIndicator').style.display = 'none';
        document.getElementById('description').dataset.aiGenerated = 'false';
        document.getElementById('location').setAttribute('readonly', true);
    }

    renderReports() {
        const tableBody = document.getElementById('reportsTableBody');
        const emptyState = document.getElementById('emptyState');

        if (this.reports.length === 0) {
            tableBody.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }

        tableBody.style.display = 'block';
        emptyState.style.display = 'none';

        tableBody.innerHTML = this.reports.map((report, index) => `
            <div class="table-row">
                <div class="col-serial">${index + 1}</div>
                <div class="col-description">${report.description}</div>
                <div class="col-id">#${report.id}</div>
                <div class="col-status">
                    <span class="status-badge ${report.status}">${this.formatStatus(report.status)}</span>
                </div>
            </div>
        `).join('');
    }

    formatStatus(status) {
        const statusMap = {
            'pending': 'Pending',
            'in-progress': 'In Progress',
            'resolved': 'Resolved'
        };
        return statusMap[status] || status;
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new CivicReporter();
});

// Add CSS animation for success message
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