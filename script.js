document.addEventListener('DOMContentLoaded', () => {

    const allData = {
        homestays: [
            { 
                name: "Serenity Homestay", 
                location: "Ooty, India", 
                image: "https://picsum.photos/400/250?random=1&blur=2", 
                description: "A peaceful retreat in the mountains." 
            },
            { 
                name: "Coastal Haven", 
                location: "Goa, India", 
                image: "https://picsum.photos/400/250?random=2&grayscale", 
                description: "Beachside living with a homely feel." 
            },
            { 
                name: "Urban Nest", 
                location: "Bangalore, India", 
                image: "https://picsum.photos/400/250?random=3", 
                description: "Cozy apartment in the heart of the city." 
            },
            {
                name: "Riverside Lodge",
                location: "Manali, India",
                image: "https://picsum.photos/400/250?random=7",
                description: "A tranquil lodge by the river, perfect for adventure."
            },
            {
                name: "Desert Heritage",
                location: "Jaisalmer, India",
                image: "https://picsum.photos/400/250?random=8",
                description: "An authentic desert experience in a traditional haveli."
            },
            {
                name: "Old Delhi Charm",
                location: "New Delhi, India",
                image: "https://picsum.photos/400/250?random=9",
                description: "Experience the historical and cultural heart of the city."
            },
            {
                name: "Deccan Retreat",
                location: "Hyderabad, India",
                image: "https://picsum.photos/400/250?random=10",
                description: "A luxurious stay with a touch of Nizami hospitality."
            }
        ],
        attractions: [
            { 
                name: "Mountain View Point", 
                location: "Ooty", 
                image: "https://picsum.photos/400/250?random=4&blur=2", 
                description: "Breathtaking views of the valley." 
            },
            { 
                name: "Spice Plantation Tour", 
                location: "Goa", 
                image: "https://picsum.photos/400/250?random=5&grayscale", 
                description: "Discover the secrets of local spices." 
            },
            { 
                name: "Historic Fort", 
                location: "Bangalore", 
                image: "https://picsum.photos/400/250?random=6", 
                description: "Explore a centuries-old fortress." 
            },
            {
                name: "Hadimba Devi Temple",
                location: "Manali",
                image: "https://picsum.photos/400/250?random=11",
                description: "An ancient temple surrounded by cedar forests."
            },
            {
                name: "Jaisalmer Fort",
                location: "Jaisalmer",
                image: "https://picsum.photos/400/250?random=12",
                description: "A living fort with palaces, temples, and homes."
            },
            {
                name: "India Gate",
                location: "New Delhi",
                image: "https://picsum.photos/400/250?random=13",
                description: "A monumental war memorial and a popular tourist spot."
            },
            {
                name: "Charminar",
                location: "Hyderabad",
                image: "https://picsum.photos/400/250?random=14",
                description: "An iconic symbol of Hyderabad's rich history."
            }
        ],
        guides: [
            {
                name: "Anjali Sharma",
                location: "Ooty, India",
                image: "https://picsum.photos/400/250?random=15",
                description: "Specializes in mountain trekking and local cuisine."
            },
            {
                name: "Vikram Singh",
                location: "Jaisalmer, India",
                image: "https://picsum.photos/400/250?random=16",
                description: "Expert on desert safaris and folk music."
            },
            {
                name: "Neha Patel",
                location: "Goa, India",
                image: "https://picsum.photos/400/250?random=17",
                description: "A local expert on hidden beaches and nightlife."
            },
            {
                name: "Rohan Kumar",
                location: "Bangalore, India",
                image: "https://picsum.photos/400/250?random=18",
                description: "Tech enthusiast and expert on city nightlife."
            },
            {
                name: "Aisha Khan",
                location: "New Delhi, India",
                image: "https://picsum.photos/400/250?random=19",
                description: "Historian and guide for ancient monuments."
            },
            {
                name: "Sandeep Rao",
                location: "Hyderabad, India",
                image: "https://picsum.photos/400/250?random=20",
                description: "Guide to the city's best biryani spots and markets."
            },
            {
                name: "Priya Singh",
                location: "Manali, India",
                image: "https://picsum.photos/400/250?random=21",
                description: "Adventure guide for hiking and rafting."
            }
        ]
    };

    const homestaysList = document.getElementById('homestays-list');
    const attractionsList = document.getElementById('attractions-list');
    const guidesList = document.getElementById('guides-list');
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');

    // Function to create a card element
    const createCard = (item) => {
        const cardDiv = document.createElement('div');
        cardDiv.className = 'card';
        cardDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="card-image">
            <div class="card-content">
                <h3>${item.name}</h3>
                <p>${item.location}</p>
                <p>${item.description}</p>
            </div>
        `;
        return cardDiv;
    };

    // Function to render cards to the page
    const renderCards = (data, element) => {
        element.innerHTML = ''; // Clear existing cards
        data.forEach(item => {
            element.appendChild(createCard(item));
        });
    };

    // Initial render of all data
    renderCards(allData.homestays, homestaysList);
    renderCards(allData.attractions, attractionsList);
    renderCards(allData.guides, guidesList);

    // Search functionality
    searchBtn.addEventListener('click', () => {
        const query = searchInput.value.toLowerCase();
        
        // Filter both homestays and attractions
        const filteredHomestays = allData.homestays.filter(item => 
            item.name.toLowerCase().includes(query) || 
            item.location.toLowerCase().includes(query) || 
            item.description.toLowerCase().includes(query)
        );

        const filteredAttractions = allData.attractions.filter(item =>
            item.name.toLowerCase().includes(query) ||
            item.location.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query)
        );

        const filteredGuides = allData.guides.filter(item =>
            item.name.toLowerCase().includes(query) ||
            item.location.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query)
        );

        // Render the filtered results
        renderCards(filteredHomestays, homestaysList);
        renderCards(filteredAttractions, attractionsList);
        renderCards(filteredGuides, guidesList);

        // Display a message if no results are found
        if (filteredHomestays.length === 0 && filteredAttractions.length === 0 && filteredGuides.length === 0) {
            homestaysList.innerHTML = '<p>No results found for your search.</p>';
            attractionsList.innerHTML = '';
            guidesList.innerHTML = '';
        }
    });

    // Optional: Add a listener for the Enter key in the search input
    searchInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            searchBtn.click();
        }
    });

});
